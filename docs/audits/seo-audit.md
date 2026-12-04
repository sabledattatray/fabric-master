# SEO Audit (`docs/audits/seo-audit.md`)

**Date:** 2026-12-04 · **Verification:** `npm run test:seo` (**69/69** passing)

- **Indexable Coverage:** 67 Category A routes in `public/sitemap.xml` prerendered to static HTML (`dist/<route>/index.html`).
- **Title & Meta Lengths:** All 67 routes verified `<= 70` chars `<title>` and `<= 165` chars `<meta name="description">`.
- **Canonical & Structured Data:** Exact `canonical === sitemapUrl` across all 67 routes; exactly 1 `BreadcrumbList` JSON-LD per page; valid `BlogPosting`, `FAQPage`, `TechArticle`, `ProfilePage`, `CollectionPage`, `WebSite`, `Organization`, and `SoftwareApplication` schemas.
- **Crawlers & Agentic Discovery:** `public/robots.txt`, Markdown-linked `public/llms.txt`, and `public/.well-known/ard.json` verified in `dist/`.
- **Manual Action:** Confirm Hostinger edge bot-challenge rules allow `Googlebot`, `Bingbot`, and `OAI-SearchBot`.
