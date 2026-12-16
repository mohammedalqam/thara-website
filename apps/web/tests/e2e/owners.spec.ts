import { expect, test } from "@playwright/test";

test("R16 has eight preview scenes, without fabricated proof or submission", async ({ page }) => {
  await page.goto("/villas");
  await page.getByRole("link", { name: "خدمات الملاك", exact: true }).click();
  await expect(page).toHaveURL(/\/owners$/);
  await expect(page.locator("[data-owner-scene]")).toHaveCount(8);
  await expect(page.locator('[data-owner-scene="O04"]')).toHaveCount(0);
  await expect(page.locator("h1")).toHaveCount(1);
  await expect(page.locator("form, input, video")).toHaveCount(0);
  await page.locator('[data-owner-scene="O01"] a[href="#partner"]').click();
  await expect(page).toHaveURL(/#partner$/);
  await expect(page.locator("#partner")).toBeVisible();
  for (const link of await page.locator("[data-owner-inquiry]").all()) {
    const url = new URL((await link.getAttribute("href"))!);
    expect(url.origin).toBe("https://wa.me");
    expect(url.pathname).toBe("/972584429998");
    expect(url.searchParams.get("text")).toContain("صاحب فيلا");
    expect(await link.getAttribute("rel")).toContain("noopener");
  }
});

test("R16 FAQ has native keyboard interaction", async ({ page }) => {
  await page.goto("/owners");
  const first = page.locator('[data-owner-scene="O07"] summary').first();
  await first.focus();
  await page.keyboard.press("Enter");
  await expect(first.locator("..")).toHaveAttribute("open", "");
  await expect(first).toBeFocused();
  await page.keyboard.press("Space");
  await expect(first.locator("..")).not.toHaveAttribute("open", "");
});

for (const width of [320, 390, 768, 1440]) {
  test(`R16 layout at ${width}px with enlarged text`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto("/owners");
    for (const fontSize of ["16px", "32px"]) {
      await page.locator("html").evaluate((el, value) => { el.style.fontSize = value; }, fontSize);
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1)).toBe(true);
    }
    await expect(page.locator("h1")).toBeVisible();
    await expect(page.locator("#partner")).toBeVisible();
  });
}

test("R16 native CTA, images and FAQ work without JavaScript", async ({ browser }) => {
  const context = await browser.newContext({ javaScriptEnabled: false, viewport: { width: 390, height: 844 } });
  try {
    const page = await context.newPage();
    await page.goto("/owners");
    for (const img of await page.locator("[data-detail-image] img").all()) {
      await img.scrollIntoViewIfNeeded();
      await expect.poll(() => img.evaluate((el: HTMLImageElement) => el.complete && el.naturalWidth > 0)).toBe(true);
    }
    await expect(page.locator("[data-owner-inquiry]")).toHaveCount(2);
    await page.locator('[data-owner-scene="O07"] summary').first().click();
    await expect(page.locator('[data-owner-scene="O07"] details').first()).toHaveAttribute("open", "");
  } finally { await context.close(); }
});
