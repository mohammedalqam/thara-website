import { chromium } from "@playwright/test";
import fs from "node:fs/promises";
import path from "node:path";
const out = process.env.EVIDENCE_DIR ?? "/workspace/work/r02/evidence";
const base = process.env.PREVIEW_BASE_URL ?? "http://127.0.0.1:3000";
await fs.mkdir(out, { recursive: true });
const browser = await chromium.launch({
  executablePath: process.env.CHROMIUM_PATH ?? "/usr/bin/chromium",
  args: ["--no-sandbox"],
});
for (const width of [320, 390, 768, 1440]) {
  const context = await browser.newContext({
    viewport: { width, height: width < 600 ? 844 : 1000 },
    deviceScaleFactor: 2,
    hasTouch: width < 900,
    isMobile: width < 600,
  });
  const page = await context.newPage();
  await page.goto(base + "/design-system");
  await page.evaluate(() => document.fonts.ready);
  await page.screenshot({
    path: path.join(out, `R02-${width}-2x-full.png`),
    fullPage: true,
  });
  for (const id of ["type", "actions", "forms"])
    await page
      .locator(`#${id}`)
      .screenshot({ path: path.join(out, `R02-${width}-2x-${id}.png`) });
  await page.getByRole("button", { name: "فتح قائمة الأقسام" }).click();
  await page.waitForTimeout(300);
  await page.screenshot({ path: path.join(out, `R02-${width}-2x-menu.png`) });
  await page.keyboard.press("Escape");
  await page.getByRole("button", { name: "افتح الحوار التجريبي" }).click();
  await page.waitForTimeout(300);
  await page.screenshot({ path: path.join(out, `R02-${width}-2x-dialog.png`) });
  await context.close();
}
for (const [width, reduced] of [
  [1440, false],
  [390, false],
  [390, true],
]) {
  const name = `R02-${width}-${reduced ? "reduced" : "motion"}`;
  const context = await browser.newContext({
    viewport: { width, height: width === 390 ? 844 : 900 },
    reducedMotion: reduced ? "reduce" : "no-preference",
    recordVideo: {
      dir: out,
      size: { width, height: width === 390 ? 844 : 900 },
    },
  });
  const page = await context.newPage();
  await page.goto(base + "/design-system");
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(700);
  await page.getByRole("button", { name: "فتح قائمة الأقسام" }).click();
  await page.waitForTimeout(700);
  await page.keyboard.press("Tab");
  await page.waitForTimeout(400);
  await page.keyboard.press("Escape");
  await page.locator("#actions").scrollIntoViewIfNeeded();
  await page.getByRole("button", { name: "جرّب الفعل الأساسي" }).first().hover();
  await page.waitForTimeout(700);
  await page.getByRole("button", { name: "جرّب الفعل الأساسي" }).first().click();
  await page.getByRole("button", { name: "اختبر التحقق محلياً" }).click();
  await page.waitForTimeout(600);
  await page
    .getByRole("textbox", { name: "الاسم التجريبي" })
    .fill("اسم تجريبي");
  await page.getByRole("button", { name: "اختبر التحقق محلياً" }).click();
  await page.waitForTimeout(700);
  await page.getByRole("button", { name: "افتح الحوار التجريبي" }).click();
  await page.waitForTimeout(700);
  await page.keyboard.press("Tab");
  await page.waitForTimeout(400);
  await page.keyboard.press("Escape");
  await page.waitForTimeout(700);
  const video = page.video();
  await context.close();
  await video.saveAs(path.join(out, name + ".webm"));
}
await browser.close();
