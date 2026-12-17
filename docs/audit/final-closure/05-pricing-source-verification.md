# 05 — Pricing & Source Verification

- **Catalog & Multiplier:** `src/lib/fabric/engine/catalog.ts` pins `US_EAST_CU_HOUR_RATE_USD = 0.18` and `PUBLISHED_1YR_RI_MULTIPLIER = 0.5944` (`40.56%` discount), shared by `calculator.ts` and `pricing.ts`.
- **Source Registry:** `src/data/sourceRegistry.ts` records `sourceId`, `url`, `lastVerifiedDate`, `effectiveDate`, `retrievalDate`, `region`, `meter`, `currency`, `unit`, and `snapshotHash`.
- **Exclusions & Offline Fallback:** Compute totals explicitly exclude OneLake storage, BCDR, network egress, Power BI Pro/PPU licenses, and taxes; `fetchAzureRetailFabricPrice` falls back to pinned `2026-10` snapshots with `staleWarning` when offline.
