# Source Registry Audit — Phase 0

- **Registry File:** `src/data/sourceRegistry.ts` (`OFFICIAL_SOURCE_REGISTRY`)
- **Findings:**
  - Contains official Microsoft Learn and Azure Pricing URLs (`ms-fabric-pricing`, `ms-fabric-plan-capacity`, `ms-fabric-licenses`, `ms-fabric-throttling`, `ms-fabric-metrics-app`, `ms-fabric-copilot-consumption`, `ms-fabric-pipelines-pricing`, `ms-azure-retail-prices`).
  - Missing `region`, `meter`, `currency`, `unit`, `retrievalDate`, and `snapshotHash` fields required by `FR-008`.
  - `src/lib/pricing.ts` embeds `verifiedDate: "October 2026"` snapshots and `SUPPORTED_CURRENCIES` FX rates without explicit `fxSnapshotDate` or stale-rate threshold checks.
  - `src/components/FabricAIAdvisor.tsx` still states F64 enables free Power BI report viewing without noting conditional licensing/context caveats (`FR-010`).
