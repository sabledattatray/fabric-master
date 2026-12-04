/**
 * Deterministic Semantic Model (.bim / .tmdl) Metadata Analyzer
 * Parses structural metadata only; never fabricates column cardinality or row counts.
 */

export interface SemanticModelAnalysis {
  format: "bim" | "tmdl";
  modelName: string;
  tableCount: number;
  columnCount: number;
  calculatedColumnCount: number;
  measureCount: number;
  relationshipCount: number;
  directLakePartitionCount: number;
  importPartitionCount: number;
  directQueryPartitionCount: number;
  warnings: string[];
  recommendations: string[];
}

export function analyzeSemanticModelMetadata(rawText: string): SemanticModelAnalysis {
  const trimmed = rawText.trim();
  if (!trimmed) {
    throw new Error("Empty model metadata input. Provide a .bim JSON or .tmdl definition.");
  }

  // 1. Try TMSL .bim JSON
  if (trimmed.startsWith("{")) {
    let parsed: any;
    try {
      parsed = JSON.parse(trimmed);
    } catch {
      throw new Error("Invalid .bim JSON syntax.");
    }
    const model = parsed?.model || parsed;
    const tables: any[] = Array.isArray(model?.tables) ? model.tables : [];
    if (tables.length === 0) {
      throw new Error("No tables array found in .bim model definition.");
    }

    let columnCount = 0;
    let calculatedColumnCount = 0;
    let measureCount = 0;
    let directLakePartitionCount = 0;
    let importPartitionCount = 0;
    let directQueryPartitionCount = 0;

    for (const table of tables) {
      const cols: any[] = Array.isArray(table?.columns) ? table.columns : [];
      columnCount += cols.length;
      calculatedColumnCount += cols.filter((c) => c?.type === "calculated" || Boolean(c?.expression)).length;

      const measures: any[] = Array.isArray(table?.measures) ? table.measures : [];
      measureCount += measures.length;

      const partitions: any[] = Array.isArray(table?.partitions) ? table.partitions : [];
      for (const p of partitions) {
        const mode = String(p?.mode || model?.defaultMode || "import").toLowerCase();
        if (mode === "directlake") directLakePartitionCount++;
        else if (mode === "directquery") directQueryPartitionCount++;
        else importPartitionCount++;
      }
    }

    const relationshipCount = Array.isArray(model?.relationships) ? model.relationships.length : 0;
    return buildSemanticSummary({
      format: "bim",
      modelName: String(parsed?.name || model?.name || "TMSL Model"),
      tableCount: tables.length,
      columnCount,
      calculatedColumnCount,
      measureCount,
      relationshipCount,
      directLakePartitionCount,
      importPartitionCount,
      directQueryPartitionCount,
    });
  }

  // 2. Parse TMDL text
  const tableMatches = trimmed.match(/^\s*table\s+/gm) || [];
  if (tableMatches.length === 0) {
    throw new Error("Unrecognized TMDL input: no 'table' declarations found.");
  }

  const columnCount = (trimmed.match(/^\s*column\s+/gm) || []).length;
  const calculatedColumnCount = (trimmed.match(/^\s*column\s+[^=\n]+=/gm) || []).length;
  const measureCount = (trimmed.match(/^\s*measure\s+/gm) || []).length;
  const relationshipCount = (trimmed.match(/^\s*relationship\s+/gm) || []).length;
  const directLakePartitionCount = (trimmed.match(/mode:\s*directLake/gi) || []).length;
  const importPartitionCount = (trimmed.match(/mode:\s*import/gi) || []).length;
  const directQueryPartitionCount = (trimmed.match(/mode:\s*directQuery/gi) || []).length;

  return buildSemanticSummary({
    format: "tmdl",
    modelName: "TMDL Semantic Model",
    tableCount: tableMatches.length,
    columnCount,
    calculatedColumnCount,
    measureCount,
    relationshipCount,
    directLakePartitionCount,
    importPartitionCount,
    directQueryPartitionCount,
  });
}

function buildSemanticSummary(
  base: Omit<SemanticModelAnalysis, "warnings" | "recommendations">,
): SemanticModelAnalysis {
  const warnings: string[] = [];
  const recommendations: string[] = [];

  if (base.directLakePartitionCount > 0 && base.calculatedColumnCount > 0) {
    warnings.push(
      `Detected ${base.calculatedColumnCount} calculated column(s) alongside Direct Lake partitions, which can trigger fallback to DirectQuery.`,
    );
    recommendations.push(
      "Materialize calculated columns upstream in Delta Lakehouse tables (Silver/Gold) to preserve Direct Lake framing.",
    );
  }
  if (base.tableCount > 1 && base.relationshipCount === 0) {
    warnings.push("Multiple tables detected without explicit relationships.");
    recommendations.push("Define star-schema 1-to-many relationships to avoid ambiguous DAX filter propagation.");
  }
  if (base.measureCount === 0) {
    recommendations.push("Add explicit DAX measures instead of relying on implicit Power BI column aggregations.");
  }
  recommendations.push(
    "Column cardinality and dictionary sizes are not present in static .bim/.tmdl metadata; inspect VertiPaq Analyzer in Tabular Editor for memory sizing.",
  );

  return { ...base, warnings, recommendations };
}
