import React, { useState } from "react";
import { Link } from "react-router-dom";
import {
  Activity,
  Search,
  ArrowUpRight,
  BookOpen,
  ArrowRight,
  Code2,
  DollarSign,
  GitCompare,
  Layers,
  ShieldCheck,
  Workflow,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { ARTICLES } from "../data/articles";
import { SEO } from "../components/SEO";
import { Footer } from "../components/Footer";
import { useEnglishText } from "../lib/english";
const categories = [
  "All guides",
  ...new Set(ARTICLES.map((article) => article.category)),
];
const categoryIcons: Record<string, LucideIcon> = {
  "Get started": BookOpen,
  "Data Engineering": Activity,
  "Power BI": Activity,
  Architecture: Layers,
  "Data Integration": Workflow,
  Developers: Code2,
  Enterprise: ShieldCheck,
  FinOps: DollarSign,
  Migrations: GitCompare,
  Guides: BookOpen,
  Comparisons: GitCompare,
};
export function Documentation() {
  const tx = useEnglishText().t;
  const { t } = useEnglishText();
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All guides");
  const visibleArticles = ARTICLES.filter(
    (article) =>
      (category === "All guides" || category === article.category) &&
      `${t(article.title)} ${t(article.description)} ${t(article.category)}`
        .toLowerCase()
        .includes(query.trim().toLowerCase()),
  );
  return (
    <div className="documentation-page">
      <SEO
        title={t("Microsoft Fabric Documentation & Guides")}
        description={t(
          "Learn how to size Microsoft Fabric capacities, optimize Spark and Power BI workloads, avoid throttling, and manage FinOps costs.",
        )}
        keywords="Microsoft Fabric, Documentation, Articles, FinOps, Capacity Planning"
      />
      <div className="knowledge-container">
        <header className="knowledge-header">
          <div className="eyebrow">
            <BookOpen size={14} />
            {tx("THE FABRIC KNOWLEDGE LIBRARY")}
          </div>
          <h1>
            {t("Documentation")}
            <span>{tx("A clearer understanding starts here.")}</span>
          </h1>
          <p>
            {t(
              "Learn how to optimize your Microsoft Fabric workloads, understand capacity units, and manage your FinOps.",
            )}
          </p>
          <label className="library-search">
            <Search size={18} />
            <input
              aria-label={tx("Search documentation")}
              type="search"
              placeholder={tx("Find a concept, workload, or guide...")}
              value={query}
              onChange={(event) => setQuery(event.target.value)}
            />
            <kbd>
              {ARTICLES.length}
              {" " + tx("guides")}
            </kbd>
          </label>
        </header>
        <Link
          to="/docs/getting-started-fabric-master"
          className="library-feature"
        >
          <span className="library-feature-icon">
            <Layers size={31} strokeWidth={1.4} />
          </span>
          <div>
            <span className="eyebrow">{tx("NEW TO FABRIC MASTER?")}</span>
            <h2>{tx("Start with a plan you can explain.")}</h2>
            <p>{tx("Your first capacity estimate, step by step.")}</p>
          </div>
          <span className="text-link">
            {tx("Read the getting started guide") + " "}
            <ArrowUpRight size={17} />
          </span>
        </Link>
        <div
          className="library-filters"
          aria-label={tx("Filter guides by category")}
        >
          {categories.map((item) => (
            <button
              key={item}
              type="button"
              aria-pressed={category === item}
              onClick={() => setCategory(item)}
              className={category === item ? "selected" : ""}
            >
              {t(item)}
            </button>
          ))}
        </div>
        <div className="library-result-count" role="status">
          {visibleArticles.length}{" "}
          {visibleArticles.length === 1 ? tx("guide") : tx("guides")}
          {query && " " + tx("matching “{{query}}”", { query })}
        </div>
        <div className="library-grid">
          {visibleArticles.map((article) => {
            const CategoryIcon = categoryIcons[article.category] || BookOpen;
            return (
              <Link
                key={article.id}
                to={`/docs/${article.id}`}
                className="library-card"
              >
                <div className="library-card-top">
                  <div className="library-card-kicker">
                    <span className="library-card-icon" aria-hidden="true">
                      <CategoryIcon size={17} strokeWidth={1.7} />
                    </span>
                    <span className="library-card-category">
                      {t(article.category)}
                    </span>
                  </div>
                  <ArrowUpRight size={16} aria-hidden="true" />
                </div>
                <h2>{t(article.title)}</h2>
                <p>{t(article.description)}</p>
                <span className="library-card-bottom">
                  {tx("Read guide") + " "}
                  <ArrowRight size={14} />
                </span>
              </Link>
            );
          })}
        </div>
        {visibleArticles.length === 0 && (
          <div className="library-empty">
            <Search size={28} />
            <h2>{tx("No guides found")}</h2>
            <p>{tx("Try another search or browse all categories.")}</p>
            <button
              className="premium-button secondary"
              onClick={() => {
                setQuery("");
                setCategory("All guides");
              }}
            >
              {tx("Clear filters")}
            </button>
          </div>
        )}
      </div>
      <Footer />
    </div>
  );
}
