import React, { useMemo, useState } from "react";
import { ShieldCheck, Download, ExternalLink, AlertTriangle } from "lucide-react";
import { SEO } from "../components/SEO";
import { Footer } from "../components/Footer";
import {
  GOVERNANCE_CONTROLS,
  GovernanceMaturityLevel,
  evaluateGovernanceReadiness,
} from "../lib/governance";
import { downloadTextArtifact } from "../lib/reports";
import { trackProductEvent } from "../lib/analytics";

const LEVEL_LABELS: Record<GovernanceMaturityLevel, string> = {
  0: "Not Implemented",
  1: "Ad Hoc",
  2: "Defined",
  3: "Managed & Enforced",
};

export function GovernanceAssessment() {
  const [responses, setResponses] = useState<Record<string, GovernanceMaturityLevel>>(() =>
    Object.fromEntries(GOVERNANCE_CONTROLS.map((c) => [c.id, 1 as GovernanceMaturityLevel])),
  );

  const result = useMemo(() => evaluateGovernanceReadiness(responses), [responses]);

  const exportMarkdown = () => {
    const lines = [
      "# Microsoft Fabric Governance Readiness Assessment",
      "",
      `- **Overall Score:** ${result.overallScorePercent}% (${result.maturityBand})`,
      `- **Generated:** ${new Date().toISOString().split("T")[0]}`,
      "",
      "## Prioritized Governance Gaps",
      ...result.gaps.map(
        (g) => `- **[${g.priority}] ${g.domain}** (Level ${g.level}/3): ${g.remediation}`,
      ),
      "",
      `> ${result.disclaimer}`,
    ];
    downloadTextArtifact(lines.join("\n"), "fabric-governance-assessment.md", "text/markdown");
    trackProductEvent("governance_completed", { category: result.maturityBand });
  };

  return (
    <div className="min-h-screen bg-[var(--color-canvas)] text-[var(--color-text-primary)]">
      <SEO
        title="Microsoft Fabric Governance Readiness Assessment"
        description="Evaluate Microsoft Fabric IAM, workspace roles, OneLake RBAC, Purview sensitivity labels, CI/CD, and BCDR governance readiness locally."
        url="https://fabric.dattasable.com/governance"
      />
      <main id="main-content" className="max-w-5xl mx-auto px-4 sm:px-6 py-10 space-y-8">
        <header className="space-y-3 border-b border-[var(--color-border)] pb-6">
          <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[var(--color-accent-primary)]">
            <ShieldCheck size={15} aria-hidden="true" />
            GOVERNANCE &amp; SECURITY
          </div>
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight">
            Fabric Governance Readiness Assessment
          </h1>
          <p className="text-[var(--color-text-secondary)] max-w-3xl">
            Score 12 core Microsoft Fabric governance domains locally in your browser to surface prioritized security, lineage, and CI/CD gaps.
          </p>
        </header>

        <section className="grid gap-4 sm:grid-cols-3">
          <div className="rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-5">
            <div className="text-xs text-[var(--color-text-muted)]">Governance Maturity Score</div>
            <div className="text-3xl font-bold tabular-nums mt-1 text-[var(--color-accent-primary)]">
              {result.overallScorePercent}%
            </div>
          </div>
          <div className="rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-5">
            <div className="text-xs text-[var(--color-text-muted)]">Maturity Band</div>
            <div className="text-2xl font-bold mt-1">{result.maturityBand}</div>
          </div>
          <div className="rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-5 flex items-center justify-between gap-3">
            <div>
              <div className="text-xs text-[var(--color-text-muted)]">Open Gaps</div>
              <div className="text-2xl font-bold tabular-nums mt-1">{result.gaps.length}</div>
            </div>
            <button
              type="button"
              onClick={exportMarkdown}
              className="inline-flex items-center gap-1.5 rounded-lg px-3 py-2 text-xs font-semibold bg-[var(--color-action)] text-[var(--color-action-text)]"
            >
              <Download size={14} /> Export Brief
            </button>
          </div>
        </section>

        <section className="space-y-3">
          <h2 className="text-lg font-semibold">12-Domain Control Checklist</h2>
          <div className="space-y-3">
            {GOVERNANCE_CONTROLS.map((ctrl) => (
              <div
                key={ctrl.id}
                className="rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
              >
                <div className="space-y-1">
                  <div className="text-xs font-semibold text-[var(--color-accent-primary)]">
                    {ctrl.domain} (Weight {ctrl.weight})
                  </div>
                  <div className="text-sm font-medium">{ctrl.question}</div>
                  <a
                    href={ctrl.referenceUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs text-[var(--color-text-muted)] hover:text-[var(--color-accent-primary)]"
                  >
                    Microsoft Learn reference <ExternalLink size={11} />
                  </a>
                </div>
                <select
                  aria-label={`${ctrl.domain} maturity`}
                  value={responses[ctrl.id] ?? 0}
                  onChange={(e) =>
                    setResponses((prev) => ({
                      ...prev,
                      [ctrl.id]: Number(e.target.value) as GovernanceMaturityLevel,
                    }))
                  }
                  className="rounded-lg border border-[var(--color-border)] bg-[var(--color-surface-elevated)] px-3 py-2 text-xs font-medium shrink-0"
                >
                  {([0, 1, 2, 3] as GovernanceMaturityLevel[]).map((lvl) => (
                    <option key={lvl} value={lvl}>
                      {lvl} — {LEVEL_LABELS[lvl]}
                    </option>
                  ))}
                </select>
              </div>
            ))}
          </div>
        </section>

        {result.gaps.length > 0 && (
          <section className="rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-6 space-y-3">
            <h2 className="text-lg font-semibold flex items-center gap-2">
              <AlertTriangle size={16} className="text-[var(--color-warning)]" />
              Prioritized Remediation Backlog
            </h2>
            <ul className="space-y-2 text-sm">
              {result.gaps.slice(0, 6).map((gap) => (
                <li key={gap.id} className="border-b border-[var(--color-border)] pb-2 last:border-none">
                  <span className="font-semibold">[{gap.priority}] {gap.domain}:</span>{" "}
                  <span className="text-[var(--color-text-secondary)]">{gap.remediation}</span>
                </li>
              ))}
            </ul>
          </section>
        )}

        <p className="text-xs text-[var(--color-text-muted)]">{result.disclaimer}</p>
      </main>
      <Footer />
    </div>
  );
}
