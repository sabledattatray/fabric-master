# Production SEO Verification Report (`docs/verification/PRODUCTION-SEO-REPORT.md`)

**Date:** 2026-12-04 · **Production Domain:** `https://fabric.dattasable.com/`

## 1. Local Prerender & Build Verification (`npm run test:seo`)
- **69 Category A URLs** in `public/sitemap.xml` prerendered to static HTML (`dist/<route>/index.html`).
- **71/71 assertions** in `tests/seo-build.test.mjs` passing:
  - `robots.txt` (`Googlebot`, `Bingbot`, `OAI-SearchBot` allowed; `/api/` & utility routes disallowed; `GPTBot` restricted).
  - `llms.txt` formatted with Markdown links (`[Title](url)`).
  - `.well-known/ard.json` valid Agentic Resource Discovery manifest.
  - Exact `canonical === sitemapUrl`, `<title>` `<= 70` chars, `<meta name="description">` `<= 165` chars, single `<h1>`, single `BreadcrumbList` JSON-LD, `name="twitter:card"`, and zero raw `| --- |` Markdown pipes.

## 2. Live Production Checks (`https://fabric.dattasable.com`)
- Confirmed `HTTP 200` on `/`, `/robots.txt`, `/llms.txt`, `/.well-known/ard.json`, `/sitemap.xml`, `/blog`, and all 5 new blog posts + WebP images (prior to `chore/prd-independent-verification` additions `/governance` and `/certifications`, which await deployment approval).
- **Vercel Canonical Protection:** `vercel.json` and `<link rel="canonical">` enforce `https://fabric.dattasable.com` across all routes.
- **Note:** `llms.txt` and `ard.json` do not guarantee AI search citations; Hostinger edge bot-challenge rules should be checked manually for verified crawlers.
