# Performance Baseline — Phase 0

- **Build Budget (`tests/performance-build.test.mjs`):**
  - Entry bundle below 500 KB uncompressed budget: **pass** (`index-*.js` 279.16 KB / 75.13 KB gzip).
  - Heavy routes code-split (`Landing`, `Workspace`, `ArchitecturePlanner`, `AIAdvisor`): **pass**.
  - Prerendered static HTML routes: **92** routes emitted cleanly into `dist/`.
- **Gaps:** Add deterministic calculation latency micro-benchmark (`small`/`medium`/`large` scenarios) in test suite to guard against regressions.
