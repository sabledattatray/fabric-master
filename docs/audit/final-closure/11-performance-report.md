# 11 — Performance Report

- **Bundle Budget (`tests/performance-build.test.mjs`):** Main entry bundle stays well below the 500 KB uncompressed budget (`279.17 kB` / `75.12 kB` gzip); heavy routes (`Landing`, `Workspace`, `ArchitecturePlanner`, `AIAdvisor`) are code-split.
- **Prerendered Static Assets:** 92 routes prerendered into `dist/` for fast initial paint without client-side rendering waterfall.
- **Calculation Latency (`tests/readiness.test.ts`):** `calculateCapacity()` micro-benchmark verified `< 5ms` average per evaluation across 100 iterations.
