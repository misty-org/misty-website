import { expect, test } from "@playwright/test";

test.use({ reducedMotion: "no-preference" });

test("the hero centers its headline above the Misty recording", async ({ page }, info) => {
  test.skip(info.project.name === 'mobile-chromium', 'Desktop hero layout');
  for (const viewport of [{ width: 1440, height: 900 }, { width: 1024, height: 720 }]) {
    await page.setViewportSize(viewport);
    await page.goto('/');
    await page.evaluate(() => document.fonts.ready);
    const copy = (await page.locator('.mist-hero-copy').boundingBox())!;
    const window = (await page.locator('.hero-video').boundingBox())!;
    await expect(page.locator('.mist-hero h1')).toHaveCSS('text-align', 'center');
    await expect(page.locator('.mist-hero h1')).toHaveCSS('color', 'rgb(247, 247, 248)');
    expect(window.y).toBeGreaterThanOrEqual(copy.y + copy.height - 1);
    expect(window.y).toBeLessThan(viewport.height);
    const pageWidth = await page.evaluate(() => document.body.clientWidth);
    for (const box of [copy, window]) expect(Math.abs(box.x + box.width / 2 - pageWidth / 2)).toBeLessThan(2);
  }
});

test("reduced motion keeps every image visible and still", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');
  await expect(page.locator('.hero-video')).toHaveCSS('transform', 'none');
  await expect(page.locator('.mist-device-badge, .mist-device-wait')).toHaveCount(0);
});
