# Calculation Audit (`docs/audits/calculation-audit.md`)

**Date:** 2026-12-04 · **Verification:** `npm run test:readiness` (**39/39** passing)

- **Centralized Engines:** `calculateCapacity()` (`src/lib/calculator.ts`), `calculateReservationEconomics()` & `calculateF32VsF64TcoBreakEven()` (`src/lib/pricing.ts`), `simulateBurstingAndSmoothing()` (`src/lib/observability.ts`), `deriveWorkloadFromArchitecture()` (`src/lib/architecture.ts`).
- **Validation & Boundary Safety:** Zod `WorkloadCalculationSchema`, `ScenarioSchema`, `F2048` upper-tier clamping, `0–50%` EA discount clamping, and `0–730` monthly operating hours clamping.
- **Transparency:** `<FormulaCitationDrawer />` exposes exact formulas and Microsoft Learn citations under TCO Break-Even and Bursting Simulator metrics; all outputs are explicitly labeled as planning estimates, separate from AI explanations.
