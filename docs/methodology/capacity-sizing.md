# Capacity Sizing Methodology

**Implementation:** `src/lib/calculator.ts` (`calculateCapacity`)

## Deterministic Workload Formula

1. **Data Factory CU (`dfCu`):**  
   `(monthlyPipelines / 730) * avgActivities * 0.005 + (dataVolumeGb * 0.002)`
2. **Spark Compute CU (`sparkCu`):**  
   `totalNodes * vCoresPerNode * (dailyRuntimeHours / 24) * 0.5`
3. **Power BI CU (`pbiCu`):**  
   `peakConcurrentUsers * (queryComplexityScale * 0.2)`
4. **Baseline & Safe Headroom:**  
   `calculatedCuBaseline = dfCu + sparkCu + pbiCu`  
   `requiredSafeCu = calculatedCuBaseline * 1.5` (50% burst/concurrency safety buffer)

## Limitations & Planning Disclaimer
- Outputs are **planning estimates**, not guaranteed production capacity sizing or official Microsoft quotes.
- Validate against Microsoft Fabric Capacity Metrics App telemetry (`https://fabric.dattasable.com/observability`) before committing to annual reservations.
