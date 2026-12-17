# 03 — Calculation Engine Validation (Modes A & B)

- **Mode A (Guided Estimation):** Implemented in `src/lib/calculator.ts` with explicit heuristic equations, unrounded intermediate values in `explainResult`, deterministic `inputHash`, and multi-capacity overflow above `F2048`.
- **Mode B (Calibrated Workload Modeling):** Implemented in `src/lib/fabric/engine/calibrated.ts` (`calculateCalibratedWorkload`), computing demand from pilot-run `operationDurationSeconds`, `dailyRuns`, and `observedCuSecondsPerRun`, with `insufficient_evidence` when operations are empty and guided-vs-calibrated delta reporting.
- **Verified Golden Cases (`tests/readiness.test.ts`):**
  - `dailyCuSecondsBudget(64) === 5,529,600`
  - `cuSecondsToAverageCu(3,000,000, 86,400) === 34.7222... CU` (`54.2535%` of F64)
  - `averageCuToTargetCu(42.9, 0.70) === 61.2857... CU`
  - `NaN`/`Infinity` rejected; `> 2048 CU` returns `feasibleSingleSku: false`.
