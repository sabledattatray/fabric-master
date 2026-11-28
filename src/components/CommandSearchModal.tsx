import React, { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import {
  Search,
  Calculator,
  DollarSign,
  BookOpen,
  GitCompare,
  Zap,
  X,
  ArrowRight,
  ShieldCheck,
  Sparkles,
  Beaker,
} from "lucide-react";
import { FABRIC_SKU_DATA } from "../data/fskus";
import { COMPARISONS_DATA } from "../data/comparisons";
import { ARTICLES } from "../data/articles";
import { LABS_EXPERIMENTS } from "../data/labs";
import { useEnglishText } from "../lib/english";
interface CommandSearchModalProps {
  isOpen: boolean;
  onClose: () => void;
}
export function CommandSearchModal({
  isOpen,
  onClose,
}: CommandSearchModalProps) {
  const tx = useEnglishText().t;
  const [query, setQuery] = useState("");
  const navigate = useNavigate();
  const { t } = useEnglishText();
  const dialogRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!isOpen) return;
    const previousFocus = document.activeElement as HTMLElement | null;
    const trapFocus = (event: KeyboardEvent) => {
      if (event.key !== "Tab") return;
      const elements = Array.from(
        dialogRef.current?.querySelectorAll<HTMLElement>(
          "input, button, a[href]",
        ) || [],
      );
      const first = elements[0];
      const last = elements[elements.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last?.focus();
      }
      if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first?.focus();
      }
    };
    document.addEventListener("keydown", trapFocus);
    return () => {
      document.removeEventListener("keydown", trapFocus);
      previousFocus?.focus();
    };
  }, [isOpen]);
  // Close on Escape or shortcut
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        if (isOpen) {
          onClose();
        } else {
          // Open triggered from parent or direct listener
        }
      }
      if (e.key === "Escape" && isOpen) {
        onClose();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);
  if (!isOpen) return null;
  const handleSelect = (path: string) => {
    navigate(path);
    onClose();
    setQuery("");
  };
  const q = query.toLowerCase().trim();
  // Filter tools
  const tools = [
    {
      title: t("Engineering Workspace"),
      path: "/workspace",
      icon: Sparkles,
      desc: t(
        "Plan capacity, compare scenarios, and explore FinOps in one workspace",
      ),
    },
    {
      title: t("Capacity Calculator (Wizard)"),
      path: "/wizard",
      icon: Calculator,
      desc: t("Step-by-step Fabric SKU recommendation engine"),
    },
    {
      title: t("Cost Calculator & Pricing Estimator"),
      path: "/cost-calculator",
      icon: DollarSign,
      desc: t("Estimate monthly and annual Fabric expenditure"),
    },
    {
      title: t("Reserved Savings Estimator"),
      path: "/reserved-savings",
      icon: DollarSign,
      desc: t("Calculate 1-Year Reserved Instance discounts (~41% off)"),
    },
    {
      title: t("Spark CU Estimator"),
      path: "/spark-estimator",
      icon: Zap,
      desc: t("Sizing for Apache Spark node allocation"),
    },
    {
      title: t("Power BI Capacity Estimator"),
      path: "/power-bi-capacity",
      icon: Calculator,
      desc: t("Model Power BI user concurrency & Direct Lake load"),
    },
    {
      title: t("Pricing Matrices"),
      path: "/pricing",
      icon: DollarSign,
      desc: t("Interactive global region pricing table"),
    },
    {
      title: t("Fabric Master Labs"),
      path: "/labs",
      icon: Beaker,
      desc: t("Experimental tools & Build 2026 feature radar"),
    },
    {
      title: t("About Datta Sable"),
      path: "/about",
      icon: ShieldCheck,
      desc: t("Creator & Data Platform Architect profile"),
    },
  ].filter(
    (t) =>
      t.title.toLowerCase().includes(q) || t.desc.toLowerCase().includes(q),
  );
  // Filter SKUs
  const skus = FABRIC_SKU_DATA.filter(
    (s) =>
      s.name.toLowerCase().includes(q) ||
      s.description.toLowerCase().includes(q) ||
      `f${s.cu}`.includes(q),
  );
  // Filter Comparisons
  const comparisons = COMPARISONS_DATA.filter(
    (c) =>
      c.title.toLowerCase().includes(q) ||
      c.leftName.toLowerCase().includes(q) ||
      c.rightName.toLowerCase().includes(q),
  );
  // Filter Docs
  const docs = ARTICLES.filter(
    (a) =>
      a.title.toLowerCase().includes(q) ||
      a.description.toLowerCase().includes(q),
  );
  // Filter Labs
  const labs = LABS_EXPERIMENTS.filter(
    (l) =>
      l.title.toLowerCase().includes(q) ||
      l.description.toLowerCase().includes(q),
  );
  const hasResults =
    tools.length > 0 ||
    skus.length > 0 ||
    comparisons.length > 0 ||
    docs.length > 0 ||
    labs.length > 0;
  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center pt-16 md:pt-24 px-4 bg-black/60 dark:bg-black/70 backdrop-blur-md animate-fadeIn"
      onClick={onClose}
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-label={tx("Search Fabric Master")}
        className="w-full max-w-2xl bg-white dark:bg-[#0E1018] border border-[#E2E8F0] dark:border-[#23273D] rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[80vh]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Search Header */}
        <div className="flex items-center px-4 py-3 border-b border-[#E2E8F0] dark:border-[#23273D] bg-[#F8FAFC] dark:bg-[#050508]">
          <Search className="w-5 h-5 text-[#64748B] dark:text-[#9EA7BD] mr-3 shrink-0" />
          <input
            type="text"
            aria-label={tx("Search tools and documentation")}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t(
              "Search tools, F-SKUs, comparisons, docs, labs... (ESC to close)",
            )}
            className="w-full bg-transparent text-[#0F172A] dark:text-[#F4F6FB] placeholder-[#64748B] dark:placeholder-[#9EA7BD] text-base focus:outline-none"
            autoFocus
          />
          <button
            aria-label={tx("Close search")}
            onClick={onClose}
            className="p-1 rounded-lg hover:bg-[#F1F5F9] dark:hover:bg-[#161826] text-[#64748B] dark:text-[#9EA7BD] hover:text-[#0F172A] dark:hover:text-white transition-colors ml-2"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Results Container */}
        <div className="overflow-y-auto p-3 space-y-4 custom-scrollbar">
          {!hasResults && (
            <div className="py-12 text-center text-[#64748B] dark:text-[#9EA7BD]">
              {tx('No results found matching "')}
              <span className="text-[#0F172A] dark:text-[#F4F6FB]">
                {query}
              </span>
              ".
            </div>
          )}

          {/* Tools */}
          {tools.length > 0 && (
            <div>
              <div className="text-xs font-semibold uppercase tracking-wider text-[#64748B] dark:text-[#9EA7BD] px-2 mb-2">
                {tx("Tools & Calculators")}
              </div>
              <div className="space-y-1">
                {tools.map((t) => {
                  const Icon = t.icon;
                  return (
                    <button
                      key={t.path}
                      onClick={() => handleSelect(t.path)}
                      className="w-full text-left flex items-center justify-between p-2.5 rounded-xl hover:bg-[#F1F5F9] dark:hover:bg-[#161826] text-[#0F172A] dark:text-[#F4F6FB] transition-colors group cursor-pointer"
                    >
                      <div className="flex items-center gap-3">
                        <div className="p-2 rounded-lg bg-[#F1F5F9] dark:bg-[#050508] border border-[#E2E8F0] dark:border-[#23273D] text-blue-600 dark:text-[#58a6ff]">
                          <Icon className="w-4 h-4" />
                        </div>
                        <div>
                          <div className="font-medium text-sm group-hover:text-blue-600 dark:group-hover:text-[#58a6ff] transition-colors">
                            {tx(String(t.title ?? ""))}
                          </div>
                          <div className="text-xs text-[#64748B] dark:text-[#9EA7BD]">
                            {t.desc}
                          </div>
                        </div>
                      </div>
                      <ArrowRight className="w-4 h-4 text-[#64748B] dark:text-[#9EA7BD] group-hover:text-blue-600 dark:group-hover:text-[#58a6ff] opacity-0 group-hover:opacity-100 transition-all" />
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* F-SKUs */}
          {skus.length > 0 && (
            <div>
              <div className="text-xs font-semibold uppercase tracking-wider text-[#64748B] dark:text-[#9EA7BD] px-2 mb-2">
                {tx("Microsoft Fabric F-SKUs")}
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                {skus.map((s) => (
                  <button
                    key={s.slug}
                    onClick={() => handleSelect(`/fsku/${s.slug}`)}
                    className="text-left flex items-center justify-between p-2.5 rounded-xl hover:bg-[#F1F5F9] dark:hover:bg-[#161826] text-[#0F172A] dark:text-[#F4F6FB] transition-colors border border-[#E2E8F0] dark:border-[#23273D] group cursor-pointer"
                  >
                    <div>
                      <div className="font-semibold text-sm text-blue-600 dark:text-[#58a6ff] flex items-center gap-2">
                        {tx(String(s.name ?? ""))}
                        {" " + tx("Capacity")}
                        {s.powerBiFreeUsers && (
                          <span className="text-[10px] px-1.5 py-0.5 rounded bg-emerald-50 dark:bg-[#238636]/20 text-[#238636] dark:text-[#3fb950] border border-[#238636]/30 font-normal">
                            {tx("PBI Free")}
                          </span>
                        )}
                      </div>
                      <div className="text-xs text-[#64748B] dark:text-[#9EA7BD]">
                        ${s.monthlyReserved.toLocaleString()}/mo Reserved
                      </div>
                    </div>
                    <ArrowRight className="w-4 h-4 text-[#64748B] dark:text-[#9EA7BD] group-hover:text-blue-600 dark:group-hover:text-[#58a6ff] opacity-0 group-hover:opacity-100 transition-all" />
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Comparisons */}
          {comparisons.length > 0 && (
            <div>
              <div className="text-xs font-semibold uppercase tracking-wider text-[#64748B] dark:text-[#9EA7BD] px-2 mb-2">
                {tx("SKU & Architecture Comparisons")}
              </div>
              <div className="space-y-1">
                {comparisons.map((c) => (
                  <button
                    key={c.slug}
                    onClick={() => handleSelect(`/compare/${c.slug}`)}
                    className="w-full text-left flex items-center justify-between p-2.5 rounded-xl hover:bg-[#F1F5F9] dark:hover:bg-[#161826] text-[#0F172A] dark:text-[#F4F6FB] transition-colors group cursor-pointer"
                  >
                    <div className="flex items-center gap-3">
                      <div className="p-2 rounded-lg bg-[#F1F5F9] dark:bg-[#050508] border border-[#E2E8F0] dark:border-[#23273D] text-[#d29922]">
                        <GitCompare className="w-4 h-4" />
                      </div>
                      <div>
                        <div className="font-medium text-sm group-hover:text-[#d29922] transition-colors">
                          {tx(String(c.title ?? ""))}
                        </div>
                        <div className="text-xs text-[#64748B] dark:text-[#9EA7BD]">
                          {tx(String(c.subtitle ?? ""))}
                        </div>
                      </div>
                    </div>
                    <ArrowRight className="w-4 h-4 text-[#64748B] dark:text-[#9EA7BD] group-hover:text-[#d29922] opacity-0 group-hover:opacity-100 transition-all" />
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Documentation */}
          {docs.length > 0 && (
            <div>
              <div className="text-xs font-semibold uppercase tracking-wider text-[#64748B] dark:text-[#9EA7BD] px-2 mb-2">
                {tx("Knowledge Base & Documentation")}
              </div>
              <div className="space-y-1">
                {docs.map((d) => (
                  <button
                    key={d.id}
                    onClick={() => handleSelect(`/docs/${d.id}`)}
                    className="w-full text-left flex items-center justify-between p-2.5 rounded-xl hover:bg-[#F1F5F9] dark:hover:bg-[#161826] text-[#0F172A] dark:text-[#F4F6FB] transition-colors group cursor-pointer"
                  >
                    <div className="flex items-center gap-3">
                      <div className="p-2 rounded-lg bg-[#F1F5F9] dark:bg-[#050508] border border-[#E2E8F0] dark:border-[#23273D] text-[#a371f7]">
                        <BookOpen className="w-4 h-4" />
                      </div>
                      <div>
                        <div className="font-medium text-sm group-hover:text-[#a371f7] transition-colors">
                          {tx(String(d.title ?? ""))}
                        </div>
                        <div className="text-xs text-[#64748B] dark:text-[#9EA7BD] line-clamp-1">
                          {tx(String(d.description ?? ""))}
                        </div>
                      </div>
                    </div>
                    <ArrowRight className="w-4 h-4 text-[#64748B] dark:text-[#9EA7BD] group-hover:text-[#a371f7] opacity-0 group-hover:opacity-100 transition-all" />
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Labs */}
          {labs.length > 0 && (
            <div>
              <div className="text-xs font-semibold uppercase tracking-wider text-[#64748B] dark:text-[#9EA7BD] px-2 mb-2">
                {tx("Fabric Master Labs")}
              </div>
              <div className="space-y-1">
                {labs.map((l) => (
                  <button
                    key={l.id}
                    onClick={() => handleSelect("/labs")}
                    className="w-full text-left flex items-center justify-between p-2.5 rounded-xl hover:bg-[#F1F5F9] dark:hover:bg-[#161826] text-[#0F172A] dark:text-[#F4F6FB] transition-colors group cursor-pointer"
                  >
                    <div className="flex items-center gap-3">
                      <div className="p-2 rounded-lg bg-[#F1F5F9] dark:bg-[#050508] border border-[#E2E8F0] dark:border-[#23273D] text-[#238636] dark:text-[#3fb950]">
                        <Beaker className="w-4 h-4" />
                      </div>
                      <div>
                        <div className="font-medium text-sm group-hover:text-[#238636] dark:group-hover:text-[#3fb950] transition-colors">
                          {tx(String(l.title ?? ""))}
                        </div>
                        <div className="text-xs text-[#64748B] dark:text-[#9EA7BD] line-clamp-1">
                          {tx(String(l.description ?? ""))}
                        </div>
                      </div>
                    </div>
                    <ArrowRight className="w-4 h-4 text-[#64748B] dark:text-[#9EA7BD] group-hover:text-[#238636] dark:group-hover:text-[#3fb950] opacity-0 group-hover:opacity-100 transition-all" />
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Modal Footer */}
        <div className="px-4 py-2 bg-[#F8FAFC] dark:bg-[#050508] border-t border-[#E2E8F0] dark:border-[#23273D] flex items-center justify-between text-xs text-[#64748B] dark:text-[#9EA7BD]">
          <div className="flex items-center gap-2">
            <kbd className="px-1.5 py-0.5 rounded bg-white dark:bg-[#161826] border border-[#CBD5E1] dark:border-[#23273D] text-[#475569] dark:text-[#F4F6FB] font-mono text-[10px]">
              {tx("CTRL + K")}
            </kbd>
            <span>{tx("to toggle search anywhere")}</span>
          </div>
          <div>{tx("Press ESC to close")}</div>
        </div>
      </div>
    </div>
  );
}
