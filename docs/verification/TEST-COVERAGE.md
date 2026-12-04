# Test Coverage & Code Quality Report (`docs/verification/TEST-COVERAGE.md`)

**Date:** 2026-12-04  
**Command:** `npx tsx --test --experimental-test-coverage tests/readiness.test.ts` (**41/41** passing)  
**Lint & Typecheck:** `npm run lint` (**0 errors**, 109 unused-import warnings in legacy UI files) · `npm run typecheck` (**0 errors**)

## Measured Coverage (Actual Output)

| Module | Line % | Branch % | Function % |
| :--- | ---: | ---: | ---: |
| `src/lib/calculator.ts` | 90.21% | 88.24% | 100.00% |
| `src/lib/pricing.ts` | 97.06% | 69.81% | 90.48% |
| `src/lib/observability.ts` | 91.94% | 77.06% | 94.87% |
| `src/lib/architecture.ts` | 94.01% | 75.51% | 83.33% |
| `src/lib/reports.ts` | 97.09% | 54.72% | 73.33% |
| `src/lib/governance.ts` | 100.00% | 55.56% | 66.67% |
| `src/lib/semanticModel.ts` | 88.81% | 37.14% | 100.00% |
| `src/lib/scenarios.ts` | 62.46% | 59.38% | 23.53% |
| `src/types.ts` | 97.62% | 87.50% | 100.00% |
| **All Files (Measured Total)** | **91.65%** | **67.97%** | **79.43%** |

**Note:** `scenarios.ts` has lower function coverage (`23.53%`) because `localStorage` CRUD helpers are browser-bound; core schema & import guards are covered.
