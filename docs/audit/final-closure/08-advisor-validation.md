# 08 — Advisor Validation

- **Implementation:** `src/lib/fabric/advisor/recommendations.ts` and `src/components/FabricAIAdvisor.tsx`.
- **Grounding & Safety:** Consumes deterministic outputs from `calculateCapacity()`, `calculateReservationEconomics()`, and `OFFICIAL_SOURCE_REGISTRY`. Sanitizes HTML/script tags and prompt-injection patterns (`sanitizeAdvisorInput`).
- **Deterministic Fallback:** Operates 100% deterministically without external AI API dependency; F64+ free-viewer copy reflects conditional context and Pro/PPU author requirements.
