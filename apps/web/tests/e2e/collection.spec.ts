import { expect, test } from "@playwright/test";

const keys = ["featured", "reef", "anaqa", "hudoo"] as const;
const names = ["الفيلا المميزة", "فيلا الريف", "فيلا الأناقة", "فيلا الهدوء"];

test("R13 renders four distinct records and six scenes with native anchors", async ({ page }) => {
  await page.goto("/villas");
  await expect(page.locator("[data-collection-scene]")).toHaveCount(6);
  await expect(page.locator("[data-villa-key]")).toHaveCount(4);
  for (let i = 0; i < keys.length; i++) {
    const key = keys[i];
    const row = page.locator(`[data-villa-key="${key}"]`);
    await expect(row.getByRole("heading", { name: names[i], exact: true })).toBeVisible();
    await page.getByRole("navigation", { name: "انتقل إلى إحدى الفلل" }).getByRole("link", { name: names[i], exact: true }).click();
    await expect(page).toHaveURL(new RegExp(`#collection-${key}$`));
    const href = await row.locator("[data-villa-inquiry]").getAttribute("href");
    const url = new URL(href!);
    expect(url.origin).toBe("https://wa.me");
    expect(url.pathname).toBe("/972584429998");
    expect(url.searchParams.get("text")).toContain(names[i]);
  }
  await page.goBack();
  await expect(page).toHaveURL(/#collection-anaqa$/);
  await page.goForward();
  await expect(page).toHaveURL(/#collection-hudoo$/);
});

test("R13 direct link and four images have prepared private derivatives", async ({ page }) => {
  await page.goto("/villas#collection-reef");
  await expect(page.locator("#collection-reef")).toBeVisible();
  for (const key of keys) {
    const img = page.locator(`[data-villa-key="${key}"] img`);
    await img.scrollIntoViewIfNeeded();
    await expect.poll(() => img.evaluate((element: HTMLImageElement) => element.complete && element.naturalWidth > 0)).toBe(true);
  }
});

for (const width of [320, 390, 768, 1440]) {
  test(`R13 no horizontal overflow at ${width}px and enlarged text`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto("/villas");
    for (const fontSize of ["16px", "32px"]) {
      await page.locator("html").evaluate((el, size) => { el.style.fontSize = size; }, fontSize);
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1)).toBe(true);
    }
    expect(await page.evaluate(() => document.getAnimations().length)).toBe(0);
  });
}

test("R13 remains navigable without JavaScript", async ({ browser }) => {
  const context = await browser.newContext({ javaScriptEnabled: false, viewport: { width: 390, height: 844 } });
  try {
    const page = await context.newPage();
    await page.goto("/villas");
    await expect(page.locator("[data-villa-key]")).toHaveCount(4);
    await page.getByRole("navigation", { name: "انتقل إلى إحدى الفلل" }).getByRole("link", { name: "فيلا الهدوء" }).click();
    await expect(page).toHaveURL(/#collection-hudoo$/);
    await expect(page.locator("[data-villa-inquiry]")).toHaveCount(4);
  } finally {
    await context.close();
  }
});

// No external WhatsApp request is made; navigation is entirely local.
test("R13 photo links have distinct accessible names and preserve the collection route", async ({ page }) => {
  await page.goto("/villas");
  for (let i = 0; i < keys.length; i++) {
    const key = keys[i];
    const photo = page.locator(`[data-collection-photo-link="${key}"]`);
    await expect(photo).toHaveAccessibleName(`معاينة صور ${names[i]} — صفحة التفاصيل`);
    await expect(photo).toHaveAttribute("href", `/villas/preview-${key}`);
    await expect(photo).toHaveAccessibleDescription(/للمعاينة فقط|قيد التحقق/);
  }
  const photo = page.locator('[data-collection-photo-link="featured"]');
  await photo.focus();
  await expect(photo).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(page).toHaveURL(/\/villas\/preview-featured$/);
  await page.goBack();
  await expect(page).toHaveURL(/\/villas$/);
});

test("R13 every detail route returns to its collection anchor", async ({ page }) => {
  for (const key of keys) {
    await page.goto(`/villas#collection-${key}`);
    const row = page.locator(`[data-villa-key="${key}"]`);
    await row.getByRole("link", { name: /اكتشف الفيلا:/ }).click();
    await expect(page).toHaveURL(new RegExp(`/villas/preview-${key}$`));
    await page.goBack();
    await expect(page).toHaveURL(new RegExp(`#collection-${key}$`));
    await expect(row.getByRole("heading")).toBeVisible();
  }
});

test("R13 mobile stacks and tablet pairs retain four identities", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/villas");
  for (const key of keys) {
    const row = page.locator(`[data-villa-key="${key}"]`);
    const image = (await row.locator("figure").boundingBox())!;
    const heading = (await row.getByRole("heading").boundingBox())!;
    expect(image.y + image.height).toBeLessThan(heading.y);
    await expect(row.locator("[data-villa-inquiry]")).toBeVisible();
  }
  await page.setViewportSize({ width: 768, height: 1024 });
  for (const key of ["featured", "reef", "anaqa"]) {
    const row = page.locator(`[data-villa-key="${key}"]`);
    const image = (await row.locator("figure").boundingBox())!;
    const heading = (await row.getByRole("heading").boundingBox())!;
    expect(heading.x).not.toBeCloseTo(image.x, 0);
    expect(heading.y).toBeLessThan(image.y + image.height);
  }
  await expect(page.locator("[data-inquiry-recovery]")).toContainText("واتساب");
});


test("R13 refined C01 has readable compact anchors and all CTAs remain direct", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  for (const width of [320, 390]) {
    await page.setViewportSize({ width, height: 844 });
    await page.goto("/villas");
    await page.evaluate(() => document.fonts.ready);
    const intro = page.locator('[data-collection-scene="C01"]');
    const hero = page.locator('[data-collection-scene="C02"] figure');
    const links = intro.getByRole("navigation").getByRole("link");
    await expect(links).toHaveCount(4);
    for (const link of await links.all()) expect((await link.boundingBox())!.height).toBeGreaterThanOrEqual(44);
    expect((await hero.boundingBox())!.y).toBeLessThan(844 * 2);
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width + 1);
    const h1 = intro.getByRole("heading", { level: 1 });
    expect(await h1.evaluate(el => getComputedStyle(el).fontSize)).toBe(width === 320 ? "34px" : "42px");
    expect(await page.locator('[data-collection-scene="C06"] h2').evaluate(el => getComputedStyle(el).fontSize)).toBe("34px");
  }
});

test("R13 C05 groups identity separately from the secondary motion actor", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/villas");
  const row = page.locator('[data-collection-scene="C05"]');
  const actor = row.locator('[data-collection-copy="C05"]');
  await expect(actor).toHaveText("أريحا · فلسطين");
  await expect(actor.getByRole("link")).toHaveCount(0);
  const title = (await row.getByRole("heading").boundingBox())!;
  const action = (await row.getByRole("link", { name: /اكتشف الفيلا:/ }).boundingBox())!;
  expect(Math.abs(title.x - action.x)).toBeGreaterThan(100);
  expect(await page.evaluate(() => document.getAnimations().length)).toBe(0);
});
