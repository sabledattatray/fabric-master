/**
 * Mode B: Calibrated Workload Modeling Engine (Phase 9)
 * Computes capacity demand strictly from user-supplied pilot-run measurements
 * (operation duration, daily frequency, observed CU-seconds per run).
 * Never fabricates missing telemetry.
 */

import { z } from "zod";
import { FABRIC_SKUS, MAX_SINGLE_SKU_CU } from "./catalog";
import {
  averageCuToTargetCu,
  computeInputHash,
  cuSecondsToAverageCu,
  dailyCuSecondsBudget,
  SECONDS_PER_DAY,
} from "./units";

export const PilotOperationSchema = z.object({
  name: z.string().min(1).max(120),
  workloadType: z.enum(["background", "interactive"]),
  operationDurationSeconds: z.number().finite().nonnegative().max(SECONDS_PER_DAY),
  dailyRuns: z.number().finite().nonnegative().max(1_000_000),
  observedCuSecondsPerRun: z.number().finite().nonnegative().max(1_000_000_000),
});

export const CalibratedWorkloadInputSchema = z.object({
  operations: z.array(PilotOperationSchema).max(200),
  observationWindowSeconds: z.number().finite().positive().max(31_536_000).default(SECONDS_PER_DAY),
  peakConcurrencyMultiplier: z.number().finite().min(1).max(20).default(1),
  targetUtilizationFraction: z.number().finite().min(0.1).max(1).default(0.7),
  annualGrowthFactor: z.number().finite().min(0.1).max(10).default(1),
  guidedBaselineCu: z.number().finite().nonnegative().optional(),
});

export type CalibratedWorkloadInput = z.infer<typeof CalibratedWorkloadInputSchema>;

export interface CalibratedWorkloadResult {
  success: boolean;
  evidenceLevel: "calibrated_model" | "insufficient_evidence";
  inputHash: string;
  totalObservedCuSeconds: number;
  backgroundCuSeconds: number;
  interactiveCuSeconds: number;
  observedAverageCu: number;
  peakAdjustedCu: number;
  projectedCu: number;
  requiredTargetCu: number;
  recommendedSkuName: string;
  recommendedSkuCu: number;
  feasibleSingleSku: boolean;
  dailyBudgetCuSeconds: number;
  guidedVsCalibratedDeltaCu: number | null;
  guidedVsCalibratedDeltaPercent: string | null;
  warnings: string[];
  error?: string;
}

export function calculateCalibratedWorkload(rawInput: unknown): CalibratedWorkloadResult {
  try {
    const input = CalibratedWorkloadInputSchema.parse(rawInput);
    const inputHash = computeInputHash(input);
    const warnings: string[] = [];

    if (input.operations.length === 0) {
      return {
        success: false,
        evidenceLevel: "insufficient_evidence",
        inputHash,
        totalObservedCuSeconds: 0,
        backgroundCuSeconds: 0,
        interactiveCuSeconds: 0,
        observedAverageCu: 0,
        peakAdjustedCu: 0,
        projectedCu: 0,
        requiredTargetCu: 0,
        recommendedSkuName: "Insufficient Evidence",
        recommendedSkuCu: 0,
        feasibleSingleSku: false,
        dailyBudgetCuSeconds: 0,
        guidedVsCalibratedDeltaCu: null,
        guidedVsCalibratedDeltaPercent: null,
        warnings: ["No pilot-run operation measurements supplied; cannot compute calibrated model."],
        error: "Insufficient evidence: at least one pilot-run operation measurement is required.",
      };
    }

    let backgroundCuSeconds = 0;
    let interactiveCuSeconds = 0;
    for (const op of input.operations) {
      const cuSec = op.dailyRuns * op.observedCuSecondsPerRun;
      if (op.workloadType === "background") {
        backgroundCuSeconds += cuSec;
      } else {
        interactiveCuSeconds += cuSec;
      }
      if (op.operationDurationSeconds === 0 && op.dailyRuns > 0) {
        warnings.push(`Operation "${op.name}" has 0s duration; verify pilot measurement timing.`);
      }
      if (op.observedCuSecondsPerRun === 0 && op.dailyRuns > 0) {
        warnings.push(`Operation "${op.name}" reports 0 CU-seconds; verify Capacity Metrics export.`);
      }
    }

    const totalObservedCuSeconds = backgroundCuSeconds + interactiveCuSeconds;
    if (input.peakConcurrencyMultiplier === 1 && interactiveCuSeconds > 0) {
      warnings.push("Peak concurrency multiplier is 1.0x; validate 5-minute interactive bursts in pilot telemetry.");
    }

    const observedAverageCu = cuSecondsToAverageCu(totalObservedCuSeconds, input.observationWindowSeconds);
    const peakAdjustedCu = observedAverageCu * input.peakConcurrencyMultiplier;
    const projectedCu = peakAdjustedCu * input.annualGrowthFactor;
    const requiredTargetCu = averageCuToTargetCu(projectedCu, input.targetUtilizationFraction);

    const match = FABRIC_SKUS.find((s) => s.cu >= requiredTargetCu);
    const feasibleSingleSku = Boolean(match);
    const selectedSku = match || FABRIC_SKUS[FABRIC_SKUS.length - 1];

    if (!feasibleSingleSku) {
      warnings.push(
        `Calibrated target (${requiredTargetCu.toFixed(2)} CU) exceeds single F2048 (${MAX_SINGLE_SKU_CU} CU); multi-capacity isolation is required.`
      );
    }

    let guidedVsCalibratedDeltaCu: number | null = null;
    let guidedVsCalibratedDeltaPercent: string | null = null;
    if (input.guidedBaselineCu !== undefined) {
      guidedVsCalibratedDeltaCu = Number((observedAverageCu - input.guidedBaselineCu).toFixed(2));
      guidedVsCalibratedDeltaPercent =
        input.guidedBaselineCu === 0
          ? "N/A"
          : `${(((observedAverageCu - input.guidedBaselineCu) / input.guidedBaselineCu) * 100).toFixed(2)}%`;
    }

    return {
      success: true,
      evidenceLevel: "calibrated_model",
      inputHash,
      totalObservedCuSeconds,
      backgroundCuSeconds,
      interactiveCuSeconds,
      observedAverageCu,
      peakAdjustedCu,
      projectedCu,
      requiredTargetCu,
      recommendedSkuName: feasibleSingleSku
        ? selectedSku.name
        : `Multi-Capacity (${Math.ceil(requiredTargetCu / MAX_SINGLE_SKU_CU)}× F2048)`,
      recommendedSkuCu: selectedSku.cu,
      feasibleSingleSku,
      dailyBudgetCuSeconds: dailyCuSecondsBudget(selectedSku.cu),
      guidedVsCalibratedDeltaCu,
      guidedVsCalibratedDeltaPercent,
      warnings,
    };
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : "Invalid calibrated workload payload.";
    return {
      success: false,
      evidenceLevel: "insufficient_evidence",
      inputHash: "",
      totalObservedCuSeconds: 0,
      backgroundCuSeconds: 0,
      interactiveCuSeconds: 0,
      observedAverageCu: 0,
      peakAdjustedCu: 0,
      projectedCu: 0,
      requiredTargetCu: 0,
      recommendedSkuName: "Invalid Input",
      recommendedSkuCu: 0,
      feasibleSingleSku: false,
      dailyBudgetCuSeconds: 0,
      guidedVsCalibratedDeltaCu: null,
      guidedVsCalibratedDeltaPercent: null,
      warnings: [msg],
      error: msg,
    };
  }
}
