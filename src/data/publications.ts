/**
 * Verified Publication & Community Registry (Fabric Master v5.0 - PRD Sections 45-57)
 * All external permalinks and community statistics were verified on 2026-12-04.
 * Do not imply Microsoft endorsement, partnership, or MVP/certification status.
 */

export type PublicationType =
  | "Community blog article"
  | "Technical discussion"
  | "Accepted solution"
  | "External technical article"
  | "Original Fabric Master article";

export interface PublicationEntry {
  id: string;
  slug: string;
  title: string;
  summary: string;
  authorId: string;
  publicationType: PublicationType;
  publisherName: string;
  originalUrl: string;
  companionPath?: string;
  publicationDate: string;
  lastReviewedDate: string;
  featuredImage: string;
  featuredImageAlt: string;
  topics: string[];
  status: "published" | "reviewed";
  featured: boolean;
  isExternal: boolean;
  relatedTools: { label: string; href: string }[];
  relatedGuides: { label: string; href: string }[];
  sourceVerifiedAt: string;
  canonicalStrategy: "self-referencing-companion" | "local-original";
  republicationPermission: "summary-and-link-only" | "full-local";
}

export interface CommunityDiscussionEntry {
  id: string;
  title: string;
  summary: string;
  category: string;
  originalUrl: string;
  date: string;
  relatedResource: { label: string; href: string };
}

export interface AcceptedSolutionEntry {
  id: string;
  questionTitle: string;
  problemSummary: string;
  solutionSummary: string;
  technology: string;
  originalUrl: string;
  status: "Accepted Solution";
  date: string;
  relatedResource: { label: string; href: string };
}

export const COMMUNITY_PROFILE_SNAPSHOT = {
  username: "sabledattatray",
  displayName: "Datta Sable",
  rank: "Advocate II",
  totalPosts: 39,
  acceptedSolutions: 4,
  likesReceived: 27,
  publishedArticles: 1,
  profileUrl: "https://community.fabric.microsoft.com/users/sabledattatray/1594798",
  lastVerifiedDate: "2026-12-04",
  note: "Dated community profile snapshot verified on December 4, 2026. Advocate II is a Microsoft Fabric Community contribution rank, not a Microsoft certification, MVP award, or employment designation.",
};

export const AUTHOR_PROFILE = {
  id: "datta-sable",
  name: "Datta Sable",
  title: "Creator of Fabric Master · BI & Data Platform Architect",
  personEntityId: "https://fabric.dattasable.com/authors/datta-sable#person",
  photo: "/images/author.webp",
  shortBio:
    "Datta Sable is a BI and automation professional with over 10 years of experience in business intelligence, MIS, data analytics and reporting automation. He is the creator of Fabric Master, an independent Microsoft Fabric engineering platform, and an active Microsoft Fabric Community contributor.",
  interests: [
    "Microsoft Fabric architecture",
    "OneLake & Medallion Lakehouse",
    "Fabric Data Warehouse",
    "Direct Lake & Semantic Modeling",
    "DAX, T-SQL & PySpark",
    "Capacity Planning & FinOps",
    "Governance & AI-Powered Analytics",
  ],
  links: {
    website: "https://dattasable.com",
    github: "https://github.com/sabledattatray",
    linkedin: "https://www.linkedin.com/in/dattasable/",
    community: "https://community.fabric.microsoft.com/users/sabledattatray/1594798",
  },
};

export const INDEPENDENCE_DISCLAIMER =
  "Fabric Master is an independent, open-source project created by Datta Sable. References to Microsoft Fabric and Microsoft Fabric Community publications are provided for educational and attribution purposes. Fabric Master is not affiliated with, sponsored by or endorsed by Microsoft.";

export const PUBLICATIONS_REGISTRY: PublicationEntry[] = [
  {
    id: "pub-fabric-iq-mcp",
    slug: "fabric-iq-semantic-models-ai-agents-mcp",
    title:
      "From Power BI Semantic Models to AI Agents: Enterprise Intelligence with Fabric IQ and MCP",
    summary:
      "Building reliable enterprise AI agents requires more than connecting a language model to business data. Using an illustrative financial services collections scenario, this publication explores how Power BI semantic models, Fabric IQ ontologies, data agents and MCP can support consistent business calculations, meaningful relationships and governed access to enterprise information.",
    authorId: "datta-sable",
    publicationType: "Community blog article",
    publisherName: "Microsoft Fabric Community (IQ Community Blog)",
    originalUrl:
      "https://community.fabric.microsoft.com/blog/fiq_comm_blog/from-power-bi-semantic-models-to-ai-agents-enterprise-intelligence-with-fabric-i/5452509",
    companionPath: "/publications/fabric-iq-semantic-models-ai-agents-mcp",
    publicationDate: "2026-12-04",
    lastReviewedDate: "2026-12-04",
    featuredImage: "/images/publications/power-bi-semantic-models-ai-agents-fabric-iq-mcp.webp",
    featuredImageAlt:
      "Architecture diagram connecting Power BI Semantic Models, Fabric IQ Ontologies, Data Agents, and Model Context Protocol (MCP)",
    topics: [
      "Microsoft Fabric IQ",
      "Power BI Semantic Models",
      "Ontologies",
      "Data Agents",
      "Model Context Protocol (MCP)",
      "Data Governance",
    ],
    status: "published",
    featured: true,
    isExternal: true,
    relatedTools: [
      { label: "Engineering Advisor", href: "/ai-advisor" },
      { label: "Architecture Planner", href: "/architecture/planner" },
      { label: "OneLake Visualizer", href: "/architecture/onelake" },
      { label: "Power BI Capacity Calculator", href: "/power-bi-capacity" },
    ],
    relatedGuides: [
      { label: "Direct Lake Query Modes & Capacity", href: "/blog/direct-lake-fabric-query-modes-fallback-capacity" },
      { label: "Security & Governance in Fabric", href: "/docs/security-and-governance" },
      { label: "Data Quality Gates for Lakehouses", href: "/blog/fabric-lakehouse-data-quality-gates-schema-validation" },
    ],
    sourceVerifiedAt: "2026-12-04",
    canonicalStrategy: "self-referencing-companion",
    republicationPermission: "summary-and-link-only",
  },
  {
    id: "pub-capacity-planning",
    slug: "microsoft-fabric-capacity-planning-workload-first",
    title: "Microsoft Fabric Capacity Planning: A Workload-First Method",
    summary:
      "Practical method for inventorying interactive and background Fabric workloads, measuring representative 30-second peaks, sizing an F-SKU, and validating before production.",
    authorId: "datta-sable",
    publicationType: "Original Fabric Master article",
    publisherName: "Fabric Master Engineering Blog",
    originalUrl: "https://fabric.dattasable.com/blog/microsoft-fabric-capacity-planning-workload-first",
    companionPath: "/blog/microsoft-fabric-capacity-planning-workload-first",
    publicationDate: "2026-11-28",
    lastReviewedDate: "2026-11-28",
    featuredImage: "/images/blog/microsoft-fabric-capacity-planning.webp",
    featuredImageAlt: "Microsoft Fabric Capacity Planning and F-SKU sizing architecture diagram",
    topics: ["Capacity Planning", "F-SKU Sizing", "Capacity Units"],
    status: "published",
    featured: false,
    isExternal: false,
    relatedTools: [{ label: "Capacity Calculator", href: "/wizard" }],
    relatedGuides: [{ label: "Capacity Units Guide", href: "/docs/understanding-fabric-capacities" }],
    sourceVerifiedAt: "2026-11-28",
    canonicalStrategy: "local-original",
    republicationPermission: "full-local",
  },
  {
    id: "pub-direct-lake",
    slug: "direct-lake-fabric-query-modes-fallback-capacity",
    title: "Direct Lake in Fabric: Query Modes, Fallback, and Capacity",
    summary:
      "How Direct Lake transcodes Delta Parquet columns from OneLake into VertiPaq memory, how OneLake and SQL endpoint modes differ, and how fallback affects report performance.",
    authorId: "datta-sable",
    publicationType: "Original Fabric Master article",
    publisherName: "Fabric Master Engineering Blog",
    originalUrl: "https://fabric.dattasable.com/blog/direct-lake-fabric-query-modes-fallback-capacity",
    companionPath: "/blog/direct-lake-fabric-query-modes-fallback-capacity",
    publicationDate: "2026-11-28",
    lastReviewedDate: "2026-11-28",
    featuredImage: "/images/blog/direct-lake-fabric-query-modes.webp",
    featuredImageAlt: "Microsoft Fabric Direct Lake query architecture with VertiPaq and DirectQuery fallback",
    topics: ["Power BI Semantic Models", "Direct Lake", "OneLake"],
    status: "published",
    featured: false,
    isExternal: false,
    relatedTools: [{ label: "Power BI Capacity Calculator", href: "/power-bi-capacity" }],
    relatedGuides: [{ label: "Power BI Concurrency Limits", href: "/docs/power-bi-concurrency-limits" }],
    sourceVerifiedAt: "2026-11-28",
    canonicalStrategy: "local-original",
    republicationPermission: "full-local",
  },
];

export const ACCEPTED_SOLUTIONS: AcceptedSolutionEntry[] = [
  {
    id: "sol-workspace-permissions",
    questionTitle: "Permissions in all workspaces",
    problemSummary:
      "Managing and auditing user/group role assignments consistently across multiple Microsoft Fabric workspaces without manual portal clicks.",
    solutionSummary:
      "Outlined a structured workspace role governance pattern separating Admin/Member/Contributor/Viewer permissions and automating inventory checks.",
    technology: "Workspace Governance & Security",
    originalUrl:
      "https://community.fabric.microsoft.com/discussions/ac_generaldiscussion/re-permissions-in-all-workspaces/5227827/replies/5240389",
    status: "Accepted Solution",
    date: "2026",
    relatedResource: { label: "Security & Governance Guide", href: "/docs/security-and-governance" },
  },
  {
    id: "sol-sqlmi-mirroring-cdc",
    questionTitle: "Microsoft Fabric mirroring SQLMI with update policy 2022 (CDC)",
    problemSummary:
      "Troubleshooting Azure SQL Managed Instance Mirroring behavior alongside SQL Server 2022 update policies and Change Data Capture (CDC) requirements.",
    solutionSummary:
      "Identified mirroring prerequisite checks, CDC/replication state alignment, and verification steps to restore continuous Delta replication into OneLake.",
    technology: "Fabric Mirroring & SQLMI",
    originalUrl:
      "https://community.fabric.microsoft.com/discussions/ac_generaldiscussion/re-microsoft-fabric-mirroring-sqlmi-with-update-policy-2022-cdc/5185613/replies/5186598",
    status: "Accepted Solution",
    date: "2026",
    relatedResource: { label: "Migration Planner", href: "/migration-planner" },
  },
  {
    id: "sol-onelake-storage-growth",
    questionTitle: "OneLake storage keeps growing?",
    problemSummary:
      "Unexpected OneLake storage growth in Lakehouse Delta tables despite steady logical row counts.",
    solutionSummary:
      "Explained Delta Lake time-travel retention and unreferenced Parquet versions, recommending scheduled VACUUM maintenance and retention policy checks.",
    technology: "OneLake & Delta Lake",
    originalUrl:
      "https://community.fabric.microsoft.com/discussions/ac_generaldiscussion/re-onelake-storage-keeps-growing/5182151/replies/5186074",
    status: "Accepted Solution",
    date: "2026",
    relatedResource: { label: "OneLake Visualizer", href: "/architecture/onelake" },
  },
  {
    id: "sol-lakehouse-folder-files",
    questionTitle: "User not able to place files in lakehouse folder",
    problemSummary:
      "Contributors/Viewers encountering permission errors when attempting to upload or write files into Lakehouse Files folders.",
    solutionSummary:
      "Clarified workspace role write permissions vs item-level read sharing and verified Contributor+ role requirements for Lakehouse file uploads.",
    technology: "Lakehouse Permissions",
    originalUrl:
      "https://community.fabric.microsoft.com/discussions/ac_generaldiscussion/re-user-not-able-to-place-files-in-lakehouse-folder/5182580/replies/5185638",
    status: "Accepted Solution",
    date: "2026",
    relatedResource: { label: "Lakehouse vs Warehouse Guide", href: "/blog/fabric-lakehouse-vs-warehouse-decision-guide" },
  },
];

export const TECHNICAL_DISCUSSIONS: CommunityDiscussionEntry[] = [
  {
    id: "disc-direct-lake-vs-import",
    title: "Direct Lake vs. Import Mode: Is Direct Lake Always the Better Architectural Choice?",
    summary:
      "Architectural comparison examining when Direct Lake on OneLake shines versus when Import mode remains preferable for small-to-medium semantic models, calculated tables, or strict latency SLAs.",
    category: "Power BI & Semantic Models",
    originalUrl:
      "https://community.fabric.microsoft.com/discussions/ac_generaldiscussion/direct-lake-vs-import-mode-is-direct-lake-always-the-better-architectural-choice/5455102",
    date: "2026",
    relatedResource: { label: "Direct Lake Query Modes Guide", href: "/blog/direct-lake-fabric-query-modes-fallback-capacity" },
  },
  {
    id: "disc-warehouse-polaris",
    title: "Deep-Dive: Microsoft Fabric Warehouse Internal Architecture (Polaris, V-Order & Lakehouse Tradeoffs)",
    summary:
      "Technical breakdown of the Polaris distributed SQL engine, V-Order Parquet layout, multi-table ACID transactions, and when to choose Warehouse vs Lakehouse.",
    category: "Data Warehouse & Architecture",
    originalUrl:
      "https://community.fabric.microsoft.com/discussions/ac_generaldiscussion/deep-dive-microsoft-fabric-warehouse-internal-architecture-polaris-v-order--lake/5338267",
    date: "2026",
    relatedResource: { label: "Lakehouse vs Warehouse Guide", href: "/blog/fabric-lakehouse-vs-warehouse-decision-guide" },
  },
  {
    id: "disc-ds-automated-decisions",
    title: "Turning Data Science Insights into Automated Business Decisions",
    summary:
      "Practical discussion on bridging ML model outputs in Fabric Lakehouses with governed operational triggers, Activator rules, and auditability.",
    category: "Data Science & Automation",
    originalUrl:
      "https://community.fabric.microsoft.com/discussions/ac_datascience/re-how-can-businesses-turn-data-science-insights-into-automated-business-decisio/5389242/replies/5455040",
    date: "2026",
    relatedResource: { label: "Architecture Planner", href: "/architecture/planner" },
  },
  {
    id: "disc-demand-forecasting",
    title: "Demand Forecasting with External Data in Fabric: Tracking Forecast Accuracy",
    summary:
      "Design notes on storing prediction snapshots in Delta tables and tracking MAPE/bias metrics across time horizons using Fabric notebooks and Power BI.",
    category: "Data Science & Analytics",
    originalUrl:
      "https://community.fabric.microsoft.com/discussions/ac_datascience/re-demand-forecasting-with-external-data-in-fabric-how-do-you-track-forecast-acc/5445726/replies/5454982",
    date: "2026",
    relatedResource: { label: "Spark CU Estimator", href: "/spark-estimator" },
  },
  {
    id: "disc-runtime-lakehouse-switch",
    title: "Runtime Lakehouse Switch Between Multiple Notebooks",
    summary:
      "Guidance on parameterizing Lakehouse references across modular Fabric notebooks and Data Factory pipelines for clean dev/test/prod promotion.",
    category: "Data Engineering",
    originalUrl:
      "https://community.fabric.microsoft.com/discussions/ac_dataengineering/re-runtime-lakehouse-switch-between-multiple-notebooks/5190857/replies/5452964",
    date: "2026",
    relatedResource: { label: "Metadata-Driven Pipelines", href: "/blog/metadata-driven-fabric-data-factory-pipelines" },
  },
];
