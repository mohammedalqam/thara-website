import { expect, test } from "@playwright/test";

const villas = [
  { key: "reef", name: "فيلا الريف", recipe: "horizon", prefix: "B" },
  { key: "anaqa", name: "فيلا الأناقة", recipe: "edge", prefix: "C-V" },
  { key: "hudoo", name: "فيلا الهدوء", recipe: "album", prefix: "D" },
] as const;

for (const villa of villas) {
  const route = `/villas/preview-${villa.key}`;
  test(`R15 ${villa.key}: route, nine scenes and scoped handoff`, async ({ page }) => {
    await page.goto(`/villas#collection-${villa.key}`);
    await page.locator(`#collection-${villa.key}`).getByRole("link", { name: "اكتشف الفيلا" }).click();
    await expect(page).toHaveURL(new RegExp(route + "$"));
    await expect(page.locator("h1")).toHaveText(villa.name);
    await expect(page.locator("[data-villa-detail]")).toHaveAttribute("data-recipe", villa.recipe);
    await expect(page.locator("[data-villa-scene]")).toHaveCount(9);
    for (let i = 1; i <= 9; i++) await expect(page.locator(`[data-villa-scene="${villa.prefix}0${i}"]`)).toHaveCount(1);
    await expect(page.locator("[data-detail-inquiry]")).toHaveCount(2);
    for (const link of await page.locator("[data-detail-inquiry]").all()) {
      const url = new URL((await link.getAttribute("href"))!);
      expect(url.origin).toBe("https://wa.me");
      expect(url.pathname).toBe("/972584429998");
      expect(url.searchParams.get("text")).toContain(villa.name);
    }
    await expect(page.locator("[data-related-villa]")).toHaveCount(3);
    await expect(page.locator(`[data-related-villa="${villa.key}"]`)).toHaveCount(0);
    await expect(page.locator("video, form, input")).toHaveCount(0);
    await page.goBack();
    await expect(page).toHaveURL(new RegExp(`/villas#collection-${villa.key}$`));
  });

  test(`R15 ${villa.key}: gallery selection and modal identity`, async ({ page }) => {
    await page.goto(route + "#gallery");
    const gallery = page.locator("[data-gallery-variant=detail]");
    await expect(gallery).toHaveAttribute("data-gallery-enhanced", "true");
    await gallery.getByRole("button", { name: "الصورة التالية" }).click();
    await expect(gallery).toHaveAttribute("data-gallery-index", "1");
    const trigger = gallery.getByRole("link", { name: "عرض الصورة بحجم أكبر" });
    await trigger.click();
    await expect(page.getByRole("dialog")).toBeVisible();
    await expect(page.getByRole("dialog")).toContainText("هوية العقار");
    await page.keyboard.press("Escape");
    await expect(page.getByRole("dialog")).not.toBeVisible();
    await expect(trigger).toBeFocused();
  });

  for (const width of [320, 390, 768, 1440]) {
    test(`R15 ${villa.key}: ${width}px, enlarged type and reduced motion`, async ({ page }) => {
      await page.setViewportSize({ width, height: 900 });
      await page.emulateMedia({ reducedMotion: "reduce" });
      await page.goto(route);
      for (const fontSize of ["16px", "32px"]) {
        await page.locator("html").evaluate((el, size) => { el.style.fontSize = size; }, fontSize);
        const actual = await page.evaluate(() => document.documentElement.scrollWidth);
        expect(actual, `${villa.key} at ${width}px / ${fontSize}`).toBeLessThanOrEqual(width + 1);
      }
      await expect(page.locator("h1")).toBeVisible();
    });
  }

  test(`R15 ${villa.key}: static content and photo fallback without JavaScript`, async ({ browser }) => {
    const context = await browser.newContext({ javaScriptEnabled: false, viewport: { width: 390, height: 844 } });
    try {
      const page = await context.newPage();
      await page.goto(route);
      await expect(page.locator("h1")).toHaveText(villa.name);
      for (const img of await page.locator("[data-detail-image] img:visible").all()) {
        await img.scrollIntoViewIfNeeded();
        await expect.poll(() => img.evaluate((el: HTMLImageElement) => el.complete && el.naturalWidth > 0)).toBe(true);
      }
      await expect(page.locator("#gallery a[href*='-expanded.webp']")).toHaveCount(3);
      await expect(page.locator("[data-detail-inquiry]")).toHaveCount(2);
    } finally { await context.close(); }
  });
}

// R15 tablet and short-phone recipe geometry. Not executed in source-only review.
test("R15 edge portrait remains bounded on a short phone", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 667 });
  await page.goto("/villas/preview-anaqa");
  const image = page.locator('[data-villa-scene="C-V01"] [data-detail-image]');
  await expect(image).toBeVisible();
  const box = await image.boundingBox();
  expect(box).not.toBeNull();
  expect(box!.height).toBeLessThanOrEqual(667 * 0.55 + 2);
  expect(box!.width / box!.height).toBeCloseTo(4 / 5, 1);
});

test("R15 album shows two images at tablet width and one on phone", async ({ page }) => {
  await page.setViewportSize({ width: 768, height: 1024 });
  await page.goto("/villas/preview-hudoo");
  const images = page.locator('[data-villa-scene="D01"] [data-detail-image]:visible');
  await expect(images).toHaveCount(2);
  await page.setViewportSize({ width: 390, height: 844 });
  await expect(images).toHaveCount(1);
});

test("R15 three independent desktop and mobile hero recipes", async ({ page }) => {
  for (const [key, recipe] of [["reef","horizon"],["anaqa","edge"],["hudoo","album"]] as const) {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto("/villas/preview-" + key);
    const hero = page.locator("[data-villa-scene]").first();
    const h = (await hero.locator("h1").boundingBox())!;
    const photo = (await hero.locator("[data-detail-image]").first().boundingBox())!;
    if (recipe === "edge") expect(Math.abs(h.x-photo.x)).toBeGreaterThan(100);
    else expect(photo.y).toBeGreaterThan(h.y+h.height);
    await expect(hero.locator("[data-detail-image]:visible")).toHaveCount(recipe==="album"?2:1);
    await page.setViewportSize({ width: 390, height: 844 });
    await expect(hero.locator("[data-detail-image]:visible")).toHaveCount(1);
    const mobileTitle = (await hero.locator("h1").boundingBox())!;
    const mobilePhoto = (await hero.locator("[data-detail-image]").first().boundingBox())!;
    if(recipe==="edge") expect(mobilePhoto.y).toBeLessThan(mobileTitle.y);
    else expect(mobileTitle.y).toBeLessThan(mobilePhoto.y);
    await expect(page.locator("[data-inquiry-recovery]")).toContainText("واتساب");
  }
});
