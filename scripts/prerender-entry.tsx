import React from "react";
import { prerenderToNodeStream } from "react-dom/static";
import App from "../src/App";
import { createTranslationInstance } from "../src/i18n";
import { languageInfo, parseLocalizedPath } from "../src/lib/localization";
import { ARTICLES } from "../src/data/articles";
import { BLOG_POSTS } from "../src/data/blog-posts";
export const extraPaths = ARTICLES.map(
  (article) => "/docs/" + article.id,
).concat(BLOG_POSTS.map((post) => "/blog/" + post.slug), [
  "/blog",
  "/privacy",
  "/terms",
  "/observability",
  "/architecture/planner",
  "/architecture/onelake",
  "/workspace",
  "/ai-advisor",
  "/resources/open-source",
  "/report",
  "/results",
  "/labs",
]);
export async function renderPage(route: string) {
  const language = parseLocalizedPath(route).language;
  const translationInstance = await createTranslationInstance(language);
  const context: any = {};
  const { prelude } = await prerenderToNodeStream(
    <App
      initialPath={route}
      helmetContext={context}
      translationInstance={translationInstance}
    />,
  );
  const htmlChunks: Buffer[] = [];
  for await (const chunk of prelude) {
    htmlChunks.push(Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk));
  }
  let html = Buffer.concat(htmlChunks).toString("utf8");
  const helmet = context.helmet;
  let head = helmet
    ? helmet.title.toString() +
      helmet.meta.toString() +
      helmet.link.toString() +
      helmet.script.toString()
    : "";
  // React 19 hoists native metadata into renderToString output; Helmet 3 no longer
  // collects it in context. Extract those tags into the actual document head.
  html = html.replace(
    /<title\b[^>]*>[\s\S]*?<\/title>|<meta\b[^>]*\/?\s*>|<link\b[^>]*\/?\s*>|<script\b[^>]*type="application\/ld\+json"[^>]*>[\s\S]*?<\/script>/gi,
    (tag) => {
      head += tag
        .replace(/hrefLang=/g, "hreflang=")
        .replace(/^<(title|meta|link|script)\b/i, '<$1 data-app-seo=""');
      return "";
    },
  );
  return { html, language: languageInfo(language).tag, head };
}
