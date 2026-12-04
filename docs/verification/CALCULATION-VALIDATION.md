# Independent Calculation Validation (`docs/verification/CALCULATION-VALIDATION.md`)

**Date:** 2026-12-04 · **Status:** Independently verified via `tests/readiness.test.ts` (**41/41** tests passing).

| Engine / Function | Formula & Units | Rounding / Bounds | Reference |
| :--- | :--- | :--- | :--- |
| `calculateCapacity` (`src/lib/calculator.ts`) | `dfCu = (monthlyPipelines/730)*avgActivities*0.005 + dataVolumeGb*0.002`; `sparkCu = totalNodes*vCores*(dailyRuntimeHours/24)*0.5`; `pbiCu = peakUsers*(scale*0.2)`; `safe = baseline * 1.5` | Clamped to `F2048` ceiling (`never wraps back to F2`) | [calculator.ts](../../src/lib/calculator.ts) |
| `calculateReservationEconomics` (`src/lib/pricing.ts`) | `hourlyPayg = cu * regionRate * (1 - ea/100)`; `hourlyReserved = hourlyPayg * 0.5944`; `breakEvenHours = round((hourlyReserved * 730) / hourlyPayg)` | Hours clamped `0..730`; EA `0..50%` | [pricing.ts](../../src/lib/pricing.ts) |
| `calculateF32VsF64TcoBreakEven` (`src/lib/pricing.ts`) | `breakEvenPaidUsers = ceil((f64Compute - f32Compute) / proPrice)`; Storage `$23.55/TB-mo`, optional BCDR `+$23.55/TB-mo`, egress `$0.087/GB` > 100 GB | Integer viewer count (`ceil`) | [pricing.ts](../../src/lib/pricing.ts) |
| `simulateBurstingAndSmoothing` (`src/lib/observability.ts`) | `smoothedBg = (bgBurst * bgHours) / 24`; `peak5m = smoothedBg + (interBase * spikeMult)`; flags `10m delay` at `>=100%` and `24h rejection` at `>=120%` or debt > `0.25 * cap` | 2 decimals CU; integer % | [observability.ts](../../src/lib/observability.ts) |
| `deriveWorkloadFromArchitecture` (`src/lib/architecture.ts`) | Sums storage node `dataVolumeGb` (default 500 GB/node), derives pipeline/Spark/PBI inputs, flags `>10 GB` semantic model memory on `F32` | 1 decimal GB | [architecture.ts](../../src/lib/architecture.ts) |
| `analyzeSemanticModelMetadata` (`src/lib/semanticModel.ts`) | Structural count of `.bim` JSON or `.tmdl` tables, columns, calculated columns, measures, relationships, and partitions | Exact integer counts | [semanticModel.ts](../../src/lib/semanticModel.ts) |
| `evaluateGovernanceReadiness` (`src/lib/governance.ts`) | Weighted sum across 12 controls (`0..3` maturity) / `maxWeighted * 100` | Integer percentage `0..100` | [governance.ts](../../src/lib/governance.ts) |
