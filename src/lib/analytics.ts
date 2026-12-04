/**
 * Privacy-Conscious Local-First Product Telemetry
 *
 * Records anonymized categorical product events locally in browser storage
 * without collecting confidential user inputs, uploaded file contents, or PII.
 */

export type ProductEventName =
  | "tool_visit"
  | "calculation_completed"
  | "scenario_created"
  | "architecture_created"
  | "governance_completed"
  | "report_exported"
  | "certification_visit"
  | "github_outbound_click"
  | "consulting_inquiry_click";

export interface ProductEventRecord {
  event: ProductEventName;
  category?: string;
  timestamp: string;
}

const STORAGE_KEY = "fabric_master_product_events_v1";
const MAX_LOCAL_EVENTS = 200;

const ALLOWED_METADATA_KEYS = new Set(["category", "format", "platform", "exam"]);

export function sanitizeAnalyticsMetadata(
  meta?: Record<string, string | number | boolean | undefined>,
): Record<string, string> | undefined {
  if (!meta) return undefined;
  const clean: Record<string, string> = {};
  for (const [key, val] of Object.entries(meta)) {
    if (ALLOWED_METADATA_KEYS.has(key) && val !== undefined) {
      clean[key] = String(val).slice(0, 64);
    }
  }
  return Object.keys(clean).length > 0 ? clean : undefined;
}

export function trackProductEvent(
  event: ProductEventName,
  meta?: Record<string, string | number | boolean | undefined>,
): ProductEventRecord {
  const safeMeta = sanitizeAnalyticsMetadata(meta);
  const record: ProductEventRecord = {
    event,
    category: safeMeta?.category || safeMeta?.format || safeMeta?.platform || safeMeta?.exam,
    timestamp: new Date().toISOString(),
  };

  if (typeof window !== "undefined") {
    try {
      const existingRaw = window.localStorage.getItem(STORAGE_KEY);
      const existing: ProductEventRecord[] = existingRaw ? JSON.parse(existingRaw) : [];
      const next = Array.isArray(existing) ? [...existing, record].slice(-MAX_LOCAL_EVENTS) : [record];
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      // Ignore storage quota or private browsing errors
    }

    const w = window as unknown as {
      gtag?: (cmd: string, name: string, params?: Record<string, string>) => void;
      plausible?: (name: string, options?: { props?: Record<string, string> }) => void;
    };
    if (typeof w.gtag === "function") {
      w.gtag("event", event, safeMeta);
    }
    if (typeof w.plausible === "function") {
      w.plausible(event, safeMeta ? { props: safeMeta } : undefined);
    }
  }

  return record;
}

export function getLocalProductEventCounts(): Record<ProductEventName, number> {
  const counts: Record<ProductEventName, number> = {
    tool_visit: 0,
    calculation_completed: 0,
    scenario_created: 0,
    architecture_created: 0,
    governance_completed: 0,
    report_exported: 0,
    certification_visit: 0,
    github_outbound_click: 0,
    consulting_inquiry_click: 0,
  };

  if (typeof window === "undefined") return counts;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return counts;
    const list = JSON.parse(raw);
    if (!Array.isArray(list)) return counts;
    for (const item of list) {
      if (item && typeof item.event === "string" && item.event in counts) {
        counts[item.event as ProductEventName] += 1;
      }
    }
  } catch {
    // Ignore storage read errors
  }
  return counts;
}
