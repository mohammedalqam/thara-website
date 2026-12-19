import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import fs from "node:fs/promises";
import path from "node:path";
const evidence = process.env.EVIDENCE_DIR ?? path.join(process.cwd(), "test-results", "legacy-evidence", "r02");
test.beforeAll(async () => {
  await fs.mkdir(evidence, { recursive: true });
});

for (const width of [
  320, 360, 390, 430, 599, 600, 768, 899, 900, 1024, 1199, 1200, 1440, 1920,
]) {
  test(`RTL, typography, targets and reflow at ${width}`, async ({ page }) => {
    await page.setViewportSize({ width, height: width < 600 ? 844 : 1000 });
    await page.goto("/design-system");
    await page.evaluate(() => document.fonts.ready);
    expect(await page.locator("html").getAttribute("dir")).toBe("rtl");
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth > innerWidth,
    );
    expect(overflow).toBe(false);
    const values = await page.locator("h1").evaluate((el) => ({
      size: getComputedStyle(el).fontSize,
      line: getComputedStyle(el).lineHeight,
      font: getComputedStyle(el).fontFamily,
    }));
    expect(values.font).toContain("Amiri");
    const expected =
      width >= 1440
        ? 112
        : width >= 1024
          ? 88
          : width >= 768
            ? 64
            : width >= 390
              ? 48
              : 36;
    expect(parseFloat(values.size)).toBe(expected);
    const h1Size = await page
      .locator(".type-h1")
      .evaluate((el) => parseFloat(getComputedStyle(el).fontSize));
    expect(h1Size).toBe(
      width >= 1440
        ? 88
        : width >= 1024
          ? 72
          : width >= 768
            ? 56
            : width >= 390
              ? 42
              : 34,
    );
    const bodySize = await page
      .locator("body")
      .evaluate((el) => parseFloat(getComputedStyle(el).fontSize));
    expect(bodySize).toBe(width >= 1024 ? 18 : width >= 768 ? 17 : 16);
    if ([320, 390, 768, 1024, 1440, 1920].includes(width)) {
      const box = await page.locator(".specimen-cover").boundingBox();
      expect(box!.x).toBe(
        (
          {
            320: 16,
            390: 20,
            768: 32,
            1024: 48,
            1440: 80,
            1920: 160,
          } as Record<number, number>
        )[width],
      );
    }
    for (const b of await page.getByRole("button").all()) {
      if (await b.isVisible()) {
        const box = await b.boundingBox();
        expect(box!.height).toBeGreaterThanOrEqual(44);
      }
    }
    if ([320, 390, 768, 1024, 1440, 1920].includes(width)) {
      await page.screenshot({
        path: path.join(evidence, `R02-${width}.png`),
        fullPage: true,
      });
      await page.screenshot({
        path: path.join(evidence, `R02-${width}-opening.png`),
      });
    }
  });
}
test("automated WCAG 2.2 AA checks in page, menu and dialog at four reference widths", async ({
  page,
}) => {
  const results = [];
  for (const width of [320, 390, 768, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto("/design-system");
    await page.evaluate(() => document.fonts.ready);
    for (const state of ["page", "menu", "dialog"]) {
      if (state === "menu")
        await page.getByRole("button", { name: "فتح قائمة الأقسام" }).click();
      if (state === "dialog")
        await page
          .getByRole("button", { name: "افتح الحوار التجريبي" })
          .click();
      const result = await new AxeBuilder({ page })
        .withTags(["wcag2a", "wcag2aa", "wcag21aa", "wcag22aa"])
        .analyze();
      results.push({ width, state, violations: result.violations });
      expect(result.violations).toEqual([]);
      if (state !== "page") await page.keyboard.press("Escape");
    }
  }
  await fs.writeFile(
    path.join(evidence, "axe.json"),
    JSON.stringify(results, null, 2),
  );
});
test("modal trap, Escape, inert background, restoration and repeated menu lifecycle", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/design-system");
  const trigger = page.getByRole("button", { name: "فتح قائمة الأقسام" });
  for (let i = 0; i < 10; i++) {
    await trigger.click();
    const menu = page.getByRole("dialog", { name: "استكشف النظام" });
    await expect(menu).toBeVisible();
    await expect(
      menu.getByRole("button", { name: "إغلاق القائمة" }),
    ).toBeFocused();
    for (let j = 0; j < 9; j++) {
      await page.keyboard.press("Tab");
      expect(
        await page.evaluate(
          () => document.activeElement?.closest("dialog")?.open,
        ),
      ).toBe(true);
    }
    await page.keyboard.press("Escape");
    await expect(menu).not.toBeVisible();
    await expect(trigger).toBeFocused();
  }
  const dialogTrigger = page.getByRole("button", {
    name: "افتح الحوار التجريبي",
  });
  await dialogTrigger.click();
  await expect(
    page.getByRole("dialog", { name: "كل شيء في مكانه" }),
  ).toBeVisible();
  await page.keyboard.press("Shift+Tab");
  expect(
    await page.evaluate(() => document.activeElement?.closest("dialog")?.open),
  ).toBe(true);
  await page.keyboard.press("Escape");
  await expect(dialogTrigger).toBeFocused();
  const box = await dialogTrigger.boundingBox();
  expect(box!.y).toBeGreaterThanOrEqual(64);
});
test("local validation keeps values, communicates errors, and sends no external request", async ({
  page,
}) => {
  const external: string[] = [];
  page.on("request", (r) => {
    if (!new URL(r.url()).hostname.match(/^(127\.0\.0\.1|localhost)$/))
      external.push(r.url());
  });
  await page.goto("/design-system");
  await page.getByRole("button", { name: "اختبر التحقق محلياً" }).click();
  const name = page.getByRole("textbox", { name: "الاسم التجريبي" });
  await expect(name).toBeFocused();
  await expect(name).toHaveAttribute("aria-invalid", "true");
  await name.fill("اسم تجريبي");
  await page.getByRole("button", { name: "اختبر التحقق محلياً" }).click();
  await expect(
    page.getByText("اكتمل التحقق داخل المتصفح. لم تُرسل أو تُحفظ أي بيانات."),
  ).toBeVisible();
  await expect(name).toHaveValue("اسم تجريبي");
  expect(external).toEqual([]);
  await page
    .getByRole("button", { name: "هل هذه واجهة الحجز النهائية؟" })
    .click();
  await expect(
    page.getByText("هذه لوحة مكونات فقط.", { exact: false }),
  ).toBeVisible();
});
test("200% text resizing preserves reflow and dialog access", async ({
  page,
}) => {
  for (const width of [320, 390, 768, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto("/design-system");
    await page.addStyleTag({ content: "html { font-size: 200%; }" });
    await page.evaluate(() => document.fonts.ready);
    expect(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
    ).toBe(true);
    await page.getByRole("button", { name: "افتح الحوار التجريبي" }).click();
    await expect(
      page.getByRole("button", { name: "إغلاق الحوار" }),
    ).toBeVisible();
    await page.keyboard.press("Escape");
    if (width === 390 || width === 1440)
      await page.screenshot({
        path: path.join(evidence, `R02-${width}-text200.png`),
        fullPage: true,
      });
  }
});
test("WOFF2 load and forced failure both keep connected Arabic text and working controls", async ({
  browser,
}) => {
  for (const failed of [false, true]) {
    const context = await browser.newContext({
      viewport: { width: 390, height: 844 },
    });
    const page = await context.newPage();
    if (failed) await page.route("**/*.woff2", (r) => r.abort());
    await page.goto("/design-system");
    await page.evaluate(() => document.fonts.ready);
    const fontLoaded = await page.evaluate(() =>
      document.fonts.check('400 48px "Amiri"', "ثرا"),
    );
    expect(fontLoaded).toBe(!failed);
    await expect(page.getByTestId("arabic-shaping")).toHaveText(
      "هنا، يتّسع الوقت.",
    );
    expect(
      await page.getByTestId("arabic-shaping").locator("span").count(),
    ).toBe(0);
    expect(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
    ).toBe(true);
    await page.screenshot({
      path: path.join(
        evidence,
        failed ? "R02-font-fallback.png" : "R02-font-loaded.png",
      ),
      fullPage: true,
    });
    await context.close();
  }
});
test("reduced motion, forced colors and landscape remain usable", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.setViewportSize({ width: 844, height: 390 });
  await page.goto("/design-system");
  expect(
    parseFloat(
      await page
        .locator("html")
        .evaluate((el) =>
          getComputedStyle(el).getPropertyValue("--motion-panel").trim(),
        ),
    ),
  ).toBe(0);
  await page.getByRole("button", { name: "فتح قائمة الأقسام" }).click();
  expect(
    await page
      .getByRole("dialog", { name: "استكشف النظام" })
      .evaluate((el) => getComputedStyle(el).animationName),
  ).toBe("none");
  await page.keyboard.press("Escape");
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= innerWidth,
    ),
  ).toBe(true);
  await page.emulateMedia({ forcedColors: "active" });
  await page.getByRole("button", { name: "افتح الحوار التجريبي" }).click();
  await expect(
    page.getByRole("button", { name: "إغلاق الحوار" }),
  ).toBeVisible();
  await page.keyboard.press("Escape");
  await page.screenshot({ path: path.join(evidence, "R02-forced-colors.png") });
});
test("content works without JavaScript, unknown route is HTTP404 and preview never indexes", async ({
  browser,
  request,
}) => {
  const context = await browser.newContext({ javaScriptEnabled: false });
  const page = await context.newPage();
  await page.goto("/design-system");
  await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
  await expect(page.getByText("الفيلا المميزة", { exact: true })).toBeVisible();
  await context.close();
  const missing = await request.get("/not-built-in-r02");
  expect(missing.status()).toBe(404);
  expect(missing.headers()["x-robots-tag"]).toContain("noindex");
  const robots = await request.get("/robots.txt");
  expect(await robots.text()).toContain("Disallow: /");
});
test("touch-only phone and tablet navigate without hover or losing the selected section", async ({
  browser,
}) => {
  for (const width of [390, 768]) {
    const context = await browser.newContext({
      viewport: { width, height: 844 },
      hasTouch: true,
      isMobile: true,
    });
    const page = await context.newPage();
    await page.goto("/design-system");
    await page.getByRole("button", { name: "فتح قائمة الأقسام" }).tap();
    await page
      .getByRole("navigation", { name: "قائمة أقسام المعاينة" })
      .getByRole("link", { name: "الحقول" })
      .tap();
    await expect(
      page.getByRole("dialog", { name: "استكشف النظام" }),
    ).not.toBeVisible();
    expect(new URL(page.url()).hash).toBe("#forms");
    await page.getByRole("button", { name: "اختبر التحقق محلياً" }).tap();
    await expect(
      page.getByRole("textbox", { name: "الاسم التجريبي" }),
    ).toBeFocused();
    await context.close();
  }
});
test("tooltip supports focus, pointer travel and Escape dismissal", async ({
  page,
}) => {
  await page.goto("/design-system");
  const trigger = page.getByRole("button", { name: "معلومة عن العينات" });
  await trigger.focus();
  await expect(page.getByRole("tooltip")).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(page.getByRole("tooltip")).not.toBeVisible();
  await trigger.hover();
  await page.getByRole("tooltip").hover();
  await expect(page.getByRole("tooltip")).toBeVisible();
  await page.mouse.move(0, 0);
  await expect(page.getByRole("tooltip")).not.toBeVisible();
});
