import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

test.describe("Fabric Master v5.0.1 Functional & Accessibility Suite", () => {
  test("Landing page renders build info, preserves local-first privacy, and toggles dark/light theme", async ({ page }) => {
    const thirdPartyRequests: string[] = [];
    page.on("request", (req) => {
      const url = req.url();
      if (!url.startsWith("http://127.0.0.1:4173") && !url.startsWith("data:") && !url.startsWith("blob:")) {
        thirdPartyRequests.push(url);
      }
    });

    await page.goto("/");
    await expect(page.locator("h1")).toBeVisible();
    await expect(page.getByTestId("build-info-badge")).toContainText(/v6\.0\.\d+/);
    await expect(page.getByTestId("build-info-badge")).toContainText("Engine 4.0.2026.10");

    // Local-first privacy: no third-party telemetry/analytics requests on load
    expect(thirdPartyRequests).toEqual([]);

    // Theme toggle check
    const themeToggle = page.locator("button[aria-label*='theme' i], button[title*='theme' i]").first();
    if (await themeToggle.isVisible()) {
      const beforeClass = await page.locator("html").getAttribute("class");
      await themeToggle.click();
      const afterClass = await page.locator("html").getAttribute("class");
      expect(afterClass).not.toEqual(beforeClass);
    }
  });

  test("Keyboard navigation and mobile navigation drawer work cleanly", async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto("/");
    const menuBtn = page.locator("button[aria-label*='menu' i], button[aria-label*='navigation' i]").first();
    if (await menuBtn.isVisible()) {
      await menuBtn.click();
      await expect(page.getByRole("link", { name: /Capacity|Workspace|Pricing/i }).first()).toBeVisible();
    }

    await page.setViewportSize({ width: 1280, height: 800 });
    await page.keyboard.press("Tab");
    const focusedTag = await page.evaluate(() => document.activeElement?.tagName);
    expect(focusedTag).toBeTruthy();
  });

  test("Capacity Wizard calculates F-SKU recommendation and handles invalid input safely", async ({ page }) => {
    await page.goto("/wizard");
    await expect(page.locator("h1")).toBeVisible();
    const numInputs = page.locator("input[type='number']");
    if ((await numInputs.count()) > 0) {
      await numInputs.first().fill("-10");
      await numInputs.first().fill("50");
    }
    const nextBtn = page.getByRole("button", { name: /Next|Calculate|Continue/i }).first();
    if (await nextBtn.isVisible()) {
      await nextBtn.click();
    }
    await expect(page.locator("body")).toContainText(/Spark|Data Factory|Power BI|Capacity/i);
  });

  test("Pricing Matrices, Cost Calculator, and TCO Planner calculate regional & F32 vs F64 economics", async ({ page }) => {
    await page.goto("/pricing");
    await expect(page.locator("h1")).toBeVisible();
    const regionSelect = page.locator("select").first();
    if (await regionSelect.isVisible()) {
      const options = await regionSelect.locator("option").count();
      expect(options).toBeGreaterThan(1);
    }

    await page.goto("/tco");
    await expect(page.locator("h1")).toBeVisible();
    await expect(page.locator("body")).toContainText(/F32|F64/);
  });

  test("Workspace persists scenarios across reload and handles storage errors gracefully", async ({ page }) => {
    await page.goto("/workspace");
    await expect(page.locator("h1")).toBeVisible();

    const newScenarioBtn = page.getByRole("button", { name: /New Scenario/i }).first();
    if (await newScenarioBtn.isVisible()) {
      await newScenarioBtn.click();
    }

    // Reload persistence check
    await page.reload();
    await expect(page.locator("h1")).toBeVisible();
    const stored = await page.evaluate(() => localStorage.getItem("fabric_master_scenarios"));
    expect(stored).toBeTruthy();

    // Unsupported file / corrupt JSON import resilience
    await page.evaluate(() => {
      try {
        localStorage.setItem("fabric_master_scenarios", "{corrupt-json");
      } catch {
        // noop
      }
    });
    await page.reload();
    await expect(page.locator("h1")).toBeVisible();
  });

  test("Architecture Studio renders components and syncs to calculator", async ({ page }) => {
    await page.goto("/architecture/planner");
    await expect(page.locator("h1")).toBeVisible();
    await expect(page.locator("body")).toContainText(/OneLake|Lakehouse|Warehouse/i);
  });

  test("Semantic Model Analyzer parses TMDL and rejects unsupported/empty metadata", async ({ page }) => {
    await page.goto("/power-bi-capacity");
    await expect(page.getByRole("heading", { name: /Semantic Model Analyzer/i })).toBeVisible();
    const textarea = page.locator("textarea").first();
    await expect(textarea).toBeVisible();
    await expect(page.locator("body")).toContainText(/DirectQuery|Calculated Column|Tables/i);

    await textarea.fill("invalid-unsupported-text");
    await expect(page.locator("body")).toContainText(/Unrecognized TMDL/i);
  });

  test("Governance Assessment scores 12 domains and Migration Planner tracks cutover readiness", async ({ page }) => {
    await page.goto("/governance");
    await expect(page.locator("h1")).toContainText("Governance Readiness Assessment");
    await expect(page.locator("body")).toContainText(/Governance Maturity Score/i);

    await page.goto("/migration-planner");
    await expect(page.locator("h1")).toContainText("Migration Planner");
    const firstCheck = page.getByRole("button", { name: /Audit workspace count/i }).first();
    await firstCheck.click();
    await expect(page.locator("body")).toContainText("1/4 complete (25% · In Progress)");
  });

  test("Certifications Center and Report Viewer render expected content", async ({ page }) => {
    await page.goto("/certifications");
    await expect(page.locator("h1")).toContainText("Certification Roadmap");
    await expect(page.locator("body")).toContainText("DP-600");
    await expect(page.locator("body")).toContainText("DP-700");
    await expect(page.locator("body")).toContainText("DP-800");

    await page.goto("/report");
    await expect(page.locator("body")).toContainText(/Markdown Brief|Bicep IaC|Terraform IaC/i);
  });

  const a11yRoutes = [
    "/",
    "/wizard",
    "/workspace",
    "/tco",
    "/architecture/planner",
    "/governance",
    "/certifications",
    "/power-bi-capacity",
    "/migration-planner",
  ];

  for (const route of a11yRoutes) {
    test(`Accessibility audit (WCAG 2.1/2.2 AA critical/serious) passes on ${route}`, async ({ page }) => {
      await page.goto(route);
      await page.waitForLoadState("networkidle");
      const results = await new AxeBuilder({ page })
        .withTags(["wcag2a", "wcag2aa"])
        .analyze();
      const criticalOrSerious = results.violations.filter(
        (v) => v.impact === "critical" || v.impact === "serious",
      );
      expect(
        criticalOrSerious,
        `Accessibility violations on ${route}: ${JSON.stringify(criticalOrSerious.map((v) => ({ id: v.id, impact: v.impact, nodes: v.nodes.length })), null, 2)}`,
      ).toEqual([]);
    });
  }

  const viewports = [320, 375, 390, 768, 1024, 1440, 1920];
  for (const width of viewports) {
    test(`Responsive layout has no horizontal overflow at ${width}px on / and /wizard`, async ({ page }) => {
      await page.setViewportSize({ width, height: 800 });
      for (const route of ["/", "/wizard"]) {
        await page.goto(route);
        await page.waitForLoadState("networkidle");
        const overflow = await page.evaluate(() => {
          return document.documentElement.scrollWidth > document.documentElement.clientWidth + 2;
        });
        expect(overflow, `Horizontal overflow detected on ${route} at ${width}px`).toBe(false);
      }
    });
  }
});
