# 06 — Architecture Validation

- **Implementation:** `src/lib/architecture.ts` (`validateArchitecture`) and `src/lib/architecture-svg.ts`.
- **Structural Rules:** Detects empty diagrams, disconnected nodes, missing source/storage/analytics/governance layers, duplicate node IDs, dangling edges referencing missing nodes, and self-loops.
- **9-Dimension Engineering Readiness:** Separates `structuralCompletenessScore` from `engineeringReadiness: "unverified_structural_only"`, evaluating `security`, `governance`, `data_quality`, `capacity`, `performance`, `recovery`, `monitoring`, `cost`, and `licensing` without claiming production readiness from graph topology alone.
