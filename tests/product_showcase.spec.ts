import { expect, test } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

test.beforeEach(async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  await page.evaluate(() => document.fonts.ready);
});

test("the homepage tells its story, then answers questions", async ({ page }) => {
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("The space for humans and agents");
  await expect(page.locator(".agent-logos h2")).toHaveText(["Works with your favorite agents"]);
  await expect(page.locator(".bento-title")).toHaveText([
    "Control multiple agents on all your devices", "Bots help you orchestrate your agents automatically",
    "You and your agents use the same tools", "Work doesn’t have to be solo",
  ]);
  await expect(page.locator("#tools .tools-list > li > h3")).toHaveText(["Browser", "Changes", "Files", "Terminal", "Simulator", "Background tasks", "Automations"]);
  await expect(page.locator("#spaces .sp-list > li > h3")).toHaveText(["Chat & Calls", "Tasks", "Calendar", "Memory", "Library"]);
  await expect(page.locator(".dev-frame")).toHaveCount(1);
  await expect(page.locator(".bot-window")).toHaveCount(1);
  await expect(page.locator(".mist-feature-label")).toHaveCount(0);
  await expect(page.getByRole("heading", { name: "Give your agents a better place to work" })).toBeVisible();
  const order = await page.locator(".mist-home [id]").evaluateAll((nodes) => nodes.map((node) => node.id));
  expect(order.indexOf("features")).toBeLessThan(order.indexOf("faq"));
  await expect(page.locator("#faq + #download")).toHaveCount(1);
  await expect(page.locator(".mist-faq-list").getByRole("button", { expanded: false })).toHaveCount(8);
});

test("the homepage stays dark and accessible for either system appearance", async ({ page }) => {
  for (const theme of ["light", "dark"]) {
    await page.emulateMedia({ colorScheme: theme as "light" | "dark" });
    await expect(page.locator("html")).toHaveClass("dark");
    const results = await new AxeBuilder({ page }).include(".mist-home").withTags(["wcag2a", "wcag2aa"]).analyze();
    expect(results.violations.map(({ id, nodes }) => ({ id, targets: nodes.map(node => node.target) }))).toEqual([]);
  }
});
