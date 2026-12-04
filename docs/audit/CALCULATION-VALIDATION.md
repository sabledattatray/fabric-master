# Calculation Validation Report (`docs/audit/CALCULATION-VALIDATION.md`)

**Date:** 2026-12-04 · **Engines Audited:** `src/lib/calculator.ts`, `src/lib/pricing.ts`, `src/lib/observability.ts`, `src/lib/reports.ts`

- **Deterministic Workload Sizing:** `calculateCapacity()` validates inputs via `WorkloadCalculationSchema` (Zod) and computes Data Factory, Spark, and Power BI CU components deterministically.
- **Buffer & Boundary Safety:** `tierIndex()` clamps oversized buffered demand (`* 1.5`) to `F2048` instead of wrapping back to `F2` (verified in `scripts/test-readiness.mjs`).
- **Reservation Break-Even:** `730 hrs/mo` standard 24/7 baseline and ~41% 1-year reservation discount verified with exact break-even math.
- **AI Separation:** AI explanations (`generateScenarioExplanation`) never mutate deterministic CU or pricing outputs.
- **Validation Command:** `npm run test:readiness` (**35/35** passing).
