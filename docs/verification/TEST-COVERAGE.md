# Test Coverage & Code Quality Report (`docs/verification/TEST-COVERAGE.md`)

**Date:** 2026-12-04 (`v5.0.1`)  
**Unit/Readiness Command:** `npx tsx --test --experimental-test-coverage tests/readiness.test.ts` (**48/48** passing)  
**SEO & Perf Command:** `npm run test:seo` (**71/71** passing) · `npm run test:performance` (**5/5** passing)  
**E2E & Accessibility Command:** `npm run test:e2e` (**18/18** passing via Playwright + `@axe-core/playwright`)  
**Lint & Typecheck:** `npm run lint` (**0 errors, 0 warnings**) · `npm run typecheck` (**0 errors**)

## Measured Coverage (Actual Output)

| Module | Line % | Branch % | Function % |
| :--- | ---: | ---: | ---: |
| `src/lib/calculator.ts` | 100.00% | 94.44% | 100.00% |
| `src/lib/governance.ts` | 100.00% | 94.12% | 100.00% |
| `src/lib/migration.ts` | 100.00% | 88.89% | 100.00% |
| `src/lib/pricing.ts` | 99.49% | 86.76% | 95.24% |
| `src/lib/semanticModel.ts` | 100.00% | 93.88% | 100.00% |
| `src/lib/observability.ts` | 96.87% | 79.56% | 100.00% |
| `src/lib/architecture.ts` | 93.66% | 75.51% | 83.33% |
| `src/lib/reports.ts` | 96.22% | 58.49% | 73.33% |
| `src/lib/scenarios.ts` | 62.46% | 59.38% | 23.53% |
| `src/types.ts` | 97.62% | 87.50% | 100.00% |
| **All Files (Measured Total)** | **93.09%** | **77.67%** | **83.11%** |

**Note:** Browser `localStorage` CRUD and DOM download helpers are additionally exercised in live Chromium via Playwright (`tests/e2e/functional-and-a11y.spec.ts`).
