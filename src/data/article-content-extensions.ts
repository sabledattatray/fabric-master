/** Topic-specific field notes and primary references for the indexed guides. */
export const ARTICLE_CONTENT_EXTENSIONS: Record<string, string> = {
  "optimizing-spark-workloads": `

## Check Spark startup and compute separately

Session startup time and the capacity cost of a completed job are different measurements. Fabric starter pools are a Microsoft-managed, best-effort way to reduce startup delay; a warm session is not guaranteed for every run. If predictable startup is a hard requirement, compare a custom live pool and include its active window in the operating plan. Starter-pool node limits also vary by capacity SKU, so do not infer available parallelism from a node-size label alone.

For a repeatable comparison, hold the input snapshot and notebook version constant. Record wall-clock duration, successful output checks, retries, and the capacity metrics for the same time window. Change one setting at a time, then repeat the run to expose variance. A faster run that produces incomplete or duplicate output is a failed optimization.

Before changing pool settings, check whether the bottleneck is startup, skew, excessive shuffling, small-file overhead, or a slow source. Each calls for a different response. Keep a small representative data sample for fast iteration, then confirm the final change against a realistic volume and concurrent workload.

### Primary references

- [Configure and manage starter pools](https://learn.microsoft.com/en-us/fabric/data-engineering/configure-starter-pools)
- [Evaluate and optimize your Fabric capacity](https://learn.microsoft.com/en-us/fabric/enterprise/optimize-capacity)
`,
  "power-bi-concurrency-limits": `

## Diagnose the report before resizing capacity

One report page can generate several visual queries, and query cost depends on the model, filters, relationships, and cache state. Capture the report and semantic-model versions, the user actions, response times, and the capacity time window. Compare the same actions with a representative number of simultaneous readers and with competing refreshes present. A licensed-user count by itself is not a concurrency test.

When report interactions are slow, inspect the capacity metrics and the semantic model together. Check whether the issue follows one visual or measure, whether it appears only during overlapping jobs, and whether a well-designed star schema or a simpler visual changes the result. This helps distinguish model work from capacity pressure. Set an acceptance target before testing, such as a response-time limit for a named set of report actions; do not turn a single successful run into a universal users-per-SKU claim.

### Primary references

- [Understand star schema and its importance for Power BI](https://learn.microsoft.com/en-us/power-bi/guidance/star-schema)
- [Monitor capacity and throttling in the Capacity Metrics app](https://learn.microsoft.com/en-us/fabric/enterprise/metrics-app-monitor-capacity-throttling)
- [Microsoft Fabric licensing](https://learn.microsoft.com/en-us/fabric/enterprise/licenses)
`,
  "fabric-throttling-mechanisms": `

## Read the throttling stages correctly

The current documented policy uses different forward-looking windows: 10 minutes for interactive delay, 60 minutes for interactive rejection, and 24 hours for background rejection. Interactive requests can be delayed by 20 seconds at the first stage. Background operations are generally smoothed over 24 hours; interactive smoothing is at least five minutes and can extend based on consumption. These are policy descriptions, and Microsoft can update them.

Utilization above 100% alone does not prove a user request was throttled. Inspect the throttling charts and system events in the Capacity Metrics app, then drill into the affected time window and operations. Carryforward overage can also cause throttling after the visible utilization has fallen. Conversely, a slow report may come from its model or query rather than capacity throttling.

When an event is confirmed, preserve its time range and operation details before intervening. Compare the contributing operations, retries, and carryforward trend; then test an optimization, schedule change, or capacity adjustment against the same workload. Record whether the change removed the throttling signal and restored the affected user action. Do not label every utilization spike an incident or scale solely from a percentage graph.

### Primary references

- [Understand the Fabric capacity throttling policy](https://learn.microsoft.com/en-us/fabric/enterprise/throttling)
- [Metrics app calculations](https://learn.microsoft.com/en-us/fabric/enterprise/metrics-app-calculations)
- [Monitor capacity and throttling in the Capacity Metrics app](https://learn.microsoft.com/en-us/fabric/enterprise/metrics-app-monitor-capacity-throttling)
`,
  "data-factory-pipeline-costs": `

## Separate the pipeline meters

Fabric Data Factory pipeline usage is not one flat per-run charge. Microsoft's published model separates orchestration activity runs from Copy activity data movement; invoking another Fabric item can add that item's consumption too. The published consumption rates can change, so treat a copied rate as a dated input and verify it before budgeting. External sources, connectors, storage, networking, and destination systems may also have separate charges.

For a useful estimate, count activity runs and Copy duration independently. Include retry attempts, triggered notebooks or dataflows, and the period in which the work occurs. Then run a representative pipeline and use the Capacity Metrics app to compare observed consumption with the plan. Microsoft's documentation identifies that app as the most accurate way to estimate pipeline execution costs from actual usage.

If you compare a full load with an incremental load, reconcile the output as well as the runtime. Include late-arriving changes, deletes, duplicate handling, and failure recovery in the acceptance checks. A smaller transfer is only a saving when the resulting dataset remains correct and complete.

### Primary references

- [Pipelines pricing for Data Factory in Microsoft Fabric](https://learn.microsoft.com/en-us/fabric/data-factory/pricing-pipelines)
- [Metrics app calculations](https://learn.microsoft.com/en-us/fabric/enterprise/metrics-app-calculations)
- [Fabric pricing and regional estimates](https://azure.microsoft.com/en-us/pricing/details/microsoft-fabric/)
`,
  "cost-efficiency-strategies": `

## Compare commitments with operating constraints

Pay-as-you-go and reservations answer a billing question; neither chooses the correct capacity size for a workload. A reservation applies only to matching capacity usage under its region and other purchase attributes, and does not cover storage or networking. Compare its term against the stable portion of observed demand, and include the possibility that a reservation can expire while the workload continues at pay-as-you-go rates.

Pausing an F SKU can reduce capacity charges while it is stopped, but assigned content becomes unavailable. A pause also settles remaining cumulative overages and smoothed operations. Before automating a schedule, identify dependent refreshes, readers, and recovery owners, and test pause/resume behavior in a non-production window.

Use a dated regional price and the real active-hour schedule for a comparison. Keep capacity compute, storage, network, user licensing, and external services on separate lines. After a change, verify the first bill and workload outcomes against the baseline; projected savings are not realized savings until measured.

### Primary references

- [Save costs with Microsoft Fabric capacity reservations](https://learn.microsoft.com/en-us/azure/cost-management-billing/reservations/fabric-capacity)
- [Pause and resume your Fabric capacity](https://learn.microsoft.com/en-us/fabric/enterprise/pause-resume)
- [Fabric pricing and regional estimates](https://azure.microsoft.com/en-us/pricing/details/microsoft-fabric/)
`,
  "migrating-to-fabric": `

## Treat migration as several validation tracks

Migration planning should inventory more than notebooks and tables. List linked services, identities, network access, libraries, schedules, semantic models, permissions, and downstream consumers. For each dependency, decide whether it moves, changes, is replaced, or remains outside Fabric. Validate security and data access with the identities that will use the target, not only with an administrator account.

Choose a small but representative slice and run source and target in parallel for an agreed period. Compare row counts, business keys, null handling, date boundaries, aggregates, and incremental corrections. Test the failure path too: stop a run, restart it, and confirm that retries do not silently duplicate or omit records. Keep the source available until owners accept the target and the rollback window closes.

Synapse-to-Fabric migration is not a one-click equivalence exercise. Spark pools, configurations, libraries, notebooks, metadata, and data-access patterns may require different migration steps or code changes. Use the official workload-specific sequence, then document what was validated and what remains unsupported before cutover.

### Primary references

- [Microsoft Fabric migration overview](https://learn.microsoft.com/en-us/fabric/fundamentals/migration)
- [Overview of migrating Azure Synapse Spark to Fabric](https://learn.microsoft.com/en-us/fabric/data-engineering/migrate-synapse-overview)
- [Plan your Synapse Spark migration to Fabric](https://learn.microsoft.com/en-us/fabric/data-engineering/synapse-migration-strategy-planning)
`,
  "security-and-governance": `

## Test permissions at the right boundary

Workspace roles apply across items in a workspace; item permissions can grant narrower access to a specific item. A report being visible does not automatically grant every form of access to its underlying data. For example, Direct Lake users may need appropriate OneLake permissions to query the underlying Delta tables directly. Test the actual read, edit, share, and administer actions with representative identities.

For each workflow, write down the needed action and the smallest permission scope that enables it. Review workspace role membership, item sharing, semantic-model security, and OneLake access as distinct controls. Re-run these checks when an item changes storage mode or when a report is shared outside its original workspace.

Network controls also depend on the workload and feature. Do not promise that all traffic stays private based only on enabling a managed endpoint. Document the source, destination, supported private connectivity option, identity, and any remaining public path; then validate connectivity in the target environment.

### Primary references

- [Permission model in Microsoft Fabric](https://learn.microsoft.com/en-us/fabric/security/permission-model)
- [Security in Microsoft Fabric](https://learn.microsoft.com/en-us/fabric/security/security-overview)
`,
};
