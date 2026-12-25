import { expect, test } from "@playwright/test";

test.beforeEach(async ({ page }) => {
  await page.route("https://api.github.com/**", (route) =>
    route.fulfill({ status: 200, contentType: "application/json", body: "[]" }),
  );
});

test("the homepage ends with a call to download", async ({ page }, info) => {
  await page.goto("/");
  const section = page.locator("#download");
  await section.scrollIntoViewIfNeeded();
  await expect(section.getByRole("heading", { level: 2, name: "Give your agents a better place to work" })).toBeInViewport();
  const button = info.project.name === "mobile-chromium"
    ? section.getByRole("link", { name: "Download Misty" })
    : section.getByRole("link", { name: /^Download (Misty|for macOS|for Windows)$/ });
  await expect(button).toBeVisible();
  await expect(section.getByRole("link")).toHaveCount(1);
});

test("/download is its own page for macOS and Windows, and /self-hosting goes to the docs", async ({ page }) => {
  await page.goto("/self-hosting");
  await expect(page).toHaveURL(/\/docs\/self-hosting(\/|$)/);
  await expect(page.locator(".mist-hero")).toHaveCount(0);

  await page.goto("/download");
  await expect(page).toHaveTitle(/^Download Misty/);
  await expect(page.getByRole("heading", { level: 1, name: "Download" })).toBeVisible();
  await expect(page.getByRole("heading", { level: 3, name: "macOS" })).toBeVisible();
  await expect(page.getByRole("heading", { level: 3, name: "Windows" })).toBeVisible();
  await expect(page.getByText("Linux")).toHaveCount(0);
});

test("the navbar opens the download page and the logo goes back to the top of home", async ({ page }, info) => {
  test.skip(info.project.name === "mobile-chromium", "Desktop navigation");
  await page.goto("/");
  const nav = page.getByRole("navigation", { name: "Primary navigation" });

  await nav.getByRole("link", { name: "Download" }).click();
  await expect(page).toHaveURL(/\/download$/);
  await expect(page.getByRole("heading", { level: 1, name: "Download" })).toBeVisible();

  await nav.getByRole("link", { name: "Misty home" }).click();
  await expect(page).toHaveURL(/\/$/);
  await expect(page.locator(".mist-hero")).toBeVisible();
  await expect.poll(() => page.evaluate(() => scrollY)).toBe(0);
});
