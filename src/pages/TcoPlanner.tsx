import React, { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { Calculator, ArrowRight } from "lucide-react";
import { SEO } from "../components/SEO";
import { Footer } from "../components/Footer";
import { FABRIC_SKU_DATA } from "../data/fskus";
import {
  REGIONAL_PRICING_CATALOG,
  SUPPORTED_CURRENCIES,
  calculateReservationEconomics,
} from "../lib/pricing";

export function TcoPlanner() {
  const [skuSlug, setSkuSlug] = useState("f64");
  const [regionId, setRegionId] = useState("eastus");
  const [currencyCode, setCurrencyCode] = useState("USD");
  const [billingMode, setBillingMode] = useState<"reserved" | "payg">("reserved");
  const [operatingHours, setOperatingHours] = useState(730);
  const [oneLakeTb, setOneLakeTb] = useState(10);
  const [proLicenses, setProLicenses] = useState(25);
  const [annualGrowthPct, setAnnualGrowthPct] = useState(20);

  const sku = FABRIC_SKU_DATA.find((s) => s.slug === skuSlug) || FABRIC_SKU_DATA[5];
  const curr = SUPPORTED_CURRENCIES[currencyCode] || SUPPORTED_CURRENCIES.USD;

  const model = useMemo(() => {
    const econ = calculateReservationEconomics(sku.cu, regionId, currencyCode, operatingHours);
    const monthlyCompute =
      billingMode === "reserved" ? econ.monthlyReservedCommitmentUSD : econ.monthlyPaygUSD;
    // Indicative OneLake standard storage planning estimate ($0.023/GB-month = ~$23.55/TB-month)
    const monthlyStorage = Math.max(0, oneLakeTb) * 23.55;
    // Indicative Power BI Pro creator seats ($14/user/month planning placeholder — verify EA/M365 pricing)
    const monthlyLicensing = Math.max(0, proLicenses) * 14;

    const year1Monthly = monthlyCompute + monthlyStorage + monthlyLicensing;
    const growthFactor = 1 + Math.max(0, Math.min(200, annualGrowthPct)) / 100;
    const year1Total = year1Monthly * 12;
    const year2Total = year1Total * growthFactor;
    const year3Total = year2Total * growthFactor;

    return {
      monthlyCompute,
      monthlyStorage,
      monthlyLicensing,
      year1Monthly,
      year1Total,
      year2Total,
      year3Total,
      threeYearTotal: year1Total + year2Total + year3Total,
      breakEvenHours: econ.breakEvenOperatingHoursPerMonth,
    };
  }, [sku.cu, regionId, currencyCode, billingMode, operatingHours, oneLakeTb, proLicenses, annualGrowthPct]);

  return (
    <div className="min-h-screen bg-[var(--color-canvas)] text-[var(--color-text-primary)]">
      <SEO
        title="Microsoft Fabric Total Cost of Ownership (TCO) Planner | Fabric Master"
        description="Model 3-year Microsoft Fabric Total Cost of Ownership across capacity compute, OneLake storage, Power BI creator licenses, and annual workload growth."
        keywords="Microsoft Fabric TCO calculator, Fabric 3 year cost forecast, OneLake storage cost"
        url="https://fabric.dattasable.com/tco"
      />
      <main id="main-content" className="max-w-6xl mx-auto px-4 sm:px-6 py-10 space-y-8">
        <header className="space-y-3 border-b border-[var(--color-border)] pb-6">
          <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[var(--color-accent-primary)]">
            <Calculator size={15} aria-hidden="true" />
            FINOPS STUDIO
          </div>
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight">
            Total Cost of Ownership &amp; 3-Year Forecast
          </h1>
          <p className="text-[var(--color-text-secondary)] max-w-3xl">
            Combine Fabric capacity compute, OneLake storage, Power BI creator licensing, and projected workload growth into an explainable 3-year TCO estimate.
          </p>
        </header>

        <div className="grid gap-6 lg:grid-cols-12">
          <section className="lg:col-span-5 rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-6 space-y-4">
            <h2 className="text-lg font-semibold">Cost Drivers &amp; Assumptions</h2>
            <div className="grid grid-cols-2 gap-3">
              <label className="text-xs font-medium space-y-1">
                <span>Capacity SKU</span>
                <select
                  value={skuSlug}
                  onChange={(e) => setSkuSlug(e.target.value)}
                  className="w-full rounded-lg border border-[var(--color-border)] bg-[var(--color-surface-elevated)] px-3 py-2 text-sm"
                >
                  {FABRIC_SKU_DATA.map((s) => (
                    <option key={s.slug} value={s.slug}>
                      {s.name} ({s.cu} CU)
                    </option>
                  ))}
                </select>
              </label>

              <label className="text-xs font-medium space-y-1">
                <span>Azure Region</span>
                <select
                  value={regionId}
                  onChange={(e) => setRegionId(e.target.value)}
                  className="w-full rounded-lg border border-[var(--color-border)] bg-[var(--color-surface-elevated)] px-3 py-2 text-sm"
                >
                  {Object.values(REGIONAL_PRICING_CATALOG).map((r) => (
                    <option key={r.id} value={r.id}>
                      {r.name}
                    </option>
                  ))}
                </select>
              </label>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <label className="text-xs font-medium space-y-1">
                <span>Display Currency</span>
                <select
                  value={currencyCode}
                  onChange={(e) => setCurrencyCode(e.target.value)}
                  className="w-full rounded-lg border border-[var(--color-border)] bg-[var(--color-surface-elevated)] px-3 py-2 text-sm"
                >
                  {Object.keys(SUPPORTED_CURRENCIES).map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              </label>

              <label className="text-xs font-medium space-y-1">
                <span>Commitment Model</span>
                <select
                  value={billingMode}
                  onChange={(e) => setBillingMode(e.target.value as "reserved" | "payg")}
                  className="w-full rounded-lg border border-[var(--color-border)] bg-[var(--color-surface-elevated)] px-3 py-2 text-sm"
                >
                  <option value="reserved">1-Year Reserved (~41% off)</option>
                  <option value="payg">Pay-As-You-Go (Hourly)</option>
                </select>
              </label>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <label className="text-xs font-medium space-y-1">
                <span>Monthly Operating Hours</span>
                <input
                  type="number"
                  min={1}
                  max={744}
                  value={operatingHours}
                  onChange={(e) => setOperatingHours(Math.max(1, Math.min(744, Number(e.target.value) || 0)))}
                  className="w-full rounded-lg border border-[var(--color-border)] bg-[var(--color-surface-elevated)] px-3 py-2 text-sm tabular-nums"
                />
              </label>

              <label className="text-xs font-medium space-y-1">
                <span>OneLake Storage (TB)</span>
                <input
                  type="number"
                  min={0}
                  max={10000}
                  value={oneLakeTb}
                  onChange={(e) => setOneLakeTb(Math.max(0, Number(e.target.value) || 0))}
                  className="w-full rounded-lg border border-[var(--color-border)] bg-[var(--color-surface-elevated)] px-3 py-2 text-sm tabular-nums"
                />
              </label>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <label className="text-xs font-medium space-y-1">
                <span>Power BI Pro Creators</span>
                <input
                  type="number"
                  min={0}
                  max={10000}
                  value={proLicenses}
                  onChange={(e) => setProLicenses(Math.max(0, Number(e.target.value) || 0))}
                  className="w-full rounded-lg border border-[var(--color-border)] bg-[var(--color-surface-elevated)] px-3 py-2 text-sm tabular-nums"
                />
              </label>

              <label className="text-xs font-medium space-y-1">
                <span>Annual Growth (%)</span>
                <input
                  type="number"
                  min={0}
                  max={150}
                  value={annualGrowthPct}
                  onChange={(e) => setAnnualGrowthPct(Math.max(0, Math.min(150, Number(e.target.value) || 0)))}
                  className="w-full rounded-lg border border-[var(--color-border)] bg-[var(--color-surface-elevated)] px-3 py-2 text-sm tabular-nums"
                />
              </label>
            </div>
          </section>

          <section className="lg:col-span-7 space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-5">
                <div className="text-xs text-[var(--color-text-muted)]">Estimated Monthly TCO (Year 1)</div>
                <div className="text-2xl font-bold tabular-nums mt-1">{curr.format(model.year1Monthly)}</div>
                <div className="text-xs text-[var(--color-text-secondary)] mt-1">
                  Compute + OneLake Storage + Creator Licenses
                </div>
              </div>
              <div className="rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-5">
                <div className="text-xs text-[var(--color-text-muted)]">3-Year Cumulative Forecast</div>
                <div className="text-2xl font-bold tabular-nums mt-1 text-[var(--color-accent-primary)]">
                  {curr.format(model.threeYearTotal)}
                </div>
                <div className="text-xs text-[var(--color-text-secondary)] mt-1">
                  Includes {annualGrowthPct}% annual compounding growth assumption
                </div>
              </div>
            </div>

            <div className="rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-6 space-y-3">
              <h2 className="text-lg font-semibold">Monthly Cost Component Breakdown</h2>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between py-1.5 border-b border-[var(--color-border)]">
                  <span>Capacity Compute ({sku.name}, {billingMode === "reserved" ? "1Y RI" : "PAYG"})</span>
                  <span className="font-semibold tabular-nums">{curr.format(model.monthlyCompute)}</span>
                </div>
                <div className="flex justify-between py-1.5 border-b border-[var(--color-border)]">
                  <span>OneLake Storage ({oneLakeTb} TB @ ~$23.55/TB)</span>
                  <span className="font-semibold tabular-nums">{curr.format(model.monthlyStorage)}</span>
                </div>
                <div className="flex justify-between py-1.5 border-b border-[var(--color-border)]">
                  <span>Power BI Pro Creator Seats ({proLicenses} @ $14/user)</span>
                  <span className="font-semibold tabular-nums">{curr.format(model.monthlyLicensing)}</span>
                </div>
                <div className="flex justify-between pt-2 font-semibold">
                  <span>Year 1 / Year 2 / Year 3 Annual Totals</span>
                  <span className="tabular-nums text-right">
                    {curr.format(model.year1Total)} · {curr.format(model.year2Total)} · {curr.format(model.year3Total)}
                  </span>
                </div>
              </div>
              <p className="text-xs text-[var(--color-text-muted)] pt-2">
                Planning estimates only (not a Microsoft quote). Storage and per-user license rates vary by region and Enterprise Agreement. See{" "}
                <Link to="/methodology" className="text-[var(--color-accent-primary)] underline">
                  Methodology &amp; Pricing Sources
                </Link>
                .
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              <Link
                to="/cost-calculator"
                className="inline-flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-medium bg-[var(--color-action)] text-[var(--color-action-text)]"
              >
                Open Cost Calculator <ArrowRight size={14} />
              </Link>
              <Link
                to="/reserved-savings"
                className="inline-flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-medium border border-[var(--color-border)] bg-[var(--color-surface)]"
              >
                Reservation Break-Even ({model.breakEvenHours} hrs/mo)
              </Link>
            </div>
          </section>
        </div>
      </main>
      <Footer />
    </div>
  );
}
