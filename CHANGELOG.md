# Changelog

All notable changes to **Fabric Master** are documented in this file.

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
