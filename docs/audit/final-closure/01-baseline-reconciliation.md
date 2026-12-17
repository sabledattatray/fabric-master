# 01 — Baseline Reconciliation

- **Previous Production Commit:** `df3d00b` (`v5.0.2`), branch `remediation/v6-final-release-closure` created from `df3d00b`.
- **Sitemap Determinism:** `public/sitemap.xml` previously drifted whenever `generate-sitemap.js` ran on a new UTC date (`new Date().toISOString().split('T')[0]`). Fixed `generate-sitemap.js` to derive `TODAY` from `git log -1 --format=%cs` (pinned fallback `2026-12-17`).
- **Test Count Reconciliation (303 historical vs 146 prior vs current):**
  - Historical `303` included duplicate legacy/archived specs and multi-assertion counts in earlier branches (`v5.0.1`).
  - Current verified suite: `76` SEO/performance tests + `53` readiness unit/integration tests + `75` Playwright cross-browser tests (25 specs × 3 browsers: Chromium, Firefox, WebKit) = **204 automated tests**.
- **Route Count Reconciliation:** `40` React routes in `src/App.tsx` expand to **92 prerendered static HTML routes** (`69` indexable Category A routes in `public/sitemap.xml`, plus `noindex` utility/report routes). Zero working features removed.
