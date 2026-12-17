# Engine Methodology (`src/lib/fabric/engine/` & `src/lib/calculator.ts`)

## Units & Conversions (`src/lib/fabric/engine/units.ts`)
- **Daily CU-Seconds Budget:** `dailyCuSecondsBudget(skuCu) = skuCu * 86400` (e.g., `F64 = 5,529,600 CU-seconds/day`).
- **Average CU Rate:** `cuSecondsToAverageCu(totalCuSeconds, observationSeconds) = totalCuSeconds / observationSeconds` (e.g., `3,000,000 / 86,400 = 34.7222 CU`, `54.2535%` of F64).
- **Target Utilization Sizing:** `averageCuToTargetCu(averageCu, targetUtilizationFraction) = averageCu / targetUtilizationFraction` (e.g., `42.9 / 0.70 = 61.2857 CU` -> `F64` average-only candidate).

## Workload Equations (`guided_estimate`)
- **Data Factory (24h):** `(monthlyPipelines / 730) * avgActivities * 0.005 + dataVolumeGb * 0.002`
- **Spark Compute (24h):** `totalNodes * vCoresPerNode * (dailyRuntimeHours / 24) * 0.5`
- **Power BI Interactive (5m):** `peakConcurrentUsers * (queryComplexityScale * 0.2)`
- **Overflow (`> 2048 CU`):** Sets `feasibleSingleSku: false`, emits warning, and returns `multiCapacityRecommendation` (`ceil(requiredCu / 2048) × F2048`).
