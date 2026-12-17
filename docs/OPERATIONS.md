# Operations, Migration & Rollback Runbook

- **Health Endpoint (`server.ts`):** `GET /api/v1/health` returns `{ status: "ok", service: "fabric-master", version, engineVersion }` without exposing secrets.
- **Static Deployment:** `npm run build` emits `dist/` (with `dist/build-info.json` and `dist/.htaccess`) for static hosting on Hostinger (`https://fabric.dattasable.com/`).
- **Schema Migration:** Scenario Schema `4.0` preserves localStorage keys (`fabric_master_scenarios`, `fabric_master_active_scenario_id`) without clearing prior user projects.
- **Rollback:** Check out `main` (`6a29157`), run `npm run build`, and redeploy `dist/` to Hostinger.
