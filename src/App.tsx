/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */
import React, { lazy, Suspense, useEffect } from "react";
import {
  BrowserRouter as Router,
  MemoryRouter,
  Routes,
  Route,
} from "react-router-dom";
import { HelmetProvider } from "react-helmet-async";
import { I18nextProvider, useTranslation } from "react-i18next";
import type { i18n as I18nInstance } from "i18next";
import { languageInfo, parseLocalizedPath } from "./lib/localization";
import { LocaleSEO } from "./components/LocaleSEO";
import { WizardProvider } from "./context/WizardContext";
import { ThemeProvider } from "./context/ThemeContext";
import { Layout } from "./components/Layout";
const Landing = lazy(() => import("./pages/Landing").then((page) => ({ default: page.Landing })));
const Wizard = lazy(() => import("./pages/Wizard").then((page) => ({ default: page.Wizard })));
const Dashboard = lazy(() => import("./pages/Dashboard").then((page) => ({ default: page.Dashboard })));
const PricingMatrices = lazy(() => import("./pages/PricingMatrices").then((page) => ({ default: page.PricingMatrices })));
const Documentation = lazy(() => import("./pages/Documentation").then((page) => ({ default: page.Documentation })));
const ArticlePage = lazy(() => import("./pages/ArticlePage").then((page) => ({ default: page.ArticlePage })));
const BlogIndex = lazy(() => import("./pages/BlogIndex").then((page) => ({ default: page.BlogIndex })));
const BlogPostPage = lazy(() => import("./pages/BlogPostPage").then((page) => ({ default: page.BlogPostPage })));
const About = lazy(() => import("./pages/About").then((page) => ({ default: page.About })));
const CostCalculator = lazy(() => import("./pages/CostCalculator").then((page) => ({ default: page.CostCalculator })));
const ReservedSavings = lazy(() => import("./pages/ReservedSavings").then((page) => ({ default: page.ReservedSavings })));
const SparkEstimator = lazy(() => import("./pages/SparkEstimator").then((page) => ({ default: page.SparkEstimator })));
const PowerBICapacity = lazy(() => import("./pages/PowerBICapacity").then((page) => ({ default: page.PowerBICapacity })));
const FskuComparisons = lazy(() => import("./pages/FskuComparisons").then((page) => ({ default: page.FskuComparisons })));
const FskuDetailPage = lazy(() => import("./pages/FskuDetailPage").then((page) => ({ default: page.FskuDetailPage })));
const SkuComparisonDetail = lazy(() => import("./pages/SkuComparisonDetail").then((page) => ({ default: page.SkuComparisonDetail })));
const Labs = lazy(() => import("./pages/Labs").then((page) => ({ default: page.Labs })));
const Report = lazy(() => import("./pages/Report").then((page) => ({ default: page.Report })));
const Terms = lazy(() => import("./pages/Terms").then((page) => ({ default: page.Terms })));
const Privacy = lazy(() => import("./pages/Privacy").then((page) => ({ default: page.Privacy })));
const ArchitecturePlanner = lazy(() => import("./pages/ArchitecturePlanner").then((page) => ({ default: page.ArchitecturePlanner })));
const OneLakeVisualizer = lazy(() => import("./pages/OneLakeVisualizer").then((page) => ({ default: page.OneLakeVisualizer })));
const AIAdvisor = lazy(() => import("./pages/AIAdvisor").then((page) => ({ default: page.AIAdvisor })));
const ResourcesOpenSource = lazy(() => import("./pages/ResourcesOpenSource").then((page) => ({ default: page.ResourcesOpenSource })));
const Workspace = lazy(() => import("./pages/Workspace").then((page) => ({ default: page.Workspace })));
const Observability = lazy(() => import("./pages/Observability").then((page) => ({ default: page.Observability })));

function RouteLoading() {
  return (
    <div className="route-loading" role="status" aria-label="Loading page">
      <span className="route-loading-spinner" aria-hidden="true" />
      <span className="sr-only">Loading page</span>
    </div>
  );
}

function RouteContainer({
  initialPath,
  children,
}: {
  initialPath?: string;
  children: React.ReactNode;
}) {
  const path =
    initialPath ||
    (typeof window === "undefined" ? "/" : window.location.pathname);
  const { basename } = parseLocalizedPath(path);
  return initialPath ? (
    <MemoryRouter basename={basename || "/"} initialEntries={[initialPath]}>
      {children}
    </MemoryRouter>
  ) : (
    <Router basename={basename || "/"}>{children}</Router>
  );
}

interface AppProps {
  initialPath?: string;
  helmetContext?: any;
  translationInstance: I18nInstance;
}
export default function App(props: AppProps) {
  return (
    <I18nextProvider i18n={props.translationInstance}>
      <Application {...props} />
    </I18nextProvider>
  );
}
function Application({ initialPath, helmetContext }: AppProps) {
  const { i18n } = useTranslation();

  useEffect(() => {
    document.documentElement.lang = languageInfo(i18n.language).tag;
  }, [i18n.language]);

  return (
    <HelmetProvider context={helmetContext}>
      <ThemeProvider>
        <WizardProvider>
          <RouteContainer initialPath={initialPath}>
            <Layout>
              <Suspense fallback={<RouteLoading />}>
                <Routes>
                  <Route path="/" element={<Landing />} />
                  <Route path="/wizard" element={<Wizard />} />
                  <Route path="/results" element={<Dashboard />} />
                  <Route path="/pricing" element={<PricingMatrices />} />
                  <Route path="/cost-calculator" element={<CostCalculator />} />
                  <Route path="/reserved-savings" element={<ReservedSavings />} />
                  <Route path="/spark-estimator" element={<SparkEstimator />} />
                  <Route path="/power-bi-capacity" element={<PowerBICapacity />} />
                  <Route path="/fsku-comparisons" element={<FskuComparisons />} />
                  <Route path="/fsku/:sku" element={<FskuDetailPage />} />
                  <Route path="/compare/:pair" element={<SkuComparisonDetail />} />
                  <Route path="/docs" element={<Documentation />} />
                  <Route path="/docs/:articleId" element={<ArticlePage />} />
                  <Route path="/blog" element={<BlogIndex />} />
                  <Route path="/blog/:slug" element={<BlogPostPage />} />
                  <Route path="/labs" element={<Labs />} />
                  <Route path="/about" element={<About />} />
                  <Route path="/report" element={<Report />} />
                  <Route path="/terms" element={<Terms />} />
                  <Route path="/privacy" element={<Privacy />} />
                  <Route path="/architecture/planner" element={<ArchitecturePlanner />} />
                  <Route path="/architecture/onelake" element={<OneLakeVisualizer />} />
                  <Route path="/ai-advisor" element={<AIAdvisor />} />
                  <Route path="/resources/open-source" element={<ResourcesOpenSource />} />
                  <Route path="/workspace" element={<Workspace />} />
                  <Route path="/observability" element={<Observability />} />
                </Routes>
              </Suspense>
            </Layout>
            <LocaleSEO />
          </RouteContainer>
        </WizardProvider>
      </ThemeProvider>
    </HelmetProvider>
  );
}
