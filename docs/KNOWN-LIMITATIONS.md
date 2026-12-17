# Known Limitations

1. **Guided Heuristic Models (`FR-004`):** Data Factory, Spark, and Power BI CU equations in `calculator.ts` are planning heuristics (`evidenceLevel: "guided_estimate"`), not official Microsoft billing meters. Validate against actual tenant telemetry in the Microsoft Fabric Capacity Metrics App.
2. **Pricing Snapshot (`2026-10`):** Regional multipliers and FX rates in `src/lib/pricing.ts` are planning snapshots when live Azure Retail Prices API calls are offline or unavailable; taxes, OneLake storage, BCDR, network egress, and Power BI Pro/PPU licenses are excluded from compute totals.
3. **E2E Browser Coverage:** `playwright.config.ts` currently executes the 18 E2E + axe-core checks on Chromium only (Firefox/WebKit not configured).
4. **Moderate `npm audit` Advisories:** 3 moderate advisories exist in transitive production dependencies (`qs` via `express`, `semver`); 0 high/critical.
