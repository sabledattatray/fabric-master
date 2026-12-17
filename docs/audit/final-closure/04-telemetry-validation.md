# 04 — Telemetry Validation (Mode C)

- **Implementation:** `src/lib/observability.ts` (`parseTelemetryCSV`, `parseTelemetryJSON`, `simulateBurstingAndSmoothing`, `compareTelemetryWithScenario`).
- **Capabilities Verified:** Schema/timestamp validation, malformed row isolation (`rejectedRecords`), 24h background vs interactive smoothing, throttling stage detection, estimated-vs-observed fit assessment, synthetic sample labeling (`sample_medallion`, `sample_throttled`, `sample_spark`), and 100% client-side execution.
- **Limitation:** Live Microsoft Fabric tenant API connection is not implemented and is not claimed.
