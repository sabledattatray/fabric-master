# Pricing Accuracy & Source Governance Validation (`docs/verification/PRICING-VALIDATION.md`)

**Date:** 2026-12-04

- **Source Registry:** `src/data/sourceRegistry.ts` (`OFFICIAL_SOURCE_REGISTRY`) tracks verified Microsoft Learn and Azure Retail Prices URLs.
- **Live Price Fallback:** `fetchAzureRetailFabricPrice(regionId)` queries `prices.azure.com/api/retail/prices` and falls back to the verified regional snapshot (`October 2026`, e.g., `eastus = $0.18/CU-hr`) with `staleWarning: true`. Unknown regions throw an explicit error rather than silently substituting another region (verified in `tests/readiness.test.ts`).
- **Currency Formatting:** `Intl.NumberFormat` 2-decimal formatting (`USD`, `EUR`, `GBP`, `INR`, etc.) is consistent across calculators and printable HTML/CSV reports.
- **Disclosures:** All pricing outputs, F32 vs. F64 viewer licensing comparisons, storage (`~$23.55/TB-mo`), BCDR, and egress estimates are explicitly labeled as planning estimates subject to official Microsoft Azure pricing and Enterprise Agreement terms.
