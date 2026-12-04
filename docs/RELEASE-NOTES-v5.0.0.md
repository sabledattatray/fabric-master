# Release Notes — Fabric Master v5.0.0 (Draft)

> **Status:** Draft prepared for maintainer review and approval. Do not tag or publish without authorization.

## Highlights

### Capacity Planning & FinOps
- Deterministic CU sizing engine (`src/lib/calculator.ts`) with Zod validation (`WorkloadCalculationSchema`) and `F2048` ceiling clamping (`scripts/test-readiness.mjs`).
- Multi-region pricing catalog, `Intl.NumberFormat` 2-decimal currency formatting (including `INR`), and PAYG vs. 1-Year Reserved break-even modeling (`U = 1 - d`, derived from applicable regional rates rather than a universal Microsoft rule).
- Deterministic calculations remain strictly separated from optional AI-generated narrative explanations, with a non-AI fallback always available.

### Documentation, SEO & Static Prerendering
- Build-time static HTML prerendering (`scripts/prerender.mjs`) across 67 indexable Category A routes in `public/sitemap.xml` with canonical normalization, single `BreadcrumbList` JSON-LD per page, `name="twitter:*"` tags, `robots.txt` crawler rules, and `llms.txt`.
- 15 long-form engineering guides (`1,500+` words for the newest 10 guides) with `remark-gfm` table rendering, deterministic TOC anchors, active-section `IntersectionObserver` tracking, and 16:9 WebP banners.

### Automated Testing, Security & Performance
- Added real ESLint configuration (`eslint.config.js`), separate `npm run typecheck` (`tsc --noEmit`), unified `npm test`, and cross-platform `npm run clean` (preserving `server.js` for Hostinger Node.js hosting).
- Hardened `server.ts` (`64kb` JSON limit, `x-powered-by` disabled, `nosniff` / `SAMEORIGIN` / `Referrer-Policy` headers, `/api/v1/health`), printable HTML XSS escaping, and 512 KB JSON scenario import limits.
- Enforced `< 500 KB` uncompressed main entry bundle budget and route-level code splitting (`tests/performance-build.test.mjs`).

## Known Limitations
- Capacity CU estimates and reservation break-even ratios are planning baselines; production SKU commitments should be validated against Microsoft Fabric Capacity Metrics App telemetry.
- External `dattasable.com` consulting pages live in a separate repository.
