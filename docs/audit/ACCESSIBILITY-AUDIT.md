# Accessibility Audit — Phase 0

- **Automated Coverage (`tests/e2e/functional-and-a11y.spec.ts`):** `@axe-core/playwright` WCAG 2.1/2.2 AA critical/serious audit passes on 9 routes: `/`, `/wizard`, `/workspace`, `/tco`, `/architecture/planner`, `/governance`, `/certifications`, `/power-bi-capacity`, `/migration-planner` (`18/18` E2E tests pass).
- **Manual/Automated Gaps:**
  - Keyboard-only focus/navigation and 320px/375px/768px/1024px/1440px horizontal-overflow checks should be verified across `/results` and `/observability`.
  - Architecture Studio (`ArchitectureCanvas.tsx`) keyboard alternatives to drag-and-drop should be verified against `FR-015`.
