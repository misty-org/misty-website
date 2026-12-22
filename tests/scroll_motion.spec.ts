import { expect, test } from "@playwright/test";

test.use({ reducedMotion: "no-preference" });

test("the hero centers its headline above the Misty screenshot", async ({ page }, info) => {
  test.skip(info.project.name === 'mobile-chromium', 'Desktop hero layout');
  for (const viewport of [{ width: 1440, height: 900 }, { width: 1024, height: 720 }]) {
    await page.setViewportSize(viewport);
    await page.goto('/');
    await page.evaluate(() => document.fonts.ready);
    const copy = (await page.locator('.mist-hero-copy').boundingBox())!;
    const window = (await page.locator('.mist-hero-screenshot').boundingBox())!;
    await expect(page.locator('.mist-hero h1')).toHaveCSS('text-align', 'center');
    await expect(page.locator('.mist-hero h1')).toHaveCSS('color', 'rgb(247, 247, 248)');
    expect(window.y).toBeGreaterThanOrEqual(copy.y + copy.height - 1);
    expect(window.y).toBeLessThan(viewport.height);
    const pageWidth = await page.evaluate(() => document.body.clientWidth);
    for (const box of [copy, window]) expect(Math.abs(box.x + box.width / 2 - pageWidth / 2)).toBeLessThan(2);
  }
});

async function sceneAt(page: import("@playwright/test").Page, step: number) {
  await page.locator('.mist-zoom-track').evaluate((track, at) => {
    const stage = track.firstElementChild as HTMLElement;
    const pinTop = parseFloat(getComputedStyle(stage).top);
    scrollTo(0, track.getBoundingClientRect().top + scrollY - pinTop + at * Number((track as HTMLElement).dataset.step));
  }, step);
}

test("the bento pins and steps: zoom into a tile, one screenshot per step, then back out", async ({ page }, info) => {
  test.skip(info.project.name === 'mobile-chromium', 'The scene only pins on wide screens');
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('/');
  const track = page.locator('.mist-zoom-track');
  const view = page.locator('.mist-zoom-view[data-shown]');
  await expect(page.locator('#highlights .mist-tile')).toHaveCount(4);
  await expect(track).toHaveAttribute('data-pinned', 'true');
  const scale = () => page.locator('#highlights .mist-tile').first().evaluate(el => new DOMMatrix(getComputedStyle(el).transform).a);
  const stageTop = () => page.locator('.mist-zoom-stage').evaluate(el => Math.round(el.getBoundingClientRect().top));
  await sceneAt(page, 0);
  await expect.poll(scale).toBe(1);
  await expect(view).toHaveCount(0);
  const pinned = await stageTop();
  await sceneAt(page, 1);
  await expect(view).toHaveAttribute('data-expanded', '');
  expect(await stageTop()).toBe(pinned);
  const frame = (await page.locator('.mist-zoom-frame').boundingBox())!, open = (await view.boundingBox())!;
  for (const key of ['x', 'y', 'width', 'height'] as const) expect(Math.abs(open[key] - frame[key])).toBeLessThan(1);
  const tabs = view.locator('.mist-zoom-tabs button');
  await expect(tabs.nth(0)).toHaveAttribute('aria-pressed', 'true');
  await sceneAt(page, 2);
  await expect(tabs.nth(1)).toHaveAttribute('aria-pressed', 'true');
  await expect.poll(() => view.locator('.mist-zoom-shot').nth(1).evaluate(el => new DOMMatrix(getComputedStyle(el).transform).f)).toBe(0);
  await tabs.nth(2).click();
  await expect(tabs.nth(2)).toHaveAttribute('aria-pressed', 'true');
  await sceneAt(page, 4);
  await expect.poll(scale).toBe(1);
  await expect(view).toHaveCount(0);
  await sceneAt(page, 5);
  await expect(page.locator('.mist-zoom-view').nth(1)).toHaveAttribute('data-expanded', '');
  await track.evaluate(el => scrollTo(0, el.getBoundingClientRect().top + scrollY + el.offsetHeight));
  await expect.poll(scale).toBe(1);
  await expect(view).toHaveCount(0);
});

test("a jump across several steps (the scrollbar) goes straight to where it lands, with one zoom", async ({ page }, info) => {
  test.skip(info.project.name === 'mobile-chromium', 'The scene only pins on wide screens');
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('/');
  await expect(page.locator('.mist-zoom-track')).toHaveAttribute('data-pinned', 'true');
  await sceneAt(page, 0);
  await page.evaluate(() => {
    const seen = ((window as unknown as { seen: number[] }).seen = []);
    document.querySelectorAll('.mist-zoom-view').forEach((view, index) => new MutationObserver(() => {
      if (view.hasAttribute('data-shown')) seen.push(index);
    }).observe(view, { attributes: true, attributeFilter: ['data-shown'] }));
  });
  await sceneAt(page, 7);
  const second = page.locator('.mist-zoom-view').nth(1);
  await expect(second).toHaveAttribute('data-expanded', '');
  await expect(second.locator('.mist-zoom-tabs button').nth(2)).toHaveAttribute('aria-pressed', 'true');
  expect(await page.evaluate(() => [...new Set((window as unknown as { seen: number[] }).seen)])).toEqual([1]);
});

test("one scroll gesture moves one step, however big; at the end the page scrolls on", async ({ page }, info) => {
  test.skip(info.project.name === 'mobile-chromium', 'The scene only pins on wide screens');
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('/');
  const track = page.locator('.mist-zoom-track');
  await expect(track).toHaveAttribute('data-pinned', 'true');
  const step = Number(await track.getAttribute('data-step'));
  const origin = await track.evaluate(el => el.getBoundingClientRect().top + scrollY - parseFloat(getComputedStyle(el.firstElementChild!).top));
  const at = async () => Math.round((await page.evaluate(() => scrollY) - origin) / step);
  await sceneAt(page, 0);
  await page.mouse.move(720, 450);
  for (const delta of [30, 80, 140, 160, 120, 80, 50, 30, 15, 8, 4]) await page.mouse.wheel(0, delta);
  await expect.poll(at).toBe(1);
  await expect(page.locator('.mist-zoom-view').first()).toHaveAttribute('data-expanded', '');
  for (const expected of [2, 3]) {
    await page.waitForTimeout(450);
    await page.mouse.wheel(0, 120);
    await expect.poll(at).toBe(expected);
  }
  await page.waitForTimeout(450);
  await page.mouse.wheel(0, -120);
  await expect.poll(at).toBe(2);
  await track.evaluate((el, last) => scrollTo(0, el.getBoundingClientRect().top + scrollY - parseFloat(getComputedStyle(el.firstElementChild!).top) + last), 18 * step);
  await page.waitForTimeout(450);
  const end = await page.evaluate(() => scrollY);
  await page.mouse.wheel(0, 300);
  await expect.poll(() => page.evaluate(() => scrollY)).toBeGreaterThan(end + 200);
});

test("a card expands from its tile without moving any tile, and never past the bento's edges", async ({ page }, info) => {
  test.skip(info.project.name === 'mobile-chromium', 'The scene only pins on wide screens');
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('/');
  await expect(page.locator('.mist-zoom-track')).toHaveAttribute('data-pinned', 'true');
  const frame = page.locator('.mist-zoom-frame');
  for (const [tile, step, neighbor] of [[0, 1, 1], [2, 9, 3]] as const) {
    await sceneAt(page, step - 1);
    await page.waitForTimeout(900);
    const neighborBox = async () => {
      const { x, y, width, height } = (await page.locator('#highlights .mist-tile').nth(neighbor).boundingBox())!;
      return [x, y, width, height].map(Math.round);
    };
    const still = await neighborBox();
    await sceneAt(page, step);
    for (let i = 0; i < 12; i++) {
      expect(await neighborBox()).toEqual(still);
      const bounds = (await frame.boundingBox())!, box = (await page.locator('#highlights .mist-tile').nth(tile).boundingBox())!;
      expect(box.x).toBeGreaterThanOrEqual(bounds.x - 1);
      expect(box.y).toBeGreaterThanOrEqual(bounds.y - 1);
      expect(box.x + box.width).toBeLessThanOrEqual(bounds.x + bounds.width + 1);
      expect(box.y + box.height).toBeLessThanOrEqual(bounds.y + bounds.height + 1);
      await page.waitForTimeout(60);
    }
    await expect(page.locator('.mist-zoom-view').nth(tile)).toHaveAttribute('data-expanded', '');
  }
});

test("gestures coming much faster than the animations let the page scroll freely, then stepping resumes", async ({ page }, info) => {
  test.skip(info.project.name === 'mobile-chromium', 'The scene only pins on wide screens');
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('/');
  const track = page.locator('.mist-zoom-track');
  await expect(track).toHaveAttribute('data-pinned', 'true');
  const step = Number(await track.getAttribute('data-step'));
  const origin = await track.evaluate(el => el.getBoundingClientRect().top + scrollY - parseFloat(getComputedStyle(el.firstElementChild!).top));
  const at = async () => (await page.evaluate(() => scrollY) - origin) / step;
  await sceneAt(page, 0);
  await page.mouse.move(720, 450);
  for (let i = 0; i < 4; i++) {
    await page.mouse.wheel(0, 600);
    await page.waitForTimeout(40);
  }
  await expect.poll(at).toBeGreaterThan(5);
  await page.waitForTimeout(500);
  const before = Math.round(await at());
  await page.mouse.wheel(0, 600);
  await expect.poll(async () => Math.round(await at())).toBe(before + 1);
});

test("on phones the bento is a plain grid that scrolls with the page", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');
  await expect(page.locator('.mist-zoom-track')).not.toHaveAttribute('data-pinned', 'true');
  await expect(page.locator('.mist-zoom-view')).toHaveCount(0);
  await expect(page.locator('#highlights .mist-tile')).toHaveCount(4);
});

test("reduced motion keeps every image visible and still", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');
  await expect(page.locator('.mist-hero-screenshot')).toHaveCSS('transform', 'none');
  await expect(page.locator('.mist-device-badge, .mist-device-wait')).toHaveCount(0);
});
