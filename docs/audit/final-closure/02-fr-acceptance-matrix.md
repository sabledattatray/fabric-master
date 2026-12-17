# 02 — FR-001 through FR-019 Acceptance Matrix

| FR | Requirement | Implementation Files | Test Files | Status |
| :--- | :--- | :--- | :--- | :--- |
| FR-001 | Deterministic schema validation & centralized logic | `src/types.ts`, `src/lib/calculator.ts`, `api/v1/capacity-evaluation.ts` | `tests/readiness.test.ts` | Verified |
| FR-002 | Explicit CU / CU-seconds / GiB / GB unit conversions | `src/lib/fabric/engine/units.ts` | `tests/readiness.test.ts` | Verified |
| FR-003 | Evidence levels (`guided_estimate`, `calibrated_model`, `measured_telemetry`, `insufficient_evidence`) | `src/types.ts`, `src/lib/calculator.ts`, `src/lib/fabric/engine/calibrated.ts` | `tests/readiness.test.ts` | Verified |
| FR-004 | Workload models (ADF, Spark, Power BI) & calibrated pilot inputs | `src/lib/calculator.ts`, `src/lib/fabric/engine/calibrated.ts` | `tests/readiness.test.ts` | Verified (Heuristic/Calibrated) |
| FR-005 | Target utilization sizing & F2048+ multi-capacity overflow | `src/lib/fabric/engine/units.ts`, `src/lib/calculator.ts` | `tests/readiness.test.ts` | Verified |
| FR-006 | Deterministic `inputHash`, `calculationId`, `explainResult` | `src/lib/calculator.ts`, `src/lib/fabric/engine/units.ts` | `tests/readiness.test.ts` | Verified |
| FR-007 | Smoothing & throttling simulation separation | `src/lib/observability.ts`, `src/lib/calculator.ts` | `tests/readiness.test.ts` | Verified (Heuristic/Client) |
| FR-008 | Versioned source registry with region, meter, currency, snapshotHash | `src/data/sourceRegistry.ts` | `tests/readiness.test.ts` | Verified |
| FR-009 | PAYG vs 1-Yr RI (`40.56%` / `0.5944`), 730h & excluded costs | `src/lib/fabric/engine/catalog.ts`, `src/lib/pricing.ts` | `tests/readiness.test.ts` | Verified |
| FR-010 | Conditional F64+ free-viewer, Pro/PPU author, Copilot `unknown` | `src/lib/fabric/engine/licensing.ts`, `src/components/FabricAIAdvisor.tsx` | `tests/readiness.test.ts` | Verified |
| FR-011 | Sensitivity, break-even & offline fallback | `src/lib/pricing.ts` | `tests/readiness.test.ts` | Verified |
| FR-012 | Canonical Scenario v4.0 schema & derived evaluation | `src/types.ts`, `src/lib/scenarios.ts` | `tests/readiness.test.ts` | Verified |
| FR-013 | Local-first persistence, v2->v4 migration, backup/restore | `src/lib/scenarios.ts` | `tests/readiness.test.ts` + E2E | Verified |
| FR-014 | Zero-denominator `"N/A"` & currency mismatch comparison | `src/lib/scenarios.ts` | `tests/readiness.test.ts` | Verified |
| FR-015 | Graph duplicate ID, dangling edge & self-loop validation | `src/lib/architecture.ts` | `tests/readiness.test.ts` | Verified |
| FR-016 | Structural completeness vs 9-dimension readiness | `src/lib/architecture.ts` | `tests/readiness.test.ts` | Verified |
| FR-017 | Reference templates & sanitized SVG/JSON export | `src/lib/architecture.ts`, `src/lib/architecture-svg.ts` | `tests/readiness.test.ts` + E2E | Verified |
| FR-018 | Client-side CSV/JSON telemetry ingestion & synthetic labeling | `src/lib/observability.ts` | `tests/readiness.test.ts` | Verified |
| FR-019 | Deterministic grounded advisor & fallback | `src/lib/fabric/advisor/recommendations.ts` | `tests/readiness.test.ts` | Verified |
