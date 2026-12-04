import fs from "node:fs";
import path from "node:path";

const sitemapPath = path.resolve("public/sitemap.xml");
const sitemapXml = fs.readFileSync(sitemapPath, "utf8");
const urls = [...sitemapXml.matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => m[1].trim());

console.log(`Verifying ${urls.length} production routes from sitemap.xml...`);

const rows = [
  "url,http_status,title,has_meta_description,canonical_matches,has_json_ld,robots_indexable,soft_404,body_bytes",
];

const seenTitles = new Map();
let failures = 0;

function csvEscape(v) {
  const s = String(v ?? "");
  return `"${s.replace(/"/g, '""')}"`;
}

async function checkUrl(url) {
  try {
    const res = await fetch(url, { redirect: "follow" });
    const html = await res.text();
    const titleMatch = html.match(/<title[^>]*>([\s\S]*?)<\/title>/i);
    const title = titleMatch ? titleMatch[1].replace(/\s+/g, " ").trim() : "";
    const descMatch = html.match(/<meta[^>]+name=["']description["'][^>]+content=["']([\s\S]*?)["']/i)
      || html.match(/<meta[^>]+content=["']([\s\S]*?)["'][^>]+name=["']description["']/i);
    const hasMetaDesc = Boolean(descMatch && descMatch[1].trim().length > 10);
    const canonMatch = html.match(/<link[^>]+rel=["']canonical["'][^>]+href=["']([^"']+)["']/i)
      || html.match(/<link[^>]+href=["']([^"']+)["'][^>]+rel=["']canonical["']/i);
    const canonical = canonMatch ? canonMatch[1].trim() : "";
    const expectedNorm = url.replace(/\/$/, "");
    const canonNorm = canonical.replace(/\/$/, "");
    const canonicalMatches = canonNorm === expectedNorm || (url.endsWith("/") && canonNorm === expectedNorm);
    const hasJsonLd = /<script[^>]+type=["']application\/ld\+json["']/i.test(html);
    const robotsMatch = html.match(/<meta[^>]+name=["']robots["'][^>]+content=["']([^"']+)["']/i);
    const robotsIndexable = !(robotsMatch && /noindex/i.test(robotsMatch[1]));
    const soft404 = /page not found|404 - not found/i.test(title) || html.length < 1000;

    if (title) {
      seenTitles.set(title, (seenTitles.get(title) || 0) + 1);
    }

    if (res.status !== 200 || !title || !hasMetaDesc || !canonicalMatches || !robotsIndexable || soft404) {
      failures++;
    }

    return [
      csvEscape(url),
      res.status,
      csvEscape(title),
      hasMetaDesc,
      canonicalMatches,
      hasJsonLd,
      robotsIndexable,
      soft404,
      html.length,
    ].join(",");
  } catch (err) {
    failures++;
    return [csvEscape(url), 0, csvEscape(String(err)), false, false, false, false, true, 0].join(",");
  }
}

const batchSize = 6;
for (let i = 0; i < urls.length; i += batchSize) {
  const batch = urls.slice(i, i + batchSize);
  const results = await Promise.all(batch.map(checkUrl));
  rows.push(...results);
}

const outPath = path.resolve("docs/verification/PRODUCTION-ROUTE-MATRIX.csv");
fs.writeFileSync(outPath, rows.join("\n") + "\n", "utf8");

const duplicateTitles = [...seenTitles.entries()].filter(([, count]) => count > 1);
console.log(`Wrote ${urls.length} rows to ${outPath}`);
console.log(`Route failures: ${failures}, Duplicate titles: ${duplicateTitles.length}`);
if (duplicateTitles.length > 0) {
  console.log("Duplicate titles:", duplicateTitles);
}
