# Changelog

All notable changes to **Fabric Master** are documented in this file.

## [5.0.2] - 2026-12-04

### Fixed
- **Enterprise PDF Report Reconciliation (8.28 CU Root Cause):** Fixed `src/pages/Dashboard.tsx` using flat fallback formulas instead of nested `dataFactoryInput`, `sparkComputeInput`, and `powerBiInput` fields. Added `workloadBreakdown` directly to `calculateCapacity()` (`src/lib/calculator.ts`, `src/types.ts`) so Data Factory, Spark, Power BI, Background/Interactive totals, +50% safety buffer, and adjusted demand reconcile within `<= 0.02 CU`.
- **Explainable Heuristic Scores & Growth Model:** Documented exact formulas and limitations for `Model Heuristic Score`, `Estimated Headroom Score`, and `FinOps Utilization Alignment` (never presenting estimated headroom as observed telemetry or a throttling guarantee). Unified the illustrative growth curve (`+20% @ 6m`, `+50% @ 12m`, `+100% @ 24m`) across `calculator.ts`, `Dashboard.tsx`, and `reports.ts`.
- **Configurable Prepared-By & Independent Disclaimer:** Default `preparedBy` no longer implies personal creator review; updated disclaimer text to standard v5.0.2 wording.

### Added
- **4-Page Enterprise PDF Report & SVG Charts (`src/lib/reports.ts`):** Added `buildReconciledReportModel()` and 4 pure SVG charts (Capacity Allocation Donut, Workload Contribution Bar, PAYG vs. 1-Year Reserved Cost Bar, Capacity Growth Forecast Line with SKU Threshold), full financial transparency/exclusions, unique Report ID, and 4 sample PDFs (`docs/reports/samples/fabric-master-{f8,f32,f64,f128}-sample.pdf`).
- **Regression Tests:** Added v5.0.2 reconciliation, buffer, headroom, score, growth, and 4-page SVG PDF tests (`tests/readiness.test.ts`, `49/49` passing).

## [5.0.1] - 2026-12-04

### Added
- Automated Playwright functional browser tests & `@axe-core/playwright` WCAG 2.1/2.2 AA accessibility tests (`tests/e2e/functional-and-a11y.spec.ts`, `playwright.config.ts`) integrated into GitHub Actions CI.
- Public build-information mechanism (`src/lib/buildInfo.ts`, `dist/build-info.json`, and Footer badge) exposing application version, short Git commit hash, build timestamp, and calculation engine version without exposing secrets.
- Extracted Migration Planner readiness heuristic module (`src/lib/migration.ts`) with live checklist completion metrics and unit tests.
- Privacy-conscious, local-first product event telemetry (`src/lib/analytics.ts`) stripping confidential user inputs and uploaded file contents.
- Production 69-route verification matrix (`docs/verification/PRODUCTION-ROUTE-MATRIX.csv`) and stabilization report (`docs/verification/V5.0.1-STABILIZATION-REPORT.md`).

### Fixed
- **Technical Debt:** Resolved all 109 legacy `@typescript-eslint/no-unused-vars` ESLint warnings across `src/` (now 0 errors, 0 warnings).
- **Production Dependency Security:** Resolved all 1 critical and 10 high-severity production advisories (`proxy-addr` `2.0.8`, `react-router-dom` `7.18.7`, `zod` `4.6.7`, build tooling); documented 1 remaining server-only moderate advisory (`qs` via `express`) in `docs/verification/DEPENDENCY-SECURITY-REPORT.md`.
- **Static Hosting API Boundary:** Updated `public/.htaccess` so unavailable `/api/*` endpoints return `HTTP 404` instead of falling back to `HTTP 200` SPA HTML, and clarified static vs. local `server.ts` API boundaries in `/docs/fabric-master-api`.
- **Accessibility:** Fixed unlabeled `<select>`/`<input>` on `/power-bi-capacity` (`htmlFor`/`id`) and improved step indicator contrast in `/wizard` (`opacity-80`) for automated WCAG 2.2 AA checks. Manual NVDA/VoiceOver testing remains documented as blocked in headless CI.
- **PRD Traceability:** Reconciled v5.0.0 completion metrics (corrected 15 vs. 16 typo) and expanded `docs/PRD-TRACEABILITY-MATRIX.md` across all 40 Master PRD sections.

## [5.0.0] - 2026-12-04

### Added
- Centralized Official Source Registry (`src/data/sourceRegistry.ts`) tracking Microsoft Learn and Azure pricing references with verification dates and assumptions.
- Initial repository & technical audit (`audit/INITIAL_AUDIT.md`) and release readiness report.
- Open-source governance and community documentation (`LICENSE`, `CONTRIBUTING.md`, `CODE_OF_CONDUCT.md`, `SECURITY.md`, `CHANGELOG.md`).
- Unique topic-specific WebP featured images (`1376x768`) for all 10 engineering blog posts and Google Image Sitemap (`<image:image>`, `<lastmod>`) support in `generate-sitemap.js`.
- Mobile collapsible Table of Contents dropdown on single blog post pages (`BlogPostPage.tsx`).

### Fixed
- **Currency Formatting:** Updated `SUPPORTED_CURRENCIES` in `src/lib/pricing.ts` to use `Intl.NumberFormat` with consistent 2-decimal formatting (including `INR` `₹1,00,000.00`).
- **Report & Import Security:** Added HTML/XSS escaping to `generatePrintableHTMLReport` (`src/lib/reports.ts`) and a 512 KB payload size guard to `importScenarioFromJSON` (`src/lib/scenarios.ts`).
- **Bundle Budget:** Split React vendor chunks in `vite.config.ts` so the main entry bundle stays below the 500 KB budget.
- **SEO Build Verification:** Updated `tests/seo-build.test.mjs` to verify per-post blog `og:image` tags and confirm each referenced `.webp` exists in `dist/images/blog/`.
