# 13 — Known Limitations

1. **Guided Heuristic Models:** `calculator.ts` Mode A equations are planning heuristics (`guided_estimate`), not official Microsoft billing meters; Mode B (`calibrated.ts`) and Mode C (`observability.ts`) rely on user-supplied pilot/telemetry exports.
2. **No Live Tenant API:** Fabric Master is local-first and does not connect directly to live customer Microsoft Fabric tenants.
3. **Pricing Snapshot (`2026-10`):** When Azure Retail Prices API is offline, regional/FX rates fall back to the `2026-10` snapshot with `staleWarning`.
4. **Accessibility:** Automated `axe-core` WCAG 2.1/2.2 AA audits pass across Chromium, Firefox, and WebKit; full manual assistive-technology testing remains recommended.
