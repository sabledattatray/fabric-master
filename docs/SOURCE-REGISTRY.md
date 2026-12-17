# Source Registry (`src/data/sourceRegistry.ts`)

Authoritative Microsoft Learn and Azure Pricing references are tracked in `OFFICIAL_SOURCE_REGISTRY` with `sourceId`, `url`, `lastVerifiedDate`, `effectiveDate`, `retrievalDate`, `region`, `meter`, `currency`, `unit`, `snapshotHash`, and `status`.

- Primary pricing snapshot: `2026-10` (`$0.1800/CU/hr` US East baseline, `40.56%` published 1-Year Reserved discount = `0.5944` multiplier).
- Live Azure Retail Prices API (`https://prices.azure.com/api/retail/prices`) is used where reachable with automatic fallback to the pinned snapshot.
