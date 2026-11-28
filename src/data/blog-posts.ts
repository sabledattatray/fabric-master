import { ADDITIONAL_BLOG_POSTS } from "./blog-posts-expansion";

export interface BlogPost {
  slug: string;
  title: string;
  metaTitle: string;
  description: string;
  keywords: string[];
  category: string;
  publishedAt: string;
  updatedAt: string;
  featuredImage: string;
  imageAlt: string;
  content: string;
}

const ORIGINAL_BLOG_POSTS: BlogPost[] = [
  {
    slug: "microsoft-fabric-capacity-planning-workload-first",
    title: "Microsoft Fabric Capacity Planning: A Workload-First Method",
    metaTitle: "Fabric Capacity Planning: A Workload-First Method | Fabric Master",
    description:
      "Learn a practical Microsoft Fabric capacity planning method: inventory workloads, measure representative peaks, size an F SKU, and validate before production.",
    keywords: [
      "Microsoft Fabric capacity planning",
      "Fabric capacity sizing",
      "Fabric SKU estimator",
      "Capacity Units",
      "Fabric Capacity Metrics app",
    ],
    category: "Capacity planning",
    publishedAt: "2026-11-28",
    updatedAt: "2026-11-28",
    featuredImage: "/images/blog/microsoft-fabric-capacity-planning.webp",
    imageAlt: "Microsoft Fabric Capacity Planning and F-SKU sizing architecture diagram",
    content: `## Capacity planning starts with work, not a SKU

Choosing a Microsoft Fabric F SKU from a single user count, data volume, or rule of thumb is a weak starting point. A capacity is shared by the Fabric workloads assigned to it, and those workloads have different patterns: report queries arrive interactively, a Data Factory pipeline may run on a schedule, and a Spark notebook may consume resources for a longer batch operation. The useful planning question is therefore: **what work must run, when does it overlap, and what evidence shows that it meets the business requirement?**

An estimate can help you form a pilot. It is not a Microsoft quote, a tenant measurement, or a performance guarantee. The strongest starting point for an existing environment is representative telemetry from the Capacity Metrics app. For a new environment, make the assumptions explicit and plan a pilot that can replace those assumptions with measurements.

## Step 1: Define the service requirement

Before collecting workload details, write down what success means. Examples include a report page that responds within an agreed time, a refresh that completes before a morning handoff, or a pipeline that processes its daily source window without manual replay. Include availability hours, data freshness, recovery expectations, and the effect of failure. A candidate capacity that is inexpensive but regularly misses the reporting deadline is not a successful fit.

Keep licensing, permissions, storage, network transfer, and capacity compute as separate planning questions. A capacity tier does not by itself grant users access to a workspace or remove the need to verify their Power BI licenses. Likewise, an estimate of capacity compute does not include every charge associated with a complete analytics solution.

## Step 2: Build a workload inventory

Create a simple table with one row for each important operation. Record the item or report, workload type, owner, frequency, typical duration, peak duration, source and output size, concurrency, retry behavior, and the business deadline. Add the days and hours when each workload runs. A schedule view often reveals overlap that a monthly average hides.

For Power BI, record active report actions and semantic-model refreshes, not only the number of licensed users. One reader can generate several visual queries, while many licensed users may not be active at the same moment. Note the report and model versions, cache assumptions, and any high-cost visual or DAX query.

For Spark, distinguish session startup from job execution. Include input volume, job duration, executor or pool settings, shuffle-heavy stages, retries, and the number of jobs that can overlap. For Data Factory, separate orchestration activity runs from Copy activity data movement, then note retries and downstream Fabric items triggered by the pipeline.

## Step 3: Measure a representative period

In an existing capacity, choose a time window that includes normal operation and a meaningful peak: for example, the morning reporting load that overlaps with scheduled refreshes. Review the Capacity Metrics app at its 30-second evaluation grain, then inspect the operations contributing to periods of pressure. Separate interactive activity, background activity, and unrelated source or network delays. Keep the raw evidence, time zone, and report date with the analysis so another engineer can reproduce the review.

Do not treat an average utilization percentage as a complete sizing result. A daily average can conceal a short period when users experience delays. Conversely, one utilization spike does not prove that a capacity was throttled or that it needs to be permanently enlarged. Inspect the relevant throttling charts, system events, and operation details before deciding what caused the symptom.

For a new workload, prepare a bounded pilot. Use representative data and the intended schedule, and record output correctness as well as runtime. A synthetic sample is useful for development but may not represent production cardinality, file sizes, concurrency, or security rules.

## Step 4: Create a candidate and a stress case

Use the workload inventory to make a baseline scenario and a stress scenario. The baseline represents expected concurrent work. The stress scenario should describe a plausible event, such as a month-end refresh overlapping with report usage or an increase in source volume. Label every assumed value. If the result changes materially when one uncertain input changes, treat that uncertainty as an investigation item rather than hiding it inside a larger safety factor.

Fabric Master can organize this exercise by estimating the workload inputs and comparing candidate capacity tiers. Its result is a planning estimate. The Microsoft Fabric SKU Estimator is also marked as a preview in current Microsoft guidance; use it as another planning input, not as proof that a selected SKU will satisfy a production service level.

For a deeper walkthrough of F-SKU selection, peak demand, headroom, and telemetry validation, see Datta Sable’s [Microsoft Fabric capacity sizing guide](https://dattasable.com/blog/microsoft-fabric-capacity-sizing-guide-2026). Use the guide to shape a first-pass scenario, then validate the assumptions against your own workload evidence.

## Step 5: Pilot, compare, and keep a decision record

Run the same acceptance cases against the candidate capacity. Keep the report version, source snapshot, schedule, and user actions constant when comparing changes. Record response time, completion time, consumed capacity, failed operations, output reconciliation, and user-facing errors. If you change the model, code, schedule, and SKU at once, you will not know which change produced the outcome.

When a pilot fails, identify the actual constraint before resizing. It may be a slow semantic model, a skewed Spark stage, a repeated pipeline retry, or a source endpoint rather than the capacity tier. A SKU increase may provide more headroom, but it will not correct duplicate output, broken access, or an inefficient query by itself.

The decision record should state the chosen tier, workload evidence, assumptions, cost basis, licensing and access checks, remaining uncertainty, and the date when the scenario must be reviewed. Revisit it after a material change to usage, service configuration, or Microsoft pricing guidance.

## Capacity planning checklist

- Define the user-facing result and its deadline before comparing SKUs.
- Inventory interactive and background work, including overlap and retries.
- Use representative telemetry where available; label modeled inputs where it is not.
- Check throttling evidence and operation details rather than relying on one average.
- Compare a normal scenario and a realistic stress case.
- Verify regional prices, licensing, storage, and other charges separately.
- Pilot the candidate and preserve correctness checks and a rollback path.

## Official Microsoft references

- [Plan your capacity size](https://learn.microsoft.com/en-us/fabric/enterprise/plan-capacity)
- [Install and use the Microsoft Fabric Capacity Metrics app](https://learn.microsoft.com/en-us/fabric/enterprise/metrics-app)
- [Understand Fabric capacity throttling and smoothing](https://learn.microsoft.com/en-us/fabric/enterprise/throttling)
`,
  },
  {
    slug: "fabric-throttling-smoothing-carryforward-metrics",
    title: "Fabric Throttling Explained: Smoothing, Carryforward, and Diagnosis",
    metaTitle: "Fabric Throttling: Smoothing & Diagnosis | Fabric Master",
    description:
      "Understand Microsoft Fabric throttling, smoothing windows, carryforward CU usage, and how to diagnose capacity pressure with the Metrics app.",
    keywords: [
      "Microsoft Fabric throttling",
      "Fabric smoothing",
      "carryforward CU usage",
      "Fabric capacity overload",
      "Capacity Metrics throttling charts",
    ],
    category: "Capacity observability",
    publishedAt: "2026-11-28",
    updatedAt: "2026-11-28",
    featuredImage: "/images/blog/fabric-throttling-smoothing-metrics.webp",
    imageAlt: "Microsoft Fabric capacity throttling, smoothing windows, carryforward CUs, and health metrics",
    content: `## What throttling means in Microsoft Fabric

Fabric throttling is a capacity-level control that protects the service when the work assigned to a capacity uses more compute than that capacity can sustain over the applicable future window. It does not mean that every operation becomes slower as soon as a utilization chart passes 100%. Fabric uses bursting, smoothing, overage protection, and progressive throttling stages. Understanding those terms helps an engineer read the metrics correctly and avoid scaling in response to a misleading signal.

The policy can change, so use this article as a guide to the concepts and confirm the current thresholds in Microsoft's live documentation when investigating an incident. The Capacity Metrics app is the place to verify what happened on a specific capacity and time range.

## Bursting and smoothing are different from unlimited compute

Fabric can allow an operation to use more compute than the nominal provisioned rate for a period of time. Smoothing then distributes the accounted CU consumption over future evaluation timepoints. This allows some bursty work to complete quickly without immediately blocking other work, while still charging that work to the capacity's available compute over time.

Fabric evaluates capacity consumption in 30-second timepoints. Current guidance describes interactive smoothing as at least five minutes and, depending on the CU consumption, potentially longer; background operations are generally smoothed across 24 hours. This distinction matters when interpreting a batch that finishes quickly but contributes to capacity usage after the job has ended. Smoothing is not a free compute pool and does not guarantee that every burst can be absorbed without impact.

If you are still deciding how much headroom to leave for those bursts, the companion [Fabric F-SKU capacity sizing guide](https://dattasable.com/blog/microsoft-fabric-capacity-sizing-guide-2026) walks through workload inventory, concurrency, and validation with production metrics.

## The progressive throttling stages

Microsoft's documented policy currently describes an initial 10-minute overage protection window. When the capacity's future usage exceeds that window, new interactive operations can receive 20-second delays. At the next stage, when future usage exceeds 60 minutes, new interactive operations can be rejected while background work can continue. When future usage exceeds 24 hours, Fabric can reject both interactive and background requests. The type of operation and the workloads involved affect the observed experience, and service-specific exceptions exist.

These windows describe thresholds in future capacity usage, not simple wall-clock countdowns from the first point above 100%. New operations may add more future CU usage while the capacity is recovering. A chart can therefore show multiple overload or throttling periods even when users describe one long incident.

## Carryforward and burndown

After smoothing, usage that exceeds the capacity's available compute can become carryforward CU usage. In later timepoints, idle capacity can pay down that carryforward; Microsoft calls this burndown. This explains why a capacity can continue to show pressure after a burst has ended, or why throttling can occur even after a utilization line drops below 100%.

For a simple illustration, an F2 provides 2 CUs. Over one 30-second timepoint, that is 60 CU seconds. Microsoft documents a 1 CU-hour background operation smoothed across 24 hours as contributing roughly 2.1% of the F2's available CU budget. This is an explanatory example, not a universal conversion for every workload: actual operation classification, smoothing, and service policy matter.

## A practical throttling investigation

1. **Capture the symptom.** Record the error text, operation ID if available, workspace, item, user action, and time zone. Separate an explicit capacity error from a slow query or source timeout.
2. **Open the matching period.** In the Capacity Metrics app, inspect the Compute page and throttling visuals for the relevant time range. Do not rely on a daily summary if the incident occurred in a short peak.
3. **Identify the contributors.** Review CU consumption by item and operation, interactive versus background activity, retries, and system events. Check whether the pressure was created by a report, a refresh, Spark, a pipeline, or several workloads overlapping.
4. **Check carryforward.** Review the overage or carryforward view to see whether the capacity was still paying down earlier usage when the later symptom appeared.
5. **Test the smallest useful change.** Optimize the expensive operation, control retry behavior, or adjust the schedule. If resizing is appropriate, compare the same workload and acceptance criteria against the candidate tier.
6. **Confirm recovery.** Repeat the affected action and retain the before-and-after metrics. Verify that correctness, refresh completion, and user response have recovered.

## Common misreadings to avoid

- **“Utilization is over 100%, so users were throttled.”** Overages and throttling are related, but a usage chart alone is not the throttling event. Inspect the delay and rejection metrics.
- **“The job ended, so its capacity impact ended.”** Smoothed usage can continue to count in future timepoints.
- **“Every slow report needs a bigger SKU.”** Model design, DAX, source latency, caching, permissions, and network behavior can also cause slow interactions.
- **“Move every batch to the night.”** Scheduling may change overlap, but smoothing and workload accounting still matter. Validate the new schedule with metrics.

## Turn an incident into a repeatable capacity review

After service is restored, write a short timeline using one time zone. Include when users first reported a symptom, the affected item and operation, when the capacity returned to normal, and any configuration or schedule change. Compare that timeline with the Capacity Metrics app rather than relying on recollection. This helps distinguish a short interactive spike from an overnight background job whose smoothed usage remained in the future window.

For each suspected contributor, record the evidence and the next experiment. A useful incident table has columns for operation, workload class, CU seconds, start and completion time, retries, affected users, and the proposed change. If a refresh is involved, capture its model version and source duration. If a report query is involved, capture the visual, query behavior, and whether the same interaction is slow after a warm cache. Keep sensitive query results out of public incident records.

Change one meaningful variable per comparison when practical. For example, compare a refresh moved outside the reporting peak while preserving its model and data; then test an optimized model with the schedule held constant. A before-and-after result is more persuasive when the workload, data, and acceptance criteria are stable. Define a recovery trigger too: specify what user symptom, metric, or completion deadline means the mitigation should be rolled back or escalated.

## Official Microsoft references

- [Understand the Fabric capacity throttling policy](https://learn.microsoft.com/en-us/fabric/enterprise/throttling)
- [Metrics app calculations](https://learn.microsoft.com/en-us/fabric/enterprise/metrics-app-calculations)
- [Capacity Metrics app Compute page](https://learn.microsoft.com/en-us/fabric/enterprise/metrics-app-compute-page)
`,
  },
  {
    slug: "fabric-lakehouse-vs-warehouse-decision-guide",
    title: "Fabric Lakehouse vs. Warehouse: A Practical Decision Guide",
    metaTitle: "Fabric Lakehouse vs Warehouse: Decision Guide | Fabric Master",
    description:
      "Compare Microsoft Fabric Lakehouse and Warehouse by development style, data shape, transactions, governance, and the workloads your team must support.",
    keywords: [
      "Microsoft Fabric Lakehouse vs Warehouse",
      "Fabric Warehouse or Lakehouse",
      "OneLake Delta Lake",
      "Fabric data architecture",
      "Lakehouse SQL analytics endpoint",
    ],
    category: "Architecture",
    publishedAt: "2026-11-28",
    updatedAt: "2026-11-28",
    featuredImage: "/images/blog/fabric-lakehouse-vs-warehouse.webp",
    imageAlt: "Microsoft Fabric Lakehouse vs Data Warehouse architectural comparison on OneLake",
    content: `## Lakehouse and Warehouse are complementary choices

Microsoft Fabric provides both Lakehouse and Warehouse experiences on OneLake and the open Delta format. That shared foundation does not make the two items interchangeable. They support different development patterns, data shapes, and transaction requirements. A useful architecture decision begins with what engineers and analysts need to do with the data, then checks the service capabilities that satisfy those needs.

For the shared storage layer behind both experiences, see the [OneLake architecture guide](https://dattasable.com/blog/microsoft-fabric-onelake-architecture-guide), which explains OneLake, Delta tables, shortcuts, and how Fabric workloads connect to the lake.

The question is rarely “Which item is best for every workload?” A team may use a Lakehouse for ingestion and Spark transformations, then publish curated data to a Warehouse for governed T-SQL analytics. Some projects need only one of these experiences; others benefit from both. Avoid creating both by default if the additional copy, ownership, and monitoring do not solve a real requirement.

## Choose a Lakehouse when the work is data-engineering led

A Lakehouse is a strong candidate when the work starts with files, varied data types, or Spark-based processing. Engineers can use notebooks and Spark to ingest, transform, and organize structured and unstructured data. Delta tables provide table structure over lake storage, and OneLake shortcuts can provide access to supported external data without first copying it into the lakehouse.

The Lakehouse also exposes a SQL analytics endpoint for read-only T-SQL querying over its Delta tables. That endpoint is useful for exploration and serving analytics, but it should not be mistaken for a full Warehouse authoring surface. Its write and DDL capabilities differ from the Warehouse experience. Check the current feature matrix if a solution depends on a particular SQL operation, transaction, or tool integration.

## Choose a Warehouse when the work is T-SQL and relational

A Warehouse is a strong candidate for structured, relational analytics developed primarily with T-SQL. The experience supports full multi-table ACID transactions, and the SQL workflow includes familiar warehouse constructs such as views, stored procedures, and data modification operations. It is a natural fit when data teams need to build, maintain, and query relational tables through a SQL-first workflow.

For implementation details on the SQL engine, query patterns, and performance considerations, continue with Datta Sable’s [Microsoft Fabric Warehouse architecture guide](https://dattasable.com/blog/microsoft-fabric-warehouse-explained-2026).

Warehouse storage in OneLake also uses open Delta format. This enables interoperability with other Fabric experiences, but interoperability does not erase differences in permissions, write behavior, transaction support, or downstream query paths. Treat those differences as part of the architecture contract.

## Use requirements to decide

| Requirement | Starting candidate | What to validate |
| --- | --- | --- |
| Spark notebooks are the main development surface | Lakehouse | Runtime, libraries, security, and data access |
| Data includes files or varied unstructured content | Lakehouse | File layout, shortcuts, table discovery, and governance |
| Primary authoring language is T-SQL | Warehouse | Required T-SQL features, transactions, and tooling |
| Multi-table transactions are required | Warehouse | Transaction boundaries and failure behavior |
| Analysts need SQL access to curated Delta tables | Either, depending on write needs | Warehouse is read/write; Lakehouse SQL endpoint is read-oriented |
| Ingestion and reporting have distinct operational owners | Potentially both | Ownership, data duplication, refresh lag, and reconciliation |

This table gives a starting point, not a substitute for validating feature limits. Preview status, region, workspace settings, and service updates can affect implementation details.

## A practical bronze-to-reporting pattern

Imagine a team receiving nested JSON exports and relational reference tables. The team can land the source files in a Lakehouse, use Spark to normalize them into Delta tables, and retain raw data for traceability. If downstream analysts need a governed relational model with T-SQL procedures and multi-table transactions, the team can publish selected, quality-checked data into a Warehouse. Power BI can then connect to an appropriate semantic model and serve the intended users.

This flow is one implementation of the bronze, silver, and gold pattern. Datta Sable’s [Microsoft Fabric Medallion Architecture guide](https://dattasable.com/blog/microsoft-fabric-medallion-architecture-guide) walks through the purpose of each layer and how Fabric tools fit into that data path.

That pattern introduces a boundary and a copy of curated data. The team must define which item is authoritative, how often the Warehouse is refreshed, how late corrections are handled, and how row counts and business totals are reconciled. If the Lakehouse already meets the SQL and reporting requirements, the additional Warehouse may create maintenance work without a corresponding benefit.

## Evaluate the full operating model

Before choosing, test the following on a representative slice:

- **Data shape:** Can the item support all source formats and transformations without awkward conversion steps?
- **Development:** Do the engineers need Spark, T-SQL, or both? Are the required libraries and tools supported?
- **Transactions:** Which writes must succeed or roll back together? Do they cross table boundaries?
- **Consumption:** Will analysts query through a SQL endpoint, a Warehouse, or a Power BI semantic model?
- **Security:** Which identity can read files, tables, SQL objects, and reports? Test item and data permissions separately.
- **Operations:** Who owns refreshes, compaction, failures, schema changes, and data reconciliation?
- **Cost and performance:** Measure the expected workload and verify the capacity and storage assumptions using current regional pricing and telemetry.

## A decision record that scales

Document the selected item, the requirements it satisfies, the relevant feature constraints, and the alternatives rejected. Add a small diagram showing the data path and its ownership boundaries. Include an acceptance test for data correctness, security, and query behavior. This makes the choice understandable when a new team inherits it or the workload changes.

For example, suppose a source delivers compressed JSON files each hour, engineers need to repair malformed records with Spark, and analysts need governed relational views plus a multi-table correction transaction. A Lakehouse can handle landing and Spark refinement; a Warehouse may be justified for the relational serving contract. The split is valuable only if the team defines how curated rows move between them, how quickly corrections arrive in both places, and which layer owns data quality decisions. If analysts only need read-only SQL over Delta tables and no Warehouse-only feature, first test whether the Lakehouse endpoint is sufficient.

Measure more than the time for a single happy-path query. Include ingestion lag, concurrent readers, schema evolution, small-file growth, retry and recovery behavior, security checks, and maintenance skills available to the team. Establish representative data volumes and repeatable acceptance queries. A design that is fast on a tiny sample but degrades as file counts grow or permissions are applied is not validated.

Write down assumptions that would cause the choice to be revisited. Examples include adopting a new T-SQL feature, adding a source format, raising data freshness requirements, or changing ownership. A clear revisit condition keeps architecture decisions useful when the workload evolves.

## Official Microsoft references

- [Microsoft Fabric decision guide: Warehouse or Lakehouse](https://learn.microsoft.com/en-us/fabric/fundamentals/decision-guide-lakehouse-warehouse)
- [Store data in Microsoft Fabric](https://learn.microsoft.com/en-us/fabric/fundamentals/store-data)
- [Microsoft Fabric security overview](https://learn.microsoft.com/en-us/fabric/security/security-overview)
`,
  },
  {
    slug: "direct-lake-fabric-query-modes-fallback-capacity",
    title: "Direct Lake in Fabric: Query Modes, Fallback, and Capacity",
    metaTitle: "Direct Lake in Fabric: Modes & Capacity | Fabric Master",
    description:
      "Learn how Direct Lake loads Delta columns from OneLake, how OneLake and SQL endpoint modes differ, and how fallback and capacity affect reports.",
    keywords: [
      "Microsoft Fabric Direct Lake",
      "Direct Lake on OneLake vs SQL",
      "DirectQuery fallback Fabric",
      "Direct Lake capacity memory",
      "Direct Lake semantic model performance",
    ],
    category: "Power BI and semantic models",
    publishedAt: "2026-11-28",
    updatedAt: "2026-11-28",
    featuredImage: "/images/blog/direct-lake-fabric-query-modes.webp",
    imageAlt: "Microsoft Fabric Direct Lake query architecture with VertiPaq in-memory engine and DirectQuery fallback",
    content: `## Direct Lake is a storage mode, not a promise of unlimited in-memory data

Direct Lake lets a Power BI semantic model query Delta tables stored in OneLake without importing the entire model in the same way as a traditional Import model. When a query needs a column that is not already available in memory, the model can load that column from the underlying Parquet data. This on-demand process is often called transcoding. The model can therefore begin with a subset of columns in memory and load more as report queries require them.

The experience is designed for analytics over Fabric data, but capacity, table layout, security, and storage-mode behavior still matter. A report developer should understand which Direct Lake variant the model uses and how the query behaves when its conditions are not met.

## Direct Lake on OneLake and Direct Lake on SQL

Fabric offers two Direct Lake variants with different query paths:

- **Direct Lake on OneLake** reads Delta data through OneLake and is not coupled to the SQL analytics endpoint. Microsoft documents that this mode does not support DirectQuery fallback. It uses the OneLake security integration and, for new semantic models, Microsoft currently recommends the Direct Lake on OneLake option.
- **Direct Lake on SQL** uses a Lakehouse or Warehouse SQL analytics endpoint for discovery and permission checks. Depending on model behavior and conditions such as SQL-based security, a query can fall back to DirectQuery through that endpoint.

The names are similar, but their fallback behavior is not. Record the selected mode when documenting an architecture and test the security rules in that mode. Do not assume that a report using Direct Lake can always switch to DirectQuery if it encounters an unsupported condition.

## What fallback means for a report

With Direct Lake on SQL, a query can use DirectQuery fallback when it cannot run directly against the Delta data in Direct Lake mode. The query then goes through the SQL analytics endpoint. That can return current data in cases where the model would otherwise use a framed point in time, but it can also change the performance characteristics of the report. A page that unexpectedly uses fallback may therefore feel slower than one whose tables remain in Direct Lake mode.

For a focused troubleshooting workflow covering Direct Lake fallback, memory, and model design, see the [advanced Direct Lake performance tuning guide](https://dattasable.com/blog/power-bi-direct-lake-performance-tuning-fabric).

Fallback is not a generic “fix” for every modeling issue. Security requirements, SQL views, table guardrails, framing state, or transient conditions can influence what happens. Some causes require changing the model or data design; others may require refreshing or optimizing the Delta tables. Check Microsoft's current Direct Lake behavior guidance before changing security or model properties.

## Capacity and table design still matter

Direct Lake does not eliminate semantic-model memory limits or the cost of poor Delta layout. Capacity SKU limits, model guardrails, query concurrency, and memory pressure affect the workload. Large numbers of tiny files, excessive column width, unnecessary high-cardinality columns, or inefficient report queries can increase the amount of work required even when the storage mode is Direct Lake.

Treat a higher SKU as one possible response to a measured constraint, not the first optimization. Start by reviewing which columns the report needs, how the Delta tables are organized, whether files and row groups are healthy, and whether the query is falling back. Validate the same report interactions and dataset snapshot before and after each change.

## A repeatable Direct Lake diagnostic

1. **Confirm the mode.** Check whether the semantic model uses Direct Lake on OneLake or Direct Lake on SQL. Include the mode in the design record.
2. **Reproduce the query.** Capture the report page, filters, user action, model version, and time of the issue. Note whether the model was recently framed or refreshed.
3. **Inspect table behavior.** Use supported model diagnostics such as the documented Direct Lake fallback information to identify which tables fell back and why.
4. **Check the data layout.** Review Delta table size, file count, schema drift, and optimization state. Confirm that the table exists and remains within applicable guardrails.
5. **Check security path.** Verify semantic-model security, OneLake access, and SQL endpoint security as distinct controls. Test with a reader identity, not only an administrator.
6. **Measure capacity.** Review capacity metrics during the same query window. Separate capacity contention from fallback, model design, or source data issues.
7. **Retest and document.** Repeat the same report actions and record query behavior, correctness, and latency after the change.

## Choose Direct Lake for a verified path

Direct Lake can reduce the need to maintain a separate imported copy for Fabric Delta data, but the design still needs a clear refresh or framing policy, model security, table layout, and capacity validation. A good implementation makes the expected query path explicit, measures its behavior under representative concurrency, and documents what happens when a table cannot use the preferred path.

Make the diagnostic reproducible. Record the model's storage mode, workspace capacity, table and column names, report page, user identity, applied roles, framing time, and whether the test began with a warm cache. Repeat the same interaction and compare query path, elapsed time, and errors. A one-off change can come from caching, background activity, or a different source snapshot rather than a durable mode change.

If only some users see a slower result, compare their security path and identity context. SQL-based security can affect Direct Lake on SQL behavior, while OneLake security uses its own integration. Do not remove a security rule simply to make a benchmark pass; test the intended production permissions and record whether the query path remains acceptable under those controls.

When a model approaches a memory or table guardrail, establish which columns real report queries use. Review unused columns, high-cardinality fields, and visuals requesting unnecessary detail. Confirm that any optimization preserves filters, relationships, and totals, then rerun the same report actions and verify both response and data correctness. More capacity can provide headroom, but it does not make an unsuitable model shape a sound design.

## Official Microsoft references

- [Direct Lake overview](https://learn.microsoft.com/en-us/fabric/fundamentals/direct-lake-overview)
- [How Direct Lake works](https://learn.microsoft.com/en-us/fabric/fundamentals/direct-lake-how-it-works)
- [Understand the Direct Lake storage mode](https://learn.microsoft.com/en-us/power-bi/enterprise/directlake-overview)
`,
  },
  {
    slug: "fabric-data-factory-pipeline-cost-estimation",
    title: "Fabric Pipeline Costs: Estimate Activity and Copy Usage",
    metaTitle: "Fabric Pipeline Cost: Estimate & Validate Usage | Fabric Master",
    description:
      "Estimate Microsoft Fabric Data Factory pipeline consumption by separating orchestration, Copy activity, retries, and downstream work, then validate with metrics.",
    keywords: [
      "Microsoft Fabric pipeline cost",
      "Data Factory pipeline CU consumption",
      "Fabric Copy activity pricing",
      "pipeline orchestration activity runs",
      "Fabric Capacity Metrics pipeline usage",
    ],
    category: "FinOps and Data Factory",
    publishedAt: "2026-11-28",
    updatedAt: "2026-11-28",
    featuredImage: "/images/blog/fabric-data-factory-pipeline-costs.webp",
    imageAlt: "Microsoft Fabric Data Factory pipeline cost estimation and Capacity Units usage framework",
    content: `## Why a pipeline run is not one flat unit of cost

Microsoft Fabric Data Factory pipelines can invoke different services, and each service can have its own consumption meter. Microsoft's published pipeline pricing separates orchestration activity runs from Data Movement service consumption for Copy activity runs. A pipeline can also trigger another Fabric item, such as a notebook or dataflow, whose consumption must be considered separately.

This means “the pipeline ran ten times” is not enough to estimate capacity use. You need to know how many activities ran, which were Copy activities, how long the data movement took, what throughput resources were used, how many retries occurred, and which downstream items were triggered. Microsoft can update workload consumption rates, so a saved number should be treated as dated input rather than a permanent constant.

## Separate the meters in your inventory

For every pipeline, record the schedule, trigger type, activity graph, Copy source and destination, transformation steps, expected duration, retry policy, and downstream items. Count planned runs separately from actual activity attempts. A retry may repeat a transfer or an orchestration action, and a failed attempt may still have consumed resources before it stopped.

A useful inventory has separate columns for:

- orchestration activity-run count;
- Copy activity duration and any applicable throughput resources;
- retries and timeout behavior;
- downstream notebooks, dataflows, or other Fabric items;
- external connector, source, destination, network, and storage charges;
- run window and the business deadline.

This structure prevents the common mistake of applying one average cost to every pipeline execution. It also makes it easier to compare a design change without losing track of which meter changed.

## Build a transparent estimate

Start with Microsoft's current documented workload consumption rates and the regional price for the capacity being evaluated. Keep the rate date, region, currency, and any offer assumptions next to the result. Estimate orchestration and Copy separately, then add the consumption of downstream Fabric items. Convert capacity consumption to a currency estimate only after confirming the applicable rate and billing basis.

For planning, you can write the calculation conceptually as:

**Estimated capacity cost = (orchestration CU-hours + Copy CU-hours + downstream CU-hours) × applicable regional capacity price**

This is a planning equation, not a claim that every pipeline has the same rate or that every external charge is included. The Copy meter can depend on execution duration and throughput resources; orchestration is based on activity runs. Connector, storage, networking, source, and destination costs can sit outside the capacity calculation.

Use a small example to check your inventory: if a daily pipeline has 12 non-Copy activity runs and 2 Copy runs, the monthly estimate should count the activity runs and Copy executions using their separate current meters. If one Copy operation retries twice, include those attempts when modeling the expected month. Do not substitute invented CU numbers just to make the spreadsheet appear precise; run the pipeline and compare measured capacity usage.

## Validate with the Capacity Metrics app

Microsoft identifies the Capacity Metrics app as the most accurate way to estimate pipeline execution costs from actual usage. Run a representative pipeline with non-sensitive or approved test data, then compare the measured capacity consumption with the estimate for the same time window. Include the same activities, throughput configuration, schedule, retries, and downstream items that production will use.

When the measured result differs, investigate before changing the calculation. Check whether the run executed extra activities, whether a retry occurred, whether a triggered item added consumption, whether the source behaved differently, and whether the measurement window contains unrelated workloads. Keep the operation-level evidence and the calculation assumptions together.

## Compare optimization ideas without losing correctness

Reducing moved data can lower work, but only if the target remains complete. Compare full reloads with incremental processing when the source supports it. Test late-arriving records, updates, deletes, duplicate keys, and interrupted runs. Verify row counts and business totals after each run. If you batch small pipelines, compare the operational complexity and recovery time with the activity-run reduction.

Retries deserve particular attention. A retry policy can improve resilience, but a persistent source failure can cause repeated work and increase the monthly consumption. Use bounded retries, sensible backoff, clear failure alerts, and an idempotent write pattern where appropriate. Measure the actual failure path as well as the happy path.

For retry and recovery patterns beyond cost measurement, see the [self-healing ETL pipeline guide](https://dattasable.com/blog/self-healing-etl-pipelines), which covers bounded retries, error handling, and recovery design.

## Build a cost review that can be reproduced

Save the source rates, rate date, region, currency, run-count assumptions, retry counts, and measured run IDs. Separate capacity compute from external service charges. Revisit the estimate when Microsoft updates consumption rates, the pipeline graph changes, data volume grows, or the schedule becomes more frequent. Fabric Master can help compare workload assumptions, but actual capacity telemetry remains the validation step for a live workload.

For the broader F-SKU and regional pricing picture, Datta Sable’s [Microsoft Fabric pricing and cost optimization guide](https://dattasable.com/blog/microsoft-fabric-pricing-guide-2026) adds capacity pricing context; confirm current rates and billing terms before using any saved estimate.

Consider a pipeline that runs 30 times each day. If its orchestration graph has six billable activity runs per successful execution, the initial activity-run estimate is 30 × 6 × 30 = 5,400 activity runs for a 30-day month. That is only the orchestration portion: it does not include Copy activity movement, compute used by downstream notebooks or refreshes, or external source and network charges. Retries change the count, while batching may reduce orchestration runs and increase the duration or size of individual copies. Use current Microsoft pricing rules and meter definitions for each component; do not present this arithmetic as a quoted total.

For a live pipeline, select representative successful runs and an observed retry path if failures are material. Compare actual activity counts, copied data, and downstream work with the estimate. Keep the period and units explicit, since monthly totals may combine unrelated workloads. If capacity is shared, filter to the workspace and item where possible and note concurrent jobs that could explain a difference.

Estimate both expected savings and operational trade-offs. Incremental loads can reduce repeated work, but require reliable watermarks, late-arriving data handling, and delete logic. Batching can reduce trigger overhead but increase recovery time and replay size. The lowest modeled cost is not automatically best if failures take longer to detect or repair.

## Pipeline cost checklist

- Count orchestration activities separately from Copy activity runs.
- Include retries, downstream Fabric items, and realistic run frequency.
- Use current consumption rates and a dated regional price.
- Keep storage, network, connector, and external service charges separate.
- Reconcile output correctness before claiming a data-movement optimization.
- Validate representative runs in the Capacity Metrics app.

## Official Microsoft references

- [Pipelines pricing for Data Factory in Microsoft Fabric](https://learn.microsoft.com/en-us/fabric/data-factory/pricing-pipelines)
- [Metrics app calculations](https://learn.microsoft.com/en-us/fabric/enterprise/metrics-app-calculations)
- [Fabric pricing and regional estimates](https://azure.microsoft.com/en-us/pricing/details/microsoft-fabric/)
`,
  },
];

export const BLOG_POSTS: BlogPost[] = [...ORIGINAL_BLOG_POSTS, ...ADDITIONAL_BLOG_POSTS];

export function getBlogPostWordCount(post: BlogPost) {
  return post.content.trim().split(/\s+/).filter(Boolean).length;
}

export function getBlogPostReadMinutes(post: BlogPost) {
  return Math.max(1, Math.ceil(getBlogPostWordCount(post) / 220));
}
