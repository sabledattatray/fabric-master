/**
 * Canonical Fabric Engineering Units, Conversions & Deterministic Hashing
 * Implements FR-001, FR-002, FR-005, FR-006.
 */

export const SECONDS_PER_DAY = 86400;
export const STANDARD_MONTH_HOURS = 730;
export const GIB_TO_GB_FACTOR = 1.073741824;

export function assertFiniteNumber(value: number, name: string): number {
  if (typeof value !== "number" || !Number.isFinite(value)) {
    throw new RangeError(`${name} must be a finite number (received ${String(value)}).`);
  }
  return value;
}

export function assertFiniteNonNegative(value: number, name: string): number {
  assertFiniteNumber(value, name);
  if (value < 0) {
    throw new RangeError(`${name} must be non-negative (received ${value}).`);
  }
  return value;
}

export function assertFinitePositive(value: number, name: string): number {
  assertFiniteNumber(value, name);
  if (value <= 0) {
    throw new RangeError(`${name} must be strictly positive (received ${value}).`);
  }
  return value;
}

/** Daily CU-seconds budget for a given Fabric SKU (e.g., F64 = 64 * 86,400 = 5,529,600). */
export function dailyCuSecondsBudget(skuCu: number): number {
  return assertFiniteNonNegative(skuCu, "skuCu") * SECONDS_PER_DAY;
}

/** Average CU rate from total CU-seconds consumed over an observation window in seconds. */
export function cuSecondsToAverageCu(totalCuSeconds: number, observationSeconds: number): number {
  const cuSec = assertFiniteNonNegative(totalCuSeconds, "totalCuSeconds");
  const obsSec = assertFinitePositive(observationSeconds, "observationSeconds");
  return cuSec / obsSec;
}

/** Utilization fraction (0..1+) of average CU against provisioned capacity CU. */
export function utilizationFraction(averageCu: number, capacityCu: number): number {
  const avg = assertFiniteNonNegative(averageCu, "averageCu");
  const cap = assertFinitePositive(capacityCu, "capacityCu");
  return avg / cap;
}

/** Required CU capacity for a given average demand and target utilization fraction (e.g., 42.9 / 0.70 = 61.2857...). */
export function averageCuToTargetCu(averageCu: number, targetUtilizationFraction: number): number {
  const avg = assertFiniteNonNegative(averageCu, "averageCu");
  const target = assertFinitePositive(targetUtilizationFraction, "targetUtilizationFraction");
  if (target > 1) {
    throw new RangeError(`targetUtilizationFraction must be <= 1 (received ${target}).`);
  }
  return avg / target;
}

export function cuHoursToCuSeconds(cuHours: number): number {
  return assertFiniteNonNegative(cuHours, "cuHours") * 3600;
}

export function cuSecondsToCuHours(cuSeconds: number): number {
  return assertFiniteNonNegative(cuSeconds, "cuSeconds") / 3600;
}

export function gibToGb(gib: number): number {
  return assertFiniteNonNegative(gib, "gib") * GIB_TO_GB_FACTOR;
}

export function gbToGib(gb: number): number {
  return assertFiniteNonNegative(gb, "gb") / GIB_TO_GB_FACTOR;
}

function canonicalStringify(value: unknown): string {
  if (value === null || typeof value !== "object") {
    return JSON.stringify(value);
  }
  if (Array.isArray(value)) {
    return `[${value.map(canonicalStringify).join(",")}]`;
  }
  const obj = value as Record<string, unknown>;
  const keys = Object.keys(obj).sort();
  return `{${keys
    .filter((k) => obj[k] !== undefined)
    .map((k) => `${JSON.stringify(k)}:${canonicalStringify(obj[k])}`)
    .join(",")}}`;
}

/** Deterministic FNV-1a 64-bit hex hash of canonicalized inputs (timestamps excluded). */
export function computeInputHash(input: unknown): string {
  const serialized = canonicalStringify(input);
  let hash = 0xcbf29ce484222325n;
  const prime = 0x100000001b3n;
  for (let i = 0; i < serialized.length; i++) {
    hash ^= BigInt(serialized.charCodeAt(i));
    hash = BigInt.asUintN(64, hash * prime);
  }
  return hash.toString(16).padStart(16, "0");
}
