import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import test from "node:test";

const SITE_ORIGIN = "https://fabric.dattasable.com";
const sitemap = fs.readFileSync("public/sitemap.xml", "utf8");
const urls = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => match[1]);

function htmlPath(url) {
  const route = new URL(url).pathname.replace(/^\/+|\/+$/g, "");
  return path.join("dist", route, "index.html");
}

function getMetaContent(html, name) {
  const tag = html.match(new RegExp(`<meta\\b(?=[^>]*\\bname=["']${name}["'])[^>]*>`, "i"))?.[0];
  return tag?.match(/\bcontent=["']([^"']*)["']/i)?.[1] ?? "";
}

test("sitemap contains no duplicate or non-canonical URLs", () => {
  assert.ok(urls.length > 0, "the sitemap should contain public URLs");
  assert.equal(new Set(urls.map((url) => new URL(url).href)).size, urls.length);
  for (const url of urls) assert.equal(new URL(url).origin, SITE_ORIGIN);
});

test("robots.txt, llms.txt, and ard.json are emitted cleanly into dist/", () => {
  const robots = fs.readFileSync(path.join("dist", "robots.txt"), "utf8");
  const llms = fs.readFileSync(path.join("dist", "llms.txt"), "utf8");
  const ard = JSON.parse(fs.readFileSync(path.join("dist", ".well-known", "ard.json"), "utf8"));
  assert.match(robots, /Sitemap:\s*https:\/\/fabric\.dattasable\.com\/sitemap\.xml/);
  assert.match(robots, /Disallow:\s*\/api\//);
  assert.match(llms, /^#\s+Fabric Master/m);
  assert.match(llms, /\[[^\]]+\]\(https:\/\/fabric\.dattasable\.com\/blog\)/);
  assert.equal(ard.name, "Fabric Master");
});

for (const url of urls) {
  test(`sitemap page is rendered and indexable: ${new URL(url).pathname || "/"}`, () => {
    const file = htmlPath(url);
    assert.ok(fs.existsSync(file), `missing prerendered HTML: ${file}`);
    const html = fs.readFileSync(file, "utf8");
    const title = html.match(/<title\b[^>]*>([\s\S]*?)<\/title>/i)?.[1]?.trim();
    const description = getMetaContent(html, "description");
    const canonical = html.match(/<link\b(?=[^>]*\brel=["']canonical["'])[^>]*\bhref=["']([^"']+)["'][^>]*>/i)?.[1];
    const robots = getMetaContent(html, "robots").toLowerCase();

    assert.match(html, /<h1\b/i, "search pages should render their primary heading in HTML");
    assert.match(html, /id="main-content"/i, "pages should expose a main-content landmark for skip links");
    assert.match(html, /class="skip-link"/i, "pages should expose an accessible skip-to-content link");
    assert.match(html, /name="viewport"/i, "pages should declare responsive viewport metadata");
    assert.ok(title, "search pages should have a title");
    assert.ok(title.length <= 70, `title too long (${title.length} chars) on ${url}`);
    assert.ok(description, "search pages should have a description");
    assert.ok(description.length <= 165, `description too long (${description.length} chars) on ${url}`);
    assert.ok(canonical, "search pages should have a canonical URL");
    assert.equal(canonical, url, "canonical should match the exact sitemap URL");
    assert.doesNotMatch(robots, /noindex/, "sitemap pages should be indexable");
    assert.equal((html.match(/"@type":"BreadcrumbList"/g) || []).length, 1, "page should have exactly one BreadcrumbList JSON-LD");

    if (new URL(url).pathname.startsWith("/blog/")) {
      assert.match(html, /property="og:type" content="article"/);
      const ogImageMatch = html.match(/property="og:image" content="https:\/\/fabric\.dattasable\.com(\/images\/blog\/[^"]+\.webp)"/);
      assert.ok(ogImageMatch, "blog post should have a topic-specific /images/blog/*.webp og:image");
      assert.ok(fs.existsSync(path.join("dist", ogImageMatch[1].replace(/^\/+/, ""))), `missing blog og:image file: ${ogImageMatch[1]}`);
      assert.match(html, /property="article:published_time" content="2026-\d{2}-\d{2}"/);
      assert.match(html, /property="article:section" content="/);
      assert.match(html, /name="twitter:card" content="summary_large_image"/);
      assert.match(html, /"@type":"BlogPosting"/);
      assert.match(html, /"wordCount":\d{3,}/, "article schema should expose its measured word count");
      assert.ok(!html.includes("| --- |"), "blog post should not have unparsed Markdown table pipes");
    }
  });
}
