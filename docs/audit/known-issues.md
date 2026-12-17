# Known Issues — Phase 0 Prioritized Backlog

| ID | Severity | Area | Description |
| :--- | :--- | :--- | :--- |
| KI-001 | P0 | `api/v1/capacity-evaluation.ts` | Duplicates `calculator.ts` and divides by `calculatedCuBaseline` without zero guard (`Infinity` on zero input). |
| KI-002 | P0 | `src/lib/calculator.ts` | Silences `demand > 2048` by clamping to `F2048` instead of returning `no_feasible_single_sku` + multi-capacity guidance (`FR-005`). |
| KI-003 | P0 | `src/lib/calculator.ts` | Uses hardcoded `* 0.59` (41%) while `assumptions[]` & `pricing.ts` use `40.56%`; ignores `regionId`/`currencyCode` in `financialSummary`. |
| KI-004 | P0 | `src/lib/calculator.ts` | Missing `FR-002`/`FR-006` provenance envelope (`calculationId`, `engineVersion`, `inputHash`, `sourceIds`, `evidenceLevel`, unit helpers). |
| KI-005 | P0 | `src/data/sourceRegistry.ts` | Missing `region`, `meter`, `currency`, `unit`, `retrievalDate`, `snapshotHash` fields (`FR-008`). |
| KI-006 | P1 | `src/components/FabricAIAdvisor.tsx` | Contains unconditional F64 free-viewer wording and hardcoded 41% savings text (`FR-010`). |
| KI-007 | P1 | `server.ts` | `/api/v1/health` reports stale `version: "5.0.0"` and omits CSP header. |
