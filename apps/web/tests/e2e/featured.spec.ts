import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

for (const width of [1440, 768, 390, 320]) {
  test(`R06 base keeps readable separate actions, explicit fixtures and RTL at ${width}`, async ({
    page,
  }) => {
    await page.setViewportSize({ width, height: width < 600 ? 844 : 900 });
    await page.goto("/opening");
    await page.locator("#featured").scrollIntoViewIfNeeded();
    await page.evaluate(() => document.fonts.ready);
    const reveal = page.locator("#featured");
    await expect(
      reveal.getByRole("heading", { name: "الفيلا المميزة" }),
    ).toBeVisible();
    await expect(
      reveal.getByText("صورة مؤقتة من عقار آخر · للمعاينة فقط"),
    ).toBeVisible();
    await expect(
      reveal.getByRole("link", { name: "تحقّق من التوفّر" }),
    ).toHaveAttribute("href", "#booking");
    expect(
      await page
        .locator("[data-featured-media] a,[data-featured-media] button")
        .count(),
    ).toBe(0);
    const img = page.locator("[data-featured-media] img");
    await img.evaluate((image: HTMLImageElement) => image.decode());
    expect(
      await img.evaluate((image: HTMLImageElement) =>
        image.currentSrc.includes(
          innerWidth < 900 ? "featured-mobile" : "featured-wide",
        ),
      ),
    ).toBe(true);
    await page.locator("#featured-facts").scrollIntoViewIfNeeded();
    await expect(
      page.getByText("بيانات وصور تجريبية للتصميم؛ لا تصف الفيلا المميزة."),
    ).toBeVisible();
    await expect(page.locator("#featured-facts dl > div")).toHaveCount(4);
    expect(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
    ).toBe(true);
    const result = await new AxeBuilder({ page })
      .include("#featured")
      .include("#featured-facts")
      .analyze();
    expect(result.violations).toEqual([]);
  });
}

test("R06 server fallback contains complete media, safe links and visibly marked fixture facts", async ({
  browser,
}) => {
  const context = await browser.newContext({
    javaScriptEnabled: false,
    viewport: { width: 390, height: 844 },
  });
  const page = await context.newPage();
  await page.goto("/opening#featured");
  await page.locator("[data-featured-media] img").scrollIntoViewIfNeeded();
  await expect(page.locator("[data-featured-media] img")).toBeVisible();
  expect(
    await page
      .locator("[data-featured-media]")
      .evaluate((e) => getComputedStyle(e).clipPath),
  ).toBe("none");
  await page.locator("#featured-facts").scrollIntoViewIfNeeded();
  await expect(page.locator("#facts-fixture-note")).toBeVisible();
  await context.close();
});
