# Calculation Audit — Phase 0

## Findings
1. **Duplicated Serverless Endpoint (`api/v1/capacity-evaluation.ts`):** Duplicates `FABRIC_SKUS` and `calculateCapacity` instead of importing `src/lib/calculator.ts`, and divides by `calculatedCuBaseline` without a zero guard (`Infinity` when baseline = `0`).
2. **Reservation Discount Discrepancy:** `src/lib/calculator.ts` applies `* 0.59` (`41.00%` discount) while `assumptions[]` states `40.56%` and `src/lib/pricing.ts` uses `0.5944` (`40.56%` discount).
3. **Silent Clamping Above F2048:** `calculator.ts` clamps `demand > 2048` to `F2048` instead of returning a `no_feasible_single_sku` flag and multi-capacity guidance (`FR-005`).
4. **Missing Unit Conversion & Provenance Envelope (`FR-002`, `FR-006`):** `EvaluationResponse` lacks explicit `calculationId`, `engineVersion`, `inputHash` (deterministic hash excluding timestamp), `formulaId`, `sourceIds`, `evidenceLevel`, `datasetVersions`, and unit conversion helpers (`CU-seconds` <-> `average CU`, `dailyCuSecondsBudget`, `averageCuToTargetCu`).
5. **Regional/Currency Ignored in `calculateCapacity`:** `calculator.ts` computes `financialSummary` using US East `$0.18/CU/hr` regardless of `regionId`/`currencyCode`.
6. **Health Endpoint Version Drift (`server.ts`):** `/api/v1/health` hardcodes `version: "5.0.0"` instead of `BUILD_INFO.appVersion`.
