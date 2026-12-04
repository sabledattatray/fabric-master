import React from "react";
import { ChevronDown, ExternalLink, Calculator } from "lucide-react";

interface FormulaCitationDrawerProps {
  title: string;
  formula: string;
  citationLabel: string;
  citationUrl: string;
  notes?: string;
}

export function FormulaCitationDrawer({
  title,
  formula,
  citationLabel,
  citationUrl,
  notes,
}: FormulaCitationDrawerProps) {
  return (
    <details className="group rounded-lg border border-[var(--color-border)] bg-[var(--color-surface-elevated)]/60 text-xs">
      <summary className="flex cursor-pointer list-none items-center justify-between gap-2 px-3 py-2 font-medium text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)]">
        <span className="inline-flex items-center gap-1.5">
          <Calculator size={13} className="text-[var(--color-accent-primary)]" aria-hidden="true" />
          Show Math &amp; Microsoft Doc Citation — {title}
        </span>
        <ChevronDown
          size={14}
          className="transition-transform group-open:rotate-180"
          aria-hidden="true"
        />
      </summary>
      <div className="space-y-2 border-t border-[var(--color-border)] px-3 py-2.5 text-[var(--color-text-secondary)]">
        <pre className="overflow-x-auto rounded bg-[var(--color-canvas)] px-2.5 py-2 font-mono text-[11px] text-[var(--color-text-primary)]">
          {formula}
        </pre>
        {notes && <p className="leading-relaxed">{notes}</p>}
        <a
          href={citationUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 font-medium text-[var(--color-accent-primary)] hover:underline"
        >
          {citationLabel}
          <ExternalLink size={12} aria-hidden="true" />
        </a>
      </div>
    </details>
  );
}
