/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */
import React, { lazy, Suspense } from "react";
import {
  BrowserRouter as Router,
  MemoryRouter,
  Routes,
  Route,
} from "react-router-dom";
import { HelmetProvider } from "react-helmet-async";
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
const Methodology = lazy(() => import("./pages/Methodology").then((page) => ({ default: page.Methodology })));
const Glossary = lazy(() => import("./pages/Glossary").then((page) => ({ default: page.Glossary })));
const TcoPlanner = lazy(() => import("./pages/TcoPlanner").then((page) => ({ default: page.TcoPlanner })));
const MigrationPlanner = lazy(() => import("./pages/MigrationPlanner").then((page) => ({ default: page.MigrationPlanner })));
const ChangelogPage = lazy(() => import("./pages/ChangelogPage").then((page) => ({ default: page.ChangelogPage })));
const RoadmapPage = lazy(() => import("./pages/RoadmapPage").then((page) => ({ default: page.RoadmapPage })));
const PublicationsHub = lazy(() => import("./pages/PublicationsHub").then((page) => ({ default: page.PublicationsHub })));
const PublicationCompanion = lazy(() => import("./pages/PublicationCompanion").then((page) => ({ default: page.PublicationCompanion })));
const CommunityHub = lazy(() => import("./pages/CommunityHub").then((page) => ({ default: page.CommunityHub })));
const CommunityDiscussions = lazy(() => import("./pages/CommunityDiscussions").then((page) => ({ default: page.CommunityDiscussions })));
const CommunitySolutions = lazy(() => import("./pages/CommunitySolutions").then((page) => ({ default: page.CommunitySolutions })));
const AuthorProfile = lazy(() => import("./pages/AuthorProfile").then((page) => ({ default: page.AuthorProfile })));
const GovernanceAssessment = lazy(() => import("./pages/GovernanceAssessment").then((page) => ({ default: page.GovernanceAssessment })));
const Certifications = lazy(() => import("./pages/Certifications").then((page) => ({ default: page.Certifications })));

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
  return initialPath ? (
    <MemoryRouter initialEntries={[initialPath]}>
      {children}
    </MemoryRouter>
  ) : (
    <Router>{children}</Router>
  );
}

interface AppProps {
  initialPath?: string;
  helmetContext?: any;
}
export default function App(props: AppProps) {
  return <Application {...props} />;
}
function Application({ initialPath, helmetContext }: AppProps) {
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
                  <Route path="/methodology" element={<Methodology />} />
                  <Route path="/glossary" element={<Glossary />} />
                  <Route path="/tco" element={<TcoPlanner />} />
                  <Route path="/migration-planner" element={<MigrationPlanner />} />
                  <Route path="/changelog" element={<ChangelogPage />} />
                  <Route path="/roadmap" element={<RoadmapPage />} />
                  <Route path="/publications" element={<PublicationsHub />} />
                  <Route path="/publications/fabric-iq-semantic-models-ai-agents-mcp" element={<PublicationCompanion />} />
                  <Route path="/community" element={<CommunityHub />} />
                  <Route path="/community/discussions" element={<CommunityDiscussions />} />
                  <Route path="/community/solutions" element={<CommunitySolutions />} />
                  <Route path="/authors/datta-sable" element={<AuthorProfile />} />
                  <Route path="/governance" element={<GovernanceAssessment />} />
                  <Route path="/certifications" element={<Certifications />} />
                </Routes>
              </Suspense>
            </Layout>
          </RouteContainer>
        </WizardProvider>
      </ThemeProvider>
    </HelmetProvider>
  );
}
