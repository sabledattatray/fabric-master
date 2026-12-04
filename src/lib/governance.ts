/**
 * Local-First Microsoft Fabric Governance Readiness Assessment
 * Evaluates 12 enterprise governance domains deterministically without claiming regulatory compliance.
 */

export type GovernanceMaturityLevel = 0 | 1 | 2 | 3;

export interface GovernanceControlItem {
  id: string;
  domain: string;
  question: string;
  weight: number;
  referenceUrl: string;
  remediation: string;
}

export const GOVERNANCE_CONTROLS: GovernanceControlItem[] = [
  {
    id: "gov-iam",
    domain: "Identity & Access Management",
    question: "Are Entra ID security groups (not individual users) used for Fabric capacity and workspace roles?",
    weight: 10,
    referenceUrl: "https://learn.microsoft.com/en-us/fabric/security/security-overview",
    remediation: "Replace individual user assignments with Entra ID security groups and review Admin/Member privileges quarterly.",
  },
  {
    id: "gov-ws-admin",
    domain: "Workspace Administration",
    question: "Are workspace Admin permissions restricted to platform engineering and separated from capacity admins?",
    weight: 8,
    referenceUrl: "https://learn.microsoft.com/en-us/fabric/fundamentals/roles-workspaces",
    remediation: "Limit Workspace Admin role to automation service principals and designated domain leads.",
  },
  {
    id: "gov-ownership",
    domain: "Data Ownership",
    question: "Does every Gold Lakehouse, Warehouse, and Semantic Model have a named business and technical owner?",
    weight: 8,
    referenceUrl: "https://learn.microsoft.com/en-us/fabric/governance/governance-compliance-overview",
    remediation: "Assign domain owners in Fabric Domains and document SLAs per certified Gold item.",
  },
  {
    id: "gov-rbac",
    domain: "Security Roles & OneLake RBAC",
    question: "Are OneLake data access roles, RLS/OLS, or workspace viewer boundaries enforced between Bronze and Gold?",
    weight: 10,
    referenceUrl: "https://learn.microsoft.com/en-us/fabric/onelake/onelake-security-overview",
    remediation: "Isolate raw Bronze ingestion in restricted workspaces and expose Gold tables via scoped OneLake shortcuts.",
  },
  {
    id: "gov-classification",
    domain: "Data Classification",
    question: "Are PII, financial, and confidential datasets inventoried and classified before ingestion?",
    weight: 8,
    referenceUrl: "https://learn.microsoft.com/en-us/fabric/governance/information-protection",
    remediation: "Tag sensitive columns in ingestion contracts and mask/tokenize PII before Silver/Gold publication.",
  },
  {
    id: "gov-labels",
    domain: "Sensitivity Labels",
    question: "Are Microsoft Purview sensitivity labels applied and inherited across Lakehouses, Semantic Models, and Power BI exports?",
    weight: 8,
    referenceUrl: "https://learn.microsoft.com/en-us/fabric/governance/information-protection",
    remediation: "Enable Purview sensitivity label inheritance in the Fabric Admin Portal.",
  },
  {
    id: "gov-lineage",
    domain: "Data Lineage",
    question: "Is end-to-end lineage tracked from source systems through pipelines/notebooks to Power BI reports?",
    weight: 8,
    referenceUrl: "https://learn.microsoft.com/en-us/fabric/governance/lineage",
    remediation: "Use Fabric Lineage View and Purview scanning across ingestion, transformation, and BI workspaces.",
  },
  {
    id: "gov-env-sep",
    domain: "Environment Separation",
    question: "Are Dev, Test/UAT, and Production isolated into separate workspaces (and non-prod capacities)?",
    weight: 10,
    referenceUrl: "https://learn.microsoft.com/en-us/fabric/cicd/manage-deployment",
    remediation: "Separate Dev/Test/Prod workspaces so ad-hoc notebook runs cannot throttle Production Direct Lake queries.",
  },
  {
    id: "gov-deploy",
    domain: "Deployment Governance",
    question: "Are workspace changes versioned in Git (PBIP/TMDL) and promoted via Deployment Pipelines or CI/CD?",
    weight: 10,
    referenceUrl: "https://learn.microsoft.com/en-us/fabric/cicd/git-integration/intro-to-git-integration",
    remediation: "Enable Fabric Git Integration with feature-branch PR reviews and parameterized Deployment Pipelines.",
  },
  {
    id: "gov-monitoring",
    domain: "Monitoring & Observability",
    question: "Are Capacity Metrics App exports and Workspace Monitoring reviewed weekly for smoothing and throttling?",
    weight: 8,
    referenceUrl: "https://learn.microsoft.com/en-us/fabric/enterprise/metrics-app",
    remediation: "Schedule weekly Capacity Metrics reviews and alert on >85% smoothed utilization.",
  },
  {
    id: "gov-incident",
    domain: "Incident Management",
    question: "Are pipeline failures, data-quality gate breaches, and capacity throttling routed to an on-call runbook?",
    weight: 6,
    referenceUrl: "https://learn.microsoft.com/en-us/fabric/real-time-intelligence/data-activator/activator-introduction",
    remediation: "Configure Fabric Activator or Pipeline alerts with suppression cooldowns and owner runbook links.",
  },
  {
    id: "gov-recovery",
    domain: "Recovery Planning (BCDR)",
    question: "Are OneLake BCDR, Delta time-travel retention, and capacity pause/failover procedures tested?",
    weight: 6,
    referenceUrl: "https://learn.microsoft.com/en-us/fabric/security/disaster-recovery",
    remediation: "Document RPO/RTO targets, enable OneLake BCDR where required, and test Git + Delta table recovery.",
  },
];

export interface GovernanceAssessmentResult {
  overallScorePercent: number;
  maturityBand: "Initial" | "Developing" | "Defined" | "Managed";
  gaps: Array<{
    id: string;
    domain: string;
    level: GovernanceMaturityLevel;
    priority: "High" | "Medium" | "Low";
    remediation: string;
    referenceUrl: string;
  }>;
  disclaimer: string;
}

export function evaluateGovernanceReadiness(
  responses: Record<string, GovernanceMaturityLevel>,
): GovernanceAssessmentResult {
  let maxWeighted = 0;
  let achievedWeighted = 0;
  const gaps: GovernanceAssessmentResult["gaps"] = [];

  for (const item of GOVERNANCE_CONTROLS) {
    const level = Math.max(0, Math.min(3, responses[item.id] ?? 0)) as GovernanceMaturityLevel;
    maxWeighted += item.weight * 3;
    achievedWeighted += item.weight * level;

    if (level < 3) {
      gaps.push({
        id: item.id,
        domain: item.domain,
        level,
        priority: level === 0 ? "High" : level === 1 ? "Medium" : "Low",
        remediation: item.remediation,
        referenceUrl: item.referenceUrl,
      });
    }
  }

  gaps.sort((a, b) => a.level - b.level);
  const overallScorePercent = maxWeighted > 0 ? Math.round((achievedWeighted / maxWeighted) * 100) : 0;
  const maturityBand: GovernanceAssessmentResult["maturityBand"] =
    overallScorePercent >= 85
      ? "Managed"
      : overallScorePercent >= 60
        ? "Defined"
        : overallScorePercent >= 35
          ? "Developing"
          : "Initial";

  return {
    overallScorePercent,
    maturityBand,
    gaps,
    disclaimer:
      "Self-assessment planning score only. Does not constitute regulatory certification, audit sign-off, or Microsoft compliance approval.",
  };
}
