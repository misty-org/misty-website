import { expect, test } from "@playwright/test";

test.beforeEach(async ({ page }, info) => {
  test.skip(info.project.name !== "mobile-chromium", "Phone interactions");
  await page.route("https://api.github.com/**", (route) =>
    route.fulfill({ status: 200, contentType: "application/json", body: "[]" }),
  );
  await page.goto("/");
});

test("the full homepage fits phone widths", async ({ page }) => {
  for (const width of [320, 390, 768]) {
    await page.setViewportSize({ width, height: 844 });
    for (const section of await page.locator(".mist-home section[data-mist-scene]").all()) {
      await section.scrollIntoViewIfNeeded();
      await expect(section.getByRole("heading").first()).toBeVisible();
    }
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  }
});

test("phone visitors have a download CTA and the feature sections", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await expect(page.locator(".mist-hero").getByRole("link", { name: "Download Misty" })).toHaveAttribute("href", "/download");
  await page.locator(".bot-window").scrollIntoViewIfNeeded();
  await expect(page.locator(".dev-frame")).toBeVisible();
  await expect(page.locator(".bot-window")).toBeVisible();
  await expect(page.locator(".sp-pane")).toHaveCount(5);
});
