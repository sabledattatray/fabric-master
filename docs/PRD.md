# Fabric Master v6.0.0 — Engineering Excellence PRD & Traceability Matrix

- **Product:** Fabric Master (`https://fabric.dattasable.com/`)
- **Branch:** `remediation/v6-engineering-excellence`
- **Owner:** Datta Sable

## Requirements Traceability Matrix (`FR-001`–`FR-019`)

| FR | Title | Code Owner | Test Evidence | Status |
| :--- | :--- | :--- | :--- | :--- |
| FR-001 | Deterministic calculation & Zod finite bounds | `src/lib/calculator.ts`, `src/types.ts`, `api/v1/capacity-evaluation.ts` | `tests/readiness.test.ts` (NaN/Infinity rejection) | Verified |
| FR-002 | Explicit unit conversions (`CU`, `CU-seconds`, `GiB`/`GB`) | `src/lib/fabric/engine/units.ts` | `tests/readiness.test.ts` (`5,529,600` & `3M` example) | Verified |
| FR-003 | Evidence levels & insufficient evidence state | `src/types.ts`, `src/lib/calculator.ts` | `tests/readiness.test.ts` | Verified |
| FR-004 | Workload models (ADF, Spark, Power BI) | `src/lib/calculator.ts` | `tests/readiness.test.ts` | Guided Heuristic |
| FR-005 | Target utilization & F2048+ multi-capacity overflow | `src/lib/fabric/engine/units.ts`, `src/lib/calculator.ts` | `tests/readiness.test.ts` (`42.9 @ 70%`, `>2048 CU`) | Verified |
| FR-006 | Provenance (`calculationId`, `inputHash`, `explainResult`) | `src/lib/calculator.ts`, `src/lib/fabric/engine/units.ts` | `tests/readiness.test.ts` | Verified |
| FR-007 | Smoothing & throttling simulation separation | `src/lib/observability.ts`, `src/lib/calculator.ts` | `tests/readiness.test.ts` | Verified (Heuristic/Client) |
| FR-008 | Versioned source registry with meter/region/hash | `src/data/sourceRegistry.ts` | `tests/readiness.test.ts` | Verified (2026-10 snapshot) |
| FR-009 | PAYG vs 1-Yr RI (`40.56%` / `0.5944`), 730h & exclusions | `src/lib/fabric/engine/catalog.ts`, `src/lib/pricing.ts`, `src/lib/calculator.ts` | `tests/readiness.test.ts` | Verified |
| FR-010 | Conditional F64+ free-viewer & Copilot eligibility | `src/lib/fabric/engine/licensing.ts`, `src/components/FabricAIAdvisor.tsx` | `tests/readiness.test.ts` | Verified |
| FR-011 | Sensitivity, break-even & snapshot validation | `src/lib/pricing.ts` | `tests/readiness.test.ts` | Verified |
| FR-012 | Canonical Scenario v4.0 schema & derived evaluation | `src/types.ts`, `src/lib/scenarios.ts` | `tests/readiness.test.ts` | Verified |
| FR-013 | Local-first persistence, import validation & recovery | `src/lib/scenarios.ts` | `tests/readiness.test.ts` + E2E | Verified |
| FR-014 | Zero-denominator `"N/A"` & currency-checked comparison | `src/lib/scenarios.ts` (`compareScenarios`) | `tests/readiness.test.ts` | Verified |
| FR-015 | Graph duplicate ID & dangling/self-loop validation | `src/lib/architecture.ts` | `tests/readiness.test.ts` | Verified |
| FR-016 | Structural completeness vs engineering readiness | `src/lib/architecture.ts` (`engineeringReadiness`) | `tests/readiness.test.ts` | Verified |
| FR-017 | Reference templates & sanitized SVG/JSON export | `src/lib/architecture.ts`, `src/lib/architecture-svg.ts` | `tests/readiness.test.ts` + E2E | Verified |
| FR-018 | Client-side CSV/JSON telemetry ingestion & isolation | `src/lib/observability.ts` | `tests/readiness.test.ts` | Verified |
| FR-019 | Grounded deterministic advisor fallback | `src/lib/fabric/advisor/recommendations.ts` | `tests/readiness.test.ts` | Verified |
