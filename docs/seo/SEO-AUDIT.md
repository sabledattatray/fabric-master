# Technical SEO Audit — Fabric Master (`fabric.dattasable.com`)

**Audit Date:** 2026-12-04  
**Repository:** `D:\Datta Sable\Fabric.dattasable` (`https://github.com/sabledattatray/fabric-master`)  
**Ecosystem Scope:** `https://fabric.dattasable.com` (in-repo) and `https://dattasable.com` (external repository; dependencies documented).

---

## 1. Framework & Architecture Baseline

- **Client Framework:** React 19.0.1, TypeScript ~5.8.2, Vite 6.2.3, React Router DOM 7.18.0, `react-helmet-async` 3.0.0.
- **Styling:** Tailwind CSS 4.1.14 + custom design tokens (`src/styles/premium.css`).
- **Rendering Model:** Build-time static prerendering via `scripts/prerender.mjs` (using `MemoryRouter` + `esbuild` SSR bundle) across all **67 indexable Category A URLs** in `public/sitemap.xml`, plus Express 4 (`server.ts`) / static hosting (`dist/`).
- **Non-Indexable / Utility Routes (Excluded from `sitemap.xml`):** `/results`, `/report`, `/workspace`, `/labs`, `/ai-advisor`, `/architecture/planner`, `/architecture/onelake`.

---

## 2. Prioritized Issues Identified

### P0 — Critical
1. **Homepage Canonical Trailing-Slash Mismatch (`/`):** `src/pages/Landing.tsx` passed `url="https://fabric.dattasable.com/"` and `src/components/SEO.tsx` computed `new URL("/", SITE_ORIGIN).href` (`https://fabric.dattasable.com/`), whereas `public/sitemap.xml` listed `https://fabric.dattasable.com` without a trailing slash.
2. **Unparsed Markdown Tables on Blog Articles:** `src/pages/BlogPostPage.tsx` used `react-markdown` without `remark-gfm`, causing pipe-delimited comparison tables in 5 blog posts (`fabric-lakehouse-vs-warehouse-decision-guide` and 4 new guides) to render as raw `| | --- | --- |` text.

### P1 — High Priority
3. **Duplicate `BreadcrumbList` JSON-LD:** `src/pages/PublicationCompanion.tsx` and `src/pages/AuthorProfile.tsx` injected their own `BreadcrumbList` via `schema` while `src/components/SEO.tsx` already emitted a default `BreadcrumbList`.
4. **Twitter Card Attribute Syntax:** `src/components/SEO.tsx` used `property="twitter:*"` instead of `name="twitter:*"` for `twitter:card`, `twitter:url`, `twitter:title`, `twitter:description`, and `twitter:image`.
5. **Overlong `<title>` and `<meta name="description">` Tags:**
   - `PublicationCompanion.tsx` (`descLen = 382`), `AuthorProfile.tsx` (`descLen = 296`), `FskuDetailPage.tsx` (`titleLen = 74–77`, `descLen = 174–186`), and the 5 new blog posts (`titleLen = 78–86`, `descLen = 135–210` prior to tightening).
6. **Minimal `robots.txt` & Missing `llms.txt`:** `public/robots.txt` did not explicitly disallow non-indexable utility/API paths (`/api/`, `/results`, `/report`, `/workspace`, `/labs`, `/ai-advisor`) or distinguish search discovery bots (`OAI-SearchBot`) from training crawlers (`GPTBot`).

### P2 — Medium Priority
7. **Blog TOC Scroll & Active-State Reliability:** `BlogPostPage.tsx` relied on a mutable `headingIndex` ref rather than deterministic heading slugs, lacked `React.isValidElement` handling in `plainText()`, and lacked smooth scroll + `IntersectionObserver` active-section tracking.
8. **Featured Image Intrinsic Dimensions:** `BlogPostPage.tsx` declared `width="1536" height="1024"` (3:2) on 16:9 (`1672×941`) WebP banners.
9. **Missing `og:image:width`, `og:image:height`, `article:section`, and 3-tier Blog Breadcrumbs:** Omitted in `SEO.tsx` / `BlogPostPage.tsx`.

### P3 — Optional / External Ecosystem
10. **Certification Cluster (DP-600, DP-700, DP-800) & External `dattasable.com` Alignment:** Dedicated DP-600/DP-700/DP-800 certification guides and cross-domain consulting CTAs should be coordinated across `dattasable.com` and `fabric.dattasable.com` once official Microsoft Learn objectives are verified.
