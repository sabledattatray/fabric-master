# 07 — Persistence & Migration

- **Implementation:** `src/lib/scenarios.ts` (`ScenarioSchema` v4.0, `migrateScenarioRecord`, `createScenarioBackupSnapshot`, `restoreScenarioBackupSnapshot`, `compareScenarios`, `importScenarioFromJSON`).
- **Verification (`tests/readiness.test.ts` + E2E):**
  - Historical `v2.0` scenario fixture migrates cleanly to `schemaVersion: "4.0"` with derived `evaluation` and zero data loss.
  - Corrupt backup JSON is rejected safely without clearing existing `localStorage` scenarios.
  - Oversized (`>512 KB`) imports are rejected.
  - Browser reload persistence verified in Chromium, Firefox, and WebKit E2E tests.
