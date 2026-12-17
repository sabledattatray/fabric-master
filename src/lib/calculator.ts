import { WorkloadCalculationSchema, EvaluationResponse } from "../types";
import { BUILD_INFO } from "./buildInfo";
import {
  FABRIC_SKUS,
  MAX_SINGLE_SKU_CU,
  PUBLISHED_1YR_RI_MULTIPLIER,
} from "./fabric/engine/catalog";
import {
  computeInputHash,
  dailyCuSecondsBudget,
  STANDARD_MONTH_HOURS,
} from "./fabric/engine/units";

export function calculateCapacity(data: unknown, scenarioId?: string): EvaluationResponse {
  try {
    // 1. Validate payload via Zod (rejects NaN, Infinity, negative quantities, unsafe bounds)
    const payload = WorkloadCalculationSchema.parse(data);
    const inputHash = computeInputHash(payload);
    const timestamp = new Date().toISOString();
    const calculationId = `calc-${inputHash}`;
    const evidenceLevel = payload.evidenceLevel || "guided_estimate";

    // 2. Deterministic Workload Formulation (unrounded intermediates)
    const dfCu =
      (payload.dataFactoryInput.monthlyPipelines / STANDARD_MONTH_HOURS) *
        payload.dataFactoryInput.avgActivities *
        0.005 +
      payload.dataFactoryInput.dataVolumeGb * 0.002;

    const sparkCu =
      payload.sparkComputeInput.totalNodes *
      payload.sparkComputeInput.vCoresPerNode *
      (payload.sparkComputeInput.dailyRuntimeHours / 24) *
      0.5;

    const pbiCu =
      payload.powerBiInput.peakConcurrentUsers *
      (payload.powerBiInput.queryComplexityScale * 0.2);

    const calculatedCuBaseline = dfCu + sparkCu + pbiCu;

    // 3. Determine SKUs (with explicit headroom/target utilization & no silent clamping above F2048)
    const targetUtil = payload.targetUtilizationFraction;
    const requiredSafeCu = targetUtil
      ? calculatedCuBaseline / targetUtil
      : calculatedCuBaseline * 1.5;

    const findTierIndex = (demand: number): number => {
      return FABRIC_SKUS.findIndex((sku) => sku.cu >= demand);
    };

    const rawOptimizedIdx = findTierIndex(calculatedCuBaseline);
    const rawSafeIdx = findTierIndex(requiredSafeCu);

    const feasibleSingleSku = rawOptimizedIdx >= 0 && rawSafeIdx >= 0;
    const optimizedIndex = rawOptimizedIdx >= 0 ? rawOptimizedIdx : FABRIC_SKUS.length - 1;
    const safeIndex = rawSafeIdx >= 0 ? rawSafeIdx : FABRIC_SKUS.length - 1;

    const optimizedSku = FABRIC_SKUS[optimizedIndex];
    const safeSku = FABRIC_SKUS[safeIndex];

    const warnings: string[] = [];
    if (calculatedCuBaseline === 0) {
      warnings.push(
        "All workload drivers are zero (0.00 CU); minimum F2 capacity baseline is returned."
      );
    }
    if (!feasibleSingleSku) {
      warnings.push(
        `Required capacity (${requiredSafeCu.toFixed(2)} CU planned / ${calculatedCuBaseline.toFixed(2)} CU raw) exceeds maximum single Fabric SKU (F2048 = ${MAX_SINGLE_SKU_CU} CU). Multi-capacity scale-out is required.`
      );
    }

    const multiCapacityRecommendation = !feasibleSingleSku
      ? {
          requiredTotalCu: Number(requiredSafeCu.toFixed(2)),
          unitSkuName: "F2048",
          unitSkuCu: MAX_SINGLE_SKU_CU,
          unitCount: Math.ceil(requiredSafeCu / MAX_SINGLE_SKU_CU),
        }
      : null;

    // Alternatives: Lower cost (1 tier below) and Future Ready (1 tier above)
    const lowerIndex = Math.max(0, optimizedIndex - 1);
    const futureIndex = Math.min(FABRIC_SKUS.length - 1, optimizedIndex + 1);
    const lowerCostSku = FABRIC_SKUS[lowerIndex];
    const futureReadySku = FABRIC_SKUS[futureIndex];

    // 4. Financial calculations (reconciled 40.56% published 1-Yr RI discount = 0.5944 multiplier)
    const payAsYouGoHourlyCost = optimizedSku.pricePerHourUSD;
    const payAsYouGoMonthlyEstimate = payAsYouGoHourlyCost * STANDARD_MONTH_HOURS;
    const reservedInstanceHourlyCost = payAsYouGoHourlyCost * PUBLISHED_1YR_RI_MULTIPLIER;
    const reservedInstanceMonthlyEstimate = reservedInstanceHourlyCost * STANDARD_MONTH_HOURS;
    const potentialSavingsMonthly = payAsYouGoMonthlyEstimate - reservedInstanceMonthlyEstimate;

    // 5. Throttling Analysis (heuristic based on buffer; guarded against division by zero)
    const bufferPercent =
      calculatedCuBaseline > 0
        ? ((optimizedSku.cu - calculatedCuBaseline) / calculatedCuBaseline) * 100
        : 100;
    const optimizedTierRiskPercentage = Math.max(
      0,
      Math.min(100, Math.round(50 - bufferPercent * 2))
    );

    // 6. Enterprise Recommendation Details
    const confidenceScore = Math.min(
      96,
      Math.max(85, Math.round(92 + (bufferPercent > 20 ? 4 : -2)))
    );

    const reasons = [
      `Provides ${optimizedSku.cu} Capacity Units (CUs) to process ${calculatedCuBaseline.toFixed(1)} baseline CU workload demand.`,
      payload.powerBiInput.peakConcurrentUsers > 50
        ? `Handles peak concurrency of ${payload.powerBiInput.peakConcurrentUsers} Power BI users.`
        : `Sufficient compute headroom for background Data Factory and Spark ETL jobs.`,
      optimizedSku.cu >= 64
        ? `Can support qualifying organizational Power BI Free viewers with appropriate context and permissions. Copilot eligibility is evaluated separately.`
        : `Cost-effective entry tier for small-to-medium team operations.`,
    ];

    // Forecast upgrade timeline (unified illustrative +50% 12-month / +100% 24-month growth curve)
    const growthCuMonth12 = calculatedCuBaseline * 1.5;
    const growthCuMonth24 = calculatedCuBaseline * 2.0;
    const upgradeTimeline =
      growthCuMonth12 > optimizedSku.cu
        ? "Estimated Upgrade Milestone: Within 12 Months (at +50% illustrative growth)"
        : growthCuMonth24 > optimizedSku.cu
          ? "Estimated Upgrade Milestone: 12–24 Months (at +100% illustrative growth)"
          : "Estimated Upgrade Milestone: Beyond 24 Months (2+ Years Headroom)";

    const dataFactoryCu = Number(dfCu.toFixed(2));
    const sparkCuRounded = Number(sparkCu.toFixed(2));
    const powerBiCu = Number(pbiCu.toFixed(2));
    const backgroundCu = Number((dataFactoryCu + sparkCuRounded).toFixed(2));
    const interactiveCu = powerBiCu;
    const rawDemandCu = Number(calculatedCuBaseline.toFixed(2));
    const safetyBufferCu = Number((requiredSafeCu - calculatedCuBaseline).toFixed(2));
    const adjustedDemandCu = Number(requiredSafeCu.toFixed(2));

    const assumptions = [
      "Heuristic planning outputs: confidence and risk scores are not measured probabilities, guarantees, or a Microsoft quote.",
      "Microsoft Fabric PAYG baseline pricing at $0.1800/CU/hour (US East / West baseline).",
      "1-Year Reserved Capacity pricing calculated with published 40.56% commitment discount (0.5944 multiplier).",
      "Background job (Spark / Data Factory) smoothing window of 24 hours.",
      "Interactive Power BI DAX query smoothing window of 5 minutes.",
      "Monthly operating estimate calculated at 730 hours/month.",
    ];

    return {
      success: true,
      calculatedCuBaseline: rawDemandCu,
      confidenceScore,
      reasons,
      upgradeTimeline,
      alternatives: {
        lowerCostSku: lowerCostSku.name,
        lowerCostCu: lowerCostSku.cu,
        futureReadySku: futureReadySku.name,
        futureReadyCu: futureReadySku.cu,
      },
      assumptions,
      targetSkuRecommendation: {
        safeSkuName: rawSafeIdx >= 0 ? safeSku.name : `Multi-Capacity (${multiCapacityRecommendation?.unitCount ?? 2}× F2048)`,
        safeSkuCu: safeSku.cu,
        costOptimizedSkuName: rawOptimizedIdx >= 0 ? optimizedSku.name : `Multi-Capacity (${Math.ceil(calculatedCuBaseline / MAX_SINGLE_SKU_CU)}× F2048)`,
        costOptimizedSkuCu: optimizedSku.cu,
        feasibleSingleSku,
        multiCapacityRecommendation,
      },
      financialSummary: {
        payAsYouGoHourlyCost: Number(payAsYouGoHourlyCost.toFixed(3)),
        payAsYouGoMonthlyEstimate: Number(payAsYouGoMonthlyEstimate.toFixed(2)),
        reservedInstanceHourlyCost: Number(reservedInstanceHourlyCost.toFixed(3)),
        reservedInstanceMonthlyEstimate: Number(reservedInstanceMonthlyEstimate.toFixed(2)),
        potentialSavingsMonthly: Number(potentialSavingsMonthly.toFixed(2)),
      },
      throttlingAnalysis: {
        optimizedTierRiskPercentage,
        mitigationSmoothingHours: 24,
      },
      workloadBreakdown: {
        dataFactoryCu,
        sparkCu: sparkCuRounded,
        powerBiCu,
        backgroundCu,
        interactiveCu,
        rawDemandCu,
        safetyBufferPercent: targetUtil ? Math.round((1 / targetUtil - 1) * 100) : 50,
        safetyBufferCu,
        adjustedDemandCu,
      },
      calculationId,
      engineVersion: BUILD_INFO.calculationEngineVersion,
      scenarioId,
      inputHash,
      unit: "CU",
      formulaId: "fabric-workload-heuristic-v4",
      sourceIds: [
        "ms-fabric-plan-capacity",
        "ms-fabric-pricing",
        "ms-fabric-throttling",
        "ms-fabric-licenses",
      ],
      warnings,
      evidenceLevel,
      timestamp,
      datasetVersions: {
        pricingSnapshotDate: "2026-10",
        skuCatalogVersion: "F2-F2048",
      },
      explainResult: {
        intermediateUnrounded: {
          dataFactoryCu: dfCu,
          sparkCu,
          powerBiCu,
          rawDemandCu: calculatedCuBaseline,
          adjustedDemandCu: requiredSafeCu,
          dailyCuSecondsBudget: dailyCuSecondsBudget(optimizedSku.cu),
        },
        formulas: {
          dataFactoryCu: "(monthlyPipelines / 730) * avgActivities * 0.005 + dataVolumeGb * 0.002",
          sparkCu: "totalNodes * vCoresPerNode * (dailyRuntimeHours / 24) * 0.5",
          powerBiCu: "peakConcurrentUsers * (queryComplexityScale * 0.2)",
          dailyCuSecondsBudget: "skuCu * 86400",
        },
      },
    };
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : "Invalid workload calculation payload.";
    return {
      success: false,
      calculatedCuBaseline: 0,
      confidenceScore: 0,
      reasons: [],
      upgradeTimeline: "",
      alternatives: { lowerCostSku: "", lowerCostCu: 0, futureReadySku: "", futureReadyCu: 0 },
      assumptions: [],
      targetSkuRecommendation: { safeSkuName: "", safeSkuCu: 0, costOptimizedSkuName: "", costOptimizedSkuCu: 0 },
      financialSummary: {
        payAsYouGoHourlyCost: 0,
        payAsYouGoMonthlyEstimate: 0,
        reservedInstanceHourlyCost: 0,
        reservedInstanceMonthlyEstimate: 0,
        potentialSavingsMonthly: 0,
      },
      throttlingAnalysis: { optimizedTierRiskPercentage: 0, mitigationSmoothingHours: 24 },
      evidenceLevel: "insufficient_evidence",
      warnings: [message],
      error: message,
    };
  }
}
