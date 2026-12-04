import { useEnglishText } from "../lib/english";
import React, { useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  ArrowUpRight,
  Activity,
  Bot,
  Check,
  CheckCircle2,
  ChevronDown,
  Code2,
  Database,
  GitCompare,
  Layers,
  ShieldCheck,
  Sparkles,
  TrendingDown,
  Zap,
  BookOpen,
  Calculator,
  Github,
} from "lucide-react";
import { Footer } from "../components/Footer";
import { ARTICLES } from "../data/articles";
import { SEO } from "../components/SEO";
import { FABRIC_SKU_DATA } from "../data/fskus";
import { PUBLICATIONS_REGISTRY, AUTHOR_PROFILE } from "../data/publications";
const tools = [
  {
    number: "01",
    icon: Calculator,
    title: "Capacity intelligence",
    category: "SIZE WITH CONFIDENCE",
    description:
      "Turn Data Factory, Spark, and Power BI workloads into a considered capacity plan.",
    href: "/wizard",
    link: "Plan your capacity",
    tone: "mint",
  },
  {
    number: "02",
    icon: TrendingDown,
    title: "Cost intelligence",
    category: "MAKE EVERY CU COUNT",
    description:
      "Compare pay-as-you-go and reserved pricing. Understand the cost before you commit.",
    href: "/cost-calculator",
    link: "Explore your costs",
    tone: "blue",
  },
  {
    number: "03",
    icon: Layers,
    title: "Architecture studio",
    category: "DESIGN THE BIG PICTURE",
    description:
      "Connect your data estate. Model Lakehouses, OneLake, and the architecture behind them.",
    href: "/architecture/planner",
    link: "Design your architecture",
    tone: "violet",
  },
  {
    number: "04",
    icon: Bot,
    title: "Engineering advisor",
    category: "UNDERSTAND THE WHY",
    description:
      "Get explainable recommendations grounded in documented rules and your workload.",
    href: "/ai-advisor",
    link: "Meet your advisor",
    tone: "amber",
  },
];
const faqs = [
  {
    q: "What can I plan with Fabric Master?",
    a: "Estimate compute demand across Data Factory, Spark, and Power BI; compare Fabric capacity tiers and pricing; design your data architecture; and export a decision report. The Engineering Workspace brings these tools together in saved scenarios.",
  },
  {
    q: "How are the estimates calculated?",
    a: "Estimates use deterministic formulas and your workload inputs. The tools show assumptions, smoothing windows, pricing sources, and configurable headroom so you can understand the result and validate it with a representative workload.",
  },
  {
    q: "Can I compare multiple scenarios?",
    a: "Yes. Create, duplicate, and compare scenarios in the Engineering Workspace. You can adjust workload assumptions and export or import your scenarios as JSON. Scenarios are stored locally in your browser.",
  },
  {
    q: "Is Fabric Master an official Microsoft product?",
    a: "Fabric Master is an independent, open-source planning tool created by Datta Sable and the community under the MIT License. It is not affiliated with, sponsored by, or endorsed by Microsoft.",
  },
];
const previewSlugs = ["f8", "f16", "f32", "f64", "f128", "f256"];
const money = (value: number) =>
  value.toLocaleString("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  });
export function Landing() {
  const tx = useEnglishText().t;
  const [selectedSku, setSelectedSku] = useState("f64");
  const [activeFaq, setActiveFaq] = useState<number | null>(null);
  const sku = FABRIC_SKU_DATA.find((item) => item.slug === selectedSku)!;
  const demand = Number((sku.cu * 0.67).toFixed(1));
  const savings = (sku.monthlyPayg - sku.monthlyReserved) * 12;
  return (
    <div className="landing-page">
      <SEO
        title="Microsoft Fabric Capacity & Cost Planner"
        description="Plan Microsoft Fabric capacity, estimate regional costs, compare F-SKUs and design data architectures with Fabric Master's free open-source tools."
        keywords="Microsoft Fabric capacity planning, Microsoft Fabric engineering tools, Microsoft Fabric architecture planner"
        url="https://fabric.dattasable.com"
      />
      <div className="release-strip">
        <span className="release-pill">{tx("v5.0 RELEASE")}</span>
        <span>{tx("One workspace. Every Fabric decision.")}</span>
        <Link to="/changelog">
          {tx("What's New in v5.0") + " "}
          <ArrowRight size={13} />
        </Link>
      </div>
      <div className="landing-container">
        <section className="home-hero" aria-labelledby="hero-title">
          <div className="hero-copy">
            <div className="eyebrow">
              <span className="status-dot" />
              {tx("INDEPENDENT MICROSOFT FABRIC ENGINEERING PLATFORM")}
            </div>
            <h1 id="hero-title">
              {tx("Plan, Size and Optimize")}
              <br />
              <span>{tx("Microsoft Fabric with Confidence.")}</span>
            </h1>
            <p className="hero-description">
              {tx(
                "Estimate capacity requirements, compare cloud costs, design data architectures and validate workload assumptions using transparent, open-source engineering tools.",
              )}
            </p>
            <div className="hero-actions">
              <Link to="/wizard" className="premium-button primary">
                {tx("Start Capacity Planning") + " "}
                <ArrowUpRight size={17} />
              </Link>
              <Link to="/workspace" className="premium-button secondary">
                {tx("Explore Engineering Workspace") + " "}
                <ArrowRight size={16} />
              </Link>
            </div>
            <div className="hero-reassurance">
              <span>
                <Check size={13} />
                {tx("Free & open source")}
              </span>
              <span>
                <Check size={13} />
                {tx("No registration required")}
              </span>
              <span>
                <Check size={13} />
                {tx("Documented calculations")}
              </span>
              <span>
                <Check size={13} />
                {tx("Local-first workspace")}
              </span>
            </div>
          </div>
          <div className="capacity-preview">
            <div className="preview-topline">
              <span>
                <span className="preview-icon">
                  <Activity size={15} />
                </span>
                {tx("Capacity overview")}
              </span>
              <span className="demo-label">
                <span />
                {tx("ILLUSTRATIVE SCENARIO")}
              </span>
            </div>
            <div className="preview-meta">
              <span>{tx("Illustrative workload")}</span>
              <span>{tx("US East \u00B7 USD")}</span>
            </div>
            <div className="preview-value">
              <div>
                <strong>
                  {demand}
                  <span> / {sku.cu} CU</span>
                </strong>
                <small>{tx("Estimated compute utilization")}</small>
              </div>
              <span className="health-pill">
                <span className="status-dot" />
                {tx("Healthy")}
              </span>
            </div>
            <div
              className="capacity-chart"
              role="img"
              aria-label={tx("Illustrative utilization chart: baseline demand {{demand}} of {{capacity}} capacity units. Synthetic demonstration data.", { demand, capacity: sku.cu })}
            >
              <div className="chart-axis">
                <span>{sku.cu} CU</span>
                <span>{sku.cu / 2}</span>
                <span>0</span>
              </div>
              <svg
                viewBox="0 0 420 130"
                preserveAspectRatio="none"
                aria-hidden="true"
              >
                <defs>
                  <linearGradient id="preview-area" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#56d8b5" stopOpacity=".28" />
                    <stop offset="100%" stopColor="#56d8b5" stopOpacity="0" />
                  </linearGradient>
                </defs>
                <path
                  className="chart-grid"
                  d="M0 14H420 M0 68H420 M0 122H420"
                />
                <path className="chart-capacity" d="M0 14H420" />
                <path
                  d="M0 104C12 102 15 88 29 89S45 105 60 88S77 83 90 78S105 98 120 76S135 82 150 67S167 83 181 70S194 43 210 52S226 70 242 54S257 66 273 41S290 38 304 49S320 37 335 44S349 23 365 35S385 52 398 33S412 36 420 29V130H0Z"
                  fill="url(#preview-area)"
                />
                <path
                  d="M0 104C12 102 15 88 29 89S45 105 60 88S77 83 90 78S105 98 120 76S135 82 150 67S167 83 181 70S194 43 210 52S226 70 242 54S257 66 273 41S290 38 304 49S320 37 335 44S349 23 365 35S385 52 398 33S412 36 420 29"
                  fill="none"
                  stroke="#56d8b5"
                  strokeWidth="2.5"
                  vectorEffect="non-scaling-stroke"
                />
              </svg>
              <div className="chart-times">
                <span>00:00</span>
                <span>06:00</span>
                <span>12:00</span>
                <span>18:00</span>
                <span>24:00</span>
              </div>
            </div>
            <div className="preview-tier-row">
              <span>{tx("Explore capacity")}</span>
              <span>{tx("67% utilized")}</span>
            </div>
            <div
              className="sku-segments"
              aria-label={tx("Preview capacity tier")}
            >
              {previewSlugs.map((slug) => (
                <button
                  type="button"
                  key={slug}
                  aria-pressed={slug === selectedSku}
                  onClick={() => setSelectedSku(slug)}
                  className={slug === selectedSku ? "selected" : ""}
                >
                  {slug.toUpperCase()}
                </button>
              ))}
            </div>
            <div className="preview-costs">
              <div>
                <span>{tx("Pay-as-you-go / mo")}</span>
                <strong>{money(sku.monthlyPayg)}</strong>
              </div>
              <div>
                <span>{tx("Reserved / mo")}</span>
                <strong>
                  {money(sku.monthlyReserved)}
                  <small>{tx("~41% less")}</small>
                </strong>
              </div>
            </div>
            <div className="preview-footnote">
              <ShieldCheck size={13} />
              <span>{tx("Synthetic demo \u00B7 planning estimates only")}</span>
              <Link to="/wizard" aria-label={tx("Model your own capacity")}>
                <ArrowUpRight size={15} />
              </Link>
            </div>
            <div className="savings-float">
              <span className="savings-icon">
                <TrendingDown size={18} />
              </span>
              <div>
                <small>{tx("Potential annual savings")}</small>
                <strong>
                  {money(savings)}
                  <span>{tx("with reservation")}</span>
                </strong>
              </div>
            </div>
          </div>
        </section>
        <section
          className="platform-proof"
          aria-label={tx("Platform at a glance")}
        >
          <div>
            <strong>
              11<span>{tx("tiers")}</span>
            </strong>
            <p>{tx("F2 through F2048")}</p>
          </div>
          <div>
            <strong>
              {tx("One")}
              <span>{tx("workspace")}</span>
            </strong>
            <p>{tx("From workload to decision")}</p>
          </div>
          <div>
            <strong>
              {ARTICLES.length}
              <span>{tx("guides")}</span>
            </strong>
            <p>{tx("Engineering knowledge, shared")}</p>
          </div>
          <div>
            <strong>
              100%<span>{tx("transparent")}</span>
            </strong>
            <p>{tx("Explainable sizing models")}</p>
          </div>
        </section>
        <section className="home-section" aria-labelledby="toolkit-title">
          <div className="section-heading">
            <div>
              <div className="eyebrow">{tx("YOUR ENGINEERING TOOLKIT")}</div>
              <h2 id="toolkit-title">
                {tx("Every decision, better informed.")}
              </h2>
              <p>{tx("Purpose-built tools. One connected way of thinking.")}</p>
            </div>
            <Link className="text-link" to="/workspace">
              {tx("View workspace") + " "}
              <ArrowUpRight size={16} />
            </Link>
          </div>
          <div className="tool-grid">
            {tools.map((tool) => (
              <Link
                to={tool.href}
                className={`tool-card ${tool.tone}`}
                key={tool.title}
              >
                <div className="tool-card-top">
                  <span className="tool-icon">
                    <tool.icon size={22} strokeWidth={1.5} />
                  </span>
                  <span className="tool-number">{tool.number} /</span>
                </div>
                <span className="tool-category">
                  {tx(String(tool.category ?? ""))}
                </span>
                <h3>{tx(String(tool.title ?? ""))}</h3>
                <p>{tx(String(tool.description ?? ""))}</p>
                <span className="tool-card-link">
                  {tx(String(tool.link ?? ""))}
                  <ArrowUpRight size={16} />
                </span>
              </Link>
            ))}
          </div>
        </section>
        <section className="workflow-section">
          <div className="workflow-intro">
            <div className="eyebrow">{tx("FROM COMPLEXITY TO CLARITY")}</div>
            <h2>
              {tx("A clear path from")}
              <br />
              {tx("\u201Cwhat if\u201D to \u201Cwhat\u2019s next.\u201D")}
            </h2>
            <p>
              {tx(
                "Explore the possibilities before making the commitment. Build a plan your whole team can understand.",
              )}
            </p>
            <Link to="/wizard" className="text-link">
              {tx("Start your assessment") + " "}
              <ArrowRight size={16} />
            </Link>
          </div>
          <div className="workflow-steps">
            {[
              {
                title: "Define your workload",
                text: "Bring your pipelines, Spark jobs, and reporting needs.",
                icon: Database,
                href: "/wizard",
              },
              {
                title: "Find the right fit",
                text: "Model capacity, compare costs, and test assumptions.",
                icon: GitCompare,
                href: "/workspace",
              },
              {
                title: "Move forward with a plan",
                text: "Design your architecture and share a decision report.",
                icon: CheckCircle2,
                href: "/architecture/planner",
              },
            ].map((step, i) => (
              <Link to={step.href} className="workflow-step" key={step.title}>
                <span className="workflow-step-icon">
                  <step.icon size={19} />
                </span>
                <div>
                  <small>
                    {tx("STEP 0")}
                    {i + 1}
                  </small>
                  <h3>{tx(String(step.title ?? ""))}</h3>
                  <p>{tx(step.text)}</p>
                </div>
                <ArrowUpRight size={16} />
              </Link>
            ))}
          </div>
        </section>
        <section className="home-section" aria-labelledby="guides-title">
          <div className="section-heading">
            <div>
              <div className="eyebrow">
                {tx("A LITTLE KNOWLEDGE. A BETTER ARCHITECTURE.")}
              </div>
              <h2 id="guides-title">{tx("Built for curious engineers.")}</h2>
              <p>
                {tx(
                  "Practical guidance to turn a good plan into a considered one.",
                )}
              </p>
            </div>
            <Link className="text-link" to="/docs">
              {tx("Explore the library") + " "}
              <ArrowUpRight size={16} />
            </Link>
          </div>
          <div className="guide-grid">
            {ARTICLES.slice(0, 3).map((guide, i) => {
              const guideImages = [
                {
                  src: "/images/docs/getting-started-fabric-master-sm.webp",
                  srcSet: "/images/docs/getting-started-fabric-master-sm.webp 780w, /images/docs/getting-started-fabric-master.webp 1672w",
                  alt: "Microsoft Fabric Capacity Estimation Guide diagram",
                },
                {
                  src: "/images/docs/understanding-fabric-capacities-sm.webp",
                  srcSet: "/images/docs/understanding-fabric-capacities-sm.webp 780w, /images/docs/understanding-fabric-capacities.webp 1672w",
                  alt: "Microsoft Fabric Capacity Units Explained diagram",
                },
                {
                  src: "/images/docs/optimizing-spark-workloads-sm.webp",
                  srcSet: "/images/docs/optimizing-spark-workloads-sm.webp 780w, /images/docs/optimizing-spark-workloads.webp 1672w",
                  alt: "Measuring Spark Workloads Before Scaling diagram",
                },
              ];
              const img = guideImages[i] || guideImages[0];
              return (
              <Link
                to={`/docs/${guide.id}`}
                className="guide-card"
                key={guide.id}
              >
                <div className="w-full overflow-hidden border-b border-[var(--color-border)] bg-[#090D14]">
                  <img
                    src={img.src}
                    srcSet={img.srcSet}
                    sizes="(max-width: 768px) 100vw, 389px"
                    width="780"
                    height="439"
                    alt={img.alt}
                    className="w-full aspect-video object-cover block"
                    loading="lazy"
                  />
                </div>
                <div className="guide-card-body">
                  <span className="guide-category">
                    {tx("ENGINEERING GUIDE") + " "}
                    <ArrowUpRight size={14} />
                  </span>
                  <h3>{tx(String(guide.title ?? ""))}</h3>
                  <p>{tx(String(guide.description ?? ""))}</p>
                  <span className="guide-read">
                    {tx("Read the guide") + " "}
                    <ArrowRight size={14} />
                  </span>
                </div>
              </Link>
              );
            })}
          </div>
        </section>
        <section className="principles-section">
          <div className="principles-heading">
            <span className="principle-seal">
              <ShieldCheck size={25} strokeWidth={1.5} />
            </span>
            <div>
              <div className="eyebrow">{tx("TRUST IS IN THE DETAILS")}</div>
              <h2>{tx("Open by design. Clear by default.")}</h2>
            </div>
          </div>
          <div className="principles-grid">
            <div>
              <Code2 size={20} />
              <h3>{tx("No black boxes")}</h3>
              <p>
                {tx(
                  "Deterministic calculations with visible assumptions and documented methodology.",
                )}
              </p>
            </div>
            <div>
              <BookOpen size={20} />
              <h3>{tx("Grounded in the details")}</h3>
              <p>
                {tx(
                  "Pricing provenance, capacity specifications, and engineering context alongside your results.",
                )}
              </p>
            </div>
            <div>
              <Github size={20} />
              <h3>{tx("Built in the open")}</h3>
              <p>
                {tx(
                  "Independent, MIT licensed, and community driven. Created by Datta Sable for data teams.",
                )}
              </p>
            </div>
          </div>
          <div className="principles-footer">
            <span>
              {tx("Planning guidance you can inspect, question, and improve.")}
            </span>
            <Link to="/methodology" className="text-link">
              {tx("Read our methodology & sources") + " "}
              <ArrowUpRight size={14} />
            </Link>
          </div>
        </section>
        <section className="faq-section">
          <div>
            <div className="eyebrow">
              {tx("GOOD QUESTIONS. CLEAR ANSWERS.")}
            </div>
            <h2>
              {tx("A few things")}
              <br />
              {tx("worth knowing.")}
            </h2>
            <Link to="/docs" className="text-link">
              {tx("Visit the documentation") + " "}
              <ArrowUpRight size={15} />
            </Link>
          </div>
          <div className="faq-list">
            {faqs.map((faq, i) => (
              <div
                className={`faq-item ${activeFaq === i ? "open" : ""}`}
                key={faq.q}
              >
                <h3>
                  <button
                    type="button"
                    aria-expanded={activeFaq === i}
                    aria-controls={`faq-answer-${i}`}
                    onClick={() => setActiveFaq(activeFaq === i ? null : i)}
                  >
                    {tx(String(faq.q ?? ""))}
                    <ChevronDown size={17} />
                  </button>
                </h3>
                <div id={`faq-answer-${i}`} hidden={activeFaq !== i}>
                  <p>{tx(String(faq.a ?? ""))}</p>
                </div>
              </div>
            ))}
          </div>
        </section>
        <section className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-6 sm:p-8 space-y-6 my-12" aria-labelledby="community-publications-heading">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="space-y-2 max-w-2xl">
              <div className="eyebrow">{tx("COMMUNITY PUBLICATIONS")}</div>
              <h2 id="community-publications-heading" className="text-2xl sm:text-3xl font-bold tracking-tight">
                {tx("Engineering Knowledge. Shared with the Community.")}
              </h2>
              <p className="text-sm text-[var(--color-text-secondary)]">
                {tx("Explore original technical insights, practical architecture patterns and engineering guidance contributed by the creator of Fabric Master to the Microsoft Fabric Community.")}
              </p>
            </div>
            <Link to="/publications" className="text-link">
              {tx("Explore all publications") + " "}
              <ArrowRight size={15} />
            </Link>
          </div>

          {(() => {
            const pub = PUBLICATIONS_REGISTRY[0];
            return (
              <article className="grid gap-6 md:grid-cols-12 items-center rounded-xl border border-[var(--color-border)] bg-[var(--color-surface-elevated)] overflow-hidden p-4 sm:p-6">
                <div className="md:col-span-6 rounded-lg overflow-hidden border border-[var(--color-border)] bg-[#090D14]">
                  <img
                    src={pub.featuredImage.replace(".webp", "-sm.webp")}
                    srcSet={`${pub.featuredImage.replace(".webp", "-sm.webp")} 960w, ${pub.featuredImage} 1672w`}
                    sizes="(max-width: 768px) 100vw, 531px"
                    width="960"
                    height="540"
                    alt={pub.featuredImageAlt}
                    className="w-full aspect-video object-contain block"
                    loading="lazy"
                  />
                </div>
                <div className="md:col-span-6 space-y-3">
                  <div className="flex flex-wrap items-center gap-2 text-xs text-[var(--color-text-muted)]">
                    <span className="font-semibold text-[var(--color-accent-primary)]">{pub.publisherName}</span>
                    <span>·</span>
                    <span>By <Link to="/authors/datta-sable" className="underline" aria-label="Datta Sable — Fabric Master Author Profile">{AUTHOR_PROFILE.name} (Author profile)</Link></span>
                    <span>·</span>
                    <time dateTime={pub.publicationDate}>{pub.publicationDate}</time>
                    <span>·</span>
                    <span className="px-2 py-0.5 rounded bg-[var(--color-accent-soft)] text-[var(--color-success)] font-medium">Published</span>
                  </div>
                  <h3 className="text-xl font-bold leading-snug">{pub.title}</h3>
                  <p className="text-sm text-[var(--color-text-secondary)] leading-relaxed">{pub.summary}</p>
                  <div className="flex flex-wrap gap-1.5">
                    {pub.topics.slice(0, 5).map((topic) => (
                      <span key={topic} className="text-[11px] px-2 py-0.5 rounded bg-[var(--color-surface)] border border-[var(--color-border)] text-[var(--color-text-muted)]">
                        {topic}
                      </span>
                    ))}
                  </div>
                  <div className="flex flex-wrap gap-3 pt-2">
                    <a
                      href={pub.originalUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="premium-button primary"
                    >
                      {tx("Read original article") + " "}
                      <ArrowUpRight size={15} />
                    </a>
                    {pub.companionPath && (
                      <Link to={pub.companionPath} className="premium-button secondary">
                        {tx("Companion Architecture Brief") + " "}
                        <ArrowRight size={15} />
                      </Link>
                    )}
                  </div>
                </div>
              </article>
            );
          })()}
        </section>

        <section className="closing-cta">
          <div>
            <div className="eyebrow">
              <Sparkles size={13} />
              {tx("BUILT IN THE OPEN BY DATTA SABLE")}
            </div>
            <h2>
              {tx("Build Your Next Fabric Architecture")}
              <br />
              {tx("on a Clearer Foundation.")}
            </h2>
            <p>
              {tx("Your workloads. Your assumptions. A plan backed by transparent engineering.")}
            </p>
          </div>
          <div className="flex flex-wrap gap-3 items-center">
            <Link to="/workspace" className="premium-button primary">
              {tx("Open Engineering Workspace") + " "}
              <ArrowUpRight size={17} />
            </Link>
            <Link to="/docs/getting-started-fabric-master" className="premium-button secondary">
              {tx("Read the Getting Started Guide") + " "}
              <ArrowRight size={16} />
            </Link>
          </div>
        </section>
      </div>
      <Footer />
    </div>
  );
}
