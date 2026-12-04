# Repository Audit (`docs/audits/repository-audit.md`)

**Date:** 2026-12-04 · **Product:** Fabric Master v5.0 (`https://fabric.dattasable.com/`)

## 1. Stack & Architecture Inventory
- **Frontend:** React `19.0.1`, TypeScript `~5.8.2`, Vite `6.2.3`, Tailwind CSS `4.1.14`, React Router `7.18.0`, `react-helmet-async` `3.0.0`, Recharts `3.9.0`, `react-markdown` + `remark-gfm`.
- **Backend / Runtime:** Express `4.21.2` (`server.ts`, `server.js` Hostinger Passenger entry), `esbuild` bundle (`dist/server.cjs`), Zod `4.4.3`.
- **Rendering:** Build-time SSR prerendering (`scripts/prerender.mjs`) across **67** indexable Category A routes from `public/sitemap.xml`.
- **Calculation & Data Modules:** `src/lib/calculator.ts`, `src/lib/pricing.ts`, `src/lib/observability.ts`, `src/lib/architecture.ts`, `src/lib/reports.ts`, `src/lib/scenarios.ts`, `src/data/sourceRegistry.ts`, `src/data/fskus.ts`, `src/data/comparisons.ts`, `src/data/articles.ts`, `src/data/blog-posts.ts`, `src/data/blog-posts-expansion.ts`, `src/data/publications.ts`.
- **Auth / Database:** None (local-first browser `localStorage` persistence with 512 KB Zod-validated JSON import/export).

## 2. Prioritized Findings Summary
| Severity | Finding | Status |
| :--- | :--- | :--- |
| **P0** | Homepage canonical trailing-slash mismatch & unparsed Markdown tables | Resolved (`01778ed`) |
| **P0** | API body size limits & security headers | Resolved (`express.json({ limit: "64kb" })`, `.htaccess` HSTS/COOP/CSP) |
| **P1** | Duplicate `vite` dependency, missing ESLint, missing CI, `robots.txt` / `llms.txt` / `ard.json` | Resolved (`5c9eb79`, `01778ed`) |
| **P2** | Legacy unused imports (109 ESLint warnings) | Tracked in `technical-debt.md` |
