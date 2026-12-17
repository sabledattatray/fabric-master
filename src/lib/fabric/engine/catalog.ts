/**
 * Canonical Fabric SKU Catalog & Baseline Commercial Constants
 * Shared between calculator.ts and pricing.ts to prevent drift or circular imports.
 */

export interface FabricSkuSpec {
  name: string;
  cu: number;
  pricePerHourUSD: number;
  freePowerBiViewersSupported: boolean;
}

export const US_EAST_CU_HOUR_RATE_USD = 0.18;
export const PUBLISHED_1YR_RI_DISCOUNT_FRACTION = 0.4056;
export const PUBLISHED_1YR_RI_MULTIPLIER = 1 - PUBLISHED_1YR_RI_DISCOUNT_FRACTION; // 0.5944

export const FABRIC_SKUS: readonly FabricSkuSpec[] = [
  { name: "F2", cu: 2, pricePerHourUSD: 0.36, freePowerBiViewersSupported: false },
  { name: "F4", cu: 4, pricePerHourUSD: 0.72, freePowerBiViewersSupported: false },
  { name: "F8", cu: 8, pricePerHourUSD: 1.44, freePowerBiViewersSupported: false },
  { name: "F16", cu: 16, pricePerHourUSD: 2.88, freePowerBiViewersSupported: false },
  { name: "F32", cu: 32, pricePerHourUSD: 5.76, freePowerBiViewersSupported: false },
  { name: "F64", cu: 64, pricePerHourUSD: 11.52, freePowerBiViewersSupported: true },
  { name: "F128", cu: 128, pricePerHourUSD: 23.04, freePowerBiViewersSupported: true },
  { name: "F256", cu: 256, pricePerHourUSD: 46.08, freePowerBiViewersSupported: true },
  { name: "F512", cu: 512, pricePerHourUSD: 92.16, freePowerBiViewersSupported: true },
  { name: "F1024", cu: 1024, pricePerHourUSD: 184.32, freePowerBiViewersSupported: true },
  { name: "F2048", cu: 2048, pricePerHourUSD: 368.64, freePowerBiViewersSupported: true },
] as const;

export const MAX_SINGLE_SKU_CU = 2048;
