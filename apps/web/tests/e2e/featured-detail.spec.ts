import { expect, test } from "@playwright/test";

const route = "/villas/preview-featured";

test("R14 has nine scenes, a distinct static hero and one contact identity", async ({ page }) => {
  await page.goto(route);
  await expect(page.locator("[data-villa-scene]")).toHaveCount(9);
  await expect(page.locator("h1")).toHaveCount(1);
  await expect(page.locator("video")).toHaveCount(0);
  await expect(page.locator("[data-gallery-variant=detail]")).toHaveCount(1);
  for (const link of await page.locator("[data-detail-inquiry]").all()) {
    const url = new URL((await link.getAttribute("href"))!);
    expect(url.origin).toBe("https://wa.me");
    expect(url.pathname).toBe("/972584429998");
    expect(url.searchParams.get("text")).toContain("الفيلا المميزة");
  }
  await page.locator('[data-villa-scene="A01"] a[href="#inquiry"]').click();
  await expect(page).toHaveURL(/#inquiry$/);
  await expect(page.locator("#inquiry")).toBeVisible();
});

test("R14 connects the collection and featured detail without invented production slugs", async ({ page }) => {
  await page.goto("/villas#collection-featured");
  await page.locator("#collection-featured").getByRole("link", { name: "اكتشف الفيلا" }).click();
  await expect(page).toHaveURL(new RegExp(route + "$"));
  await page.goBack();
  await expect(page).toHaveURL(/\/villas#collection-featured$/);
});

test("R14 shared gallery changes photograph and restores focus after expanded view", async ({ page }) => {
  await page.goto(route + "#gallery");
  const gallery = page.locator("[data-gallery-variant=detail]");
  await expect(gallery).toHaveAttribute("data-gallery-enhanced", "true");
  const next = gallery.getByRole("button", { name: "الصورة التالية" });
  await next.click();
  await expect(gallery).toHaveAttribute("data-gallery-index", "1");
  const trigger = gallery.getByRole("link", { name: "عرض الصورة بحجم أكبر" });
  await trigger.click();
  await expect(page.getByRole("dialog")).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(page.getByRole("dialog")).not.toBeVisible();
  await expect(trigger).toBeFocused();
});

for (const width of [320, 390, 768, 1440]) {
  test(`R14 layout at ${width}px and enlarged text`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto(route);
    for (const fontSize of ["16px", "32px"]) {
      await page.locator("html").evaluate((el, size) => { el.style.fontSize = size; }, fontSize);
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1)).toBe(true);
    }
    await expect(page.locator("h1")).toBeVisible();
  });
}

test("R14 private photo derivatives load and no-JS links work", async ({ browser }) => {
  const context = await browser.newContext({ javaScriptEnabled: false, viewport: { width: 390, height: 844 } });
  try {
    const page = await context.newPage();
    await page.goto(route);
    for (const img of await page.locator("[data-detail-image] img").all()) {
      await img.scrollIntoViewIfNeeded();
      await expect.poll(() => img.evaluate((el: HTMLImageElement) => el.complete && el.naturalWidth > 0)).toBe(true);
    }
    await expect(page.locator("[data-detail-inquiry]")).toHaveCount(2);
    await expect(page.locator("#gallery a[href*='-expanded.webp']")).toHaveCount(5);
  } finally {
    await context.close();
  }
});
