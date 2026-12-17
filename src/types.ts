import { z } from 'zod';

export const WorkloadCalculationSchema = z.object({
  regionId: z.string().min(2).max(32).regex(/^[a-z0-9-]+$/),
  currencyCode: z.string().length(3).toUpperCase(),
  currentSkuCu: z.number().finite().positive().optional().nullable(),
  evidenceLevel: z.enum(["guided_estimate", "calibrated_model", "measured_telemetry"]).optional(),
  targetUtilizationFraction: z.number().finite().min(0.05).max(1).optional(),
  dataFactoryInput: z.object({
    monthlyPipelines: z.number().finite().nonnegative().max(10000000),
    avgActivities: z.number().finite().int().nonnegative().max(500),
    dataVolumeGb: z.number().finite().nonnegative().max(50000000)
  }),
  sparkComputeInput: z.object({
    totalNodes: z.number().finite().int().positive().max(2048),
    vCoresPerNode: z.number().finite().int().positive().refine(val => [2, 4, 8, 16, 32, 64].includes(val), {
      message: "Must align to standard cloud vCore configurations."
    }),
    dailyRuntimeHours: z.number().finite().nonnegative().max(24)
  }),
  powerBiInput: z.object({
    peakConcurrentUsers: z.number().finite().int().nonnegative().max(500000),
    queryComplexityScale: z.number().finite().int().min(1).max(5)
  })
});

export type WorkloadCalculationInput = z.infer<typeof WorkloadCalculationSchema>;

export interface SkuRecommendation {
  safeSkuName: string;
  safeSkuCu: number;
  costOptimizedSkuName: string;
  costOptimizedSkuCu: number;
  feasibleSingleSku?: boolean;
  multiCapacityRecommendation?: {
    requiredTotalCu: number;
    unitSkuName: string;
    unitSkuCu: number;
    unitCount: number;
  } | null;
}

export interface FinancialSummary {
  payAsYouGoHourlyCost: number;
  payAsYouGoMonthlyEstimate: number;
  reservedInstanceHourlyCost: number;
  reservedInstanceMonthlyEstimate: number;
  potentialSavingsMonthly: number;
}

export interface ThrottlingAnalysis {
  optimizedTierRiskPercentage: number;
  mitigationSmoothingHours: number;
}

export interface WorkloadBreakdown {
  dataFactoryCu: number;
  sparkCu: number;
  powerBiCu: number;
  backgroundCu: number;
  interactiveCu: number;
  rawDemandCu: number;
  safetyBufferPercent: number;
  safetyBufferCu: number;
  adjustedDemandCu: number;
}

export interface EvaluationResponse {
  success: boolean;
  calculatedCuBaseline: number;
  confidenceScore: number;
  reasons: string[];
  upgradeTimeline: string;
  alternatives: {
    lowerCostSku: string;
    lowerCostCu: number;
    futureReadySku: string;
    futureReadyCu: number;
  };
  assumptions: string[];
  targetSkuRecommendation: SkuRecommendation;
  financialSummary: FinancialSummary;
  throttlingAnalysis: ThrottlingAnalysis;
  workloadBreakdown?: WorkloadBreakdown;
  calculationId?: string;
  engineVersion?: string;
  scenarioId?: string;
  inputHash?: string;
  unit?: string;
  formulaId?: string;
  sourceIds?: string[];
  warnings?: string[];
  evidenceLevel?: "guided_estimate" | "calibrated_model" | "measured_telemetry" | "insufficient_evidence";
  timestamp?: string;
  datasetVersions?: {
    pricingSnapshotDate: string;
    skuCatalogVersion: string;
  };
  explainResult?: {
    intermediateUnrounded: {
      dataFactoryCu: number;
      sparkCu: number;
      powerBiCu: number;
      rawDemandCu: number;
      adjustedDemandCu: number;
      dailyCuSecondsBudget: number;
    };
    formulas: Record<string, string>;
  };
  error?: string;
}

export const ScenarioSchema = z.object({
  id: z.string().min(1).max(128).regex(/^[a-zA-Z0-9_-]+$/, { message: "ID must be alphanumeric, dashes, or underscores" }),
  schemaVersion: z.literal("4.0").default("4.0"),
  name: z.string().min(1).max(100).transform(s => s.trim().replace(/<[^>]*>/g, '')),
  description: z.string().max(500).optional().transform(s => s ? s.trim().replace(/<[^>]*>/g, '') : undefined),
  createdAt: z.string().datetime({ offset: true }).or(z.string().regex(/^\d{4}-\d{2}-\d{2}T/)),
  updatedAt: z.string().datetime({ offset: true }).or(z.string().regex(/^\d{4}-\d{2}-\d{2}T/)),
  region: z.string().min(2).max(32).default("eastus"),
  currency: z.string().length(3).default("USD"),
  inputs: WorkloadCalculationSchema,
  notes: z.string().max(2000).optional().transform(s => s ? s.trim().replace(/<[^>]*>/g, '') : undefined),
  tags: z.array(z.string().max(30).transform(s => s.trim().replace(/<[^>]*>/g, ''))).max(10).optional().default([]),
  evidenceLevel: z.enum(["measured", "model_based", "heuristic", "insufficient"]).optional().default("model_based"),
});

export type Scenario = z.infer<typeof ScenarioSchema> & {
  evaluation?: EvaluationResponse;
};

