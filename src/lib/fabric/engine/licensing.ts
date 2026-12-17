/**
 * Centralized Microsoft Fabric Licensing & Feature Eligibility Rules (FR-010)
 * Distinguishes authors (Pro/PPU), free viewers (conditional F64+), and Copilot eligibility.
 */

export type EligibilityState = "eligible" | "not_eligible" | "conditional" | "unknown";

export interface LicensingEligibilityOptions {
  tenantCopilotEnabled?: boolean;
  regionSupportedForCopilot?: boolean;
  viewerContext?: "internal_org" | "external_b2b" | "unknown";
}

export interface LicensingEligibilityResult {
  skuCu: number;
  authorLicenseRequired: "Power BI Pro or PPU";
  freePowerBiViewers: EligibilityState;
  freeViewerRationale: string;
  copilotEligibility: EligibilityState;
  copilotRationale: string;
  sourceIds: string[];
}

export function evaluateLicensingEligibility(
  skuCu: number,
  options: LicensingEligibilityOptions = {}
): LicensingEligibilityResult {
  const viewerContext = options.viewerContext ?? "unknown";

  let freePowerBiViewers: EligibilityState;
  let freeViewerRationale: string;

  if (skuCu < 64) {
    freePowerBiViewers = "not_eligible";
    freeViewerRationale =
      "Capacities below F64 require Power BI Pro or PPU licenses for both report authors and report viewers.";
  } else if (viewerContext === "unknown") {
    freePowerBiViewers = "conditional";
    freeViewerRationale =
      "F64+ capacities support free Power BI viewing when the capacity is active, the workspace is assigned, and organizational viewer permissions apply; authors still require Pro or PPU.";
  } else if (viewerContext === "external_b2b") {
    freePowerBiViewers = "conditional";
    freeViewerRationale =
      "External B2B guest viewing on F64+ depends on Entra B2B tenant policies and workspace sharing configuration; verify Microsoft Learn licensing rules.";
  } else {
    freePowerBiViewers = "eligible";
    freeViewerRationale =
      "F64+ capacity supports organizational Power BI Free viewers for assigned workspaces; content creators and publishers still require Pro or PPU.";
  }

  let copilotEligibility: EligibilityState;
  let copilotRationale: string;

  if (skuCu < 2) {
    copilotEligibility = "not_eligible";
    copilotRationale = "A valid paid Fabric F-SKU (F2 or higher) is required for Copilot consumption.";
  } else if (
    options.tenantCopilotEnabled === undefined ||
    options.regionSupportedForCopilot === undefined
  ) {
    copilotEligibility = "unknown";
    copilotRationale =
      "Copilot in Fabric is supported on paid F-SKUs (F2+), but eligibility depends on tenant admin settings and regional availability (unknown until verified).";
  } else if (!options.tenantCopilotEnabled || !options.regionSupportedForCopilot) {
    copilotEligibility = "not_eligible";
    copilotRationale =
      "Copilot is unavailable because either tenant Copilot admin enablement or regional support is disabled.";
  } else {
    copilotEligibility = "eligible";
    copilotRationale =
      "Paid F-SKU, tenant admin enablement, and supported region prerequisites are satisfied; Copilot consumes CUs against capacity.";
  }

  return {
    skuCu,
    authorLicenseRequired: "Power BI Pro or PPU",
    freePowerBiViewers,
    freeViewerRationale,
    copilotEligibility,
    copilotRationale,
    sourceIds: ["ms-fabric-licenses", "ms-fabric-copilot-consumption"],
  };
}
