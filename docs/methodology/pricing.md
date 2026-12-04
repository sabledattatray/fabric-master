# Pricing & FinOps Methodology

**Implementation:** `src/lib/pricing.ts` & `src/data/sourceRegistry.ts`

## Baseline & Reservation Assumptions
- **US East PAYG Baseline:** `$0.18 / CU / hour` (e.g., `F64` = `$11.52/hr`).
- **Standard Monthly Hours:** `730 hours/month` (`8,760 / 12`) for continuous 24/7 capacity comparisons. Workloads using PAYG pause/resume automation adjust active hours accordingly.
- **1-Year Reserved Capacity:** Modeled using the verified regional reservation discount (~41% below 24/7 PAYG; break-even uptime `U = 1 - d ≈ 59.5%`, or ~434 hours/month).
- **Currencies & Regions:** Multi-region multipliers and `Intl.NumberFormat` 2-decimal currency formatting (`USD`, `EUR`, `GBP`, `INR`, etc.) are enforced in `src/lib/pricing.ts` and tested in `scripts/test-readiness.mjs`.

> Always verify live regional rates against the official [Microsoft Fabric Pricing](https://azure.microsoft.com/en-us/pricing/details/microsoft-fabric/) page.
