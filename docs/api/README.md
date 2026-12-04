# Fabric Master REST API

## Endpoints

### `GET /api/v1/health`
Returns service health and current version (`5.0.0`).

### `POST /api/v1/capacity-evaluation`
Evaluates Data Factory, Spark, and Power BI workload inputs deterministically using Zod validation (`WorkloadCalculationSchema` in `src/types.ts`) and `calculateCapacity()` in `src/lib/calculator.ts`.

- **Request Body Limit:** `64 KB` (`express.json({ limit: "64kb" })`).
- **Source of Truth:** See [`openapi.yaml`](openapi.yaml) for exact schema definitions.

#### Example Request

```json
{
  "dataFactoryInput": {
    "monthlyPipelines": 1200,
    "avgActivities": 12,
    "dataVolumeGb": 450
  },
  "sparkComputeInput": {
    "totalNodes": 4,
    "vCoresPerNode": 8,
    "dailyRuntimeHours": 4
  },
  "powerBiInput": {
    "peakConcurrentUsers": 120,
    "queryComplexityScale": 2
  }
}
```

#### Error Responses
- `400 Bad Request`: Zod validation failure (`{ "success": false, "error": ... }`).
