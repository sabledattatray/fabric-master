# Performance Baseline (`docs/audit/PERFORMANCE-BASELINE.md`)

**Date:** 2026-12-04

- **Bundle Budget (`tests/performance-build.test.mjs`):**
  - Main application entry chunk remains `< 500 KB` uncompressed (`index-*.js ~277 KB`, `react-vendor-*.js ~235 KB`, `blog-posts-*.js ~172 KB`).
  - Heavy routes (`Landing`, `Workspace`, `ArchitecturePlanner`, `AIAdvisor`) are code-split via `React.lazy()`.
- **Media Optimization:** All 15 blog featured banners use WebP format (`1672×941` / `1376×768`) with explicit `width`/`height` attributes to prevent CLS.
- **Core Web Vitals Targets:** LCP ≤ 2.5s, INP ≤ 200ms, CLS ≤ 0.1 (targets for live field monitoring, not claimed production measurements).
