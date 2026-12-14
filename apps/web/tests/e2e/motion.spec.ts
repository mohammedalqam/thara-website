import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import fs from "node:fs/promises";
const out = process.env.EVIDENCE_DIR ?? "/workspace/work/r03/evidence";
test.beforeAll(() => fs.mkdir(out, { recursive: true }));
test("fallback before JavaScript; all four studies remain readable", async ({
  browser,
}) => {
  const context = await browser.newContext({
    javaScriptEnabled: false,
    viewport: { width: 390, height: 844 },
  });
  const page = await context.newPage();
  await page.goto("/motion-lab");
  await expect(
    page.getByRole("heading", { name: "استكشاف، لا مؤشر أسماء." }),
  ).toBeVisible();
  expect(await page.locator(".lab-index-mobile article").count()).toBe(3);
  expect(await page.locator(".pin-spacer").count()).toBe(0);
  await context.close();
});
test("phone never downloads GSAP, has native scroll and accessible reduced state", async ({
  browser,
}) => {
  const context = await browser.newContext({
    viewport: { width: 390, height: 844 },
    hasTouch: true,
    isMobile: true,
    reducedMotion: "reduce",
  });
  const page = await context.newPage();
  await page.goto("/motion-lab");
  await page.evaluate(() => document.fonts.ready);
  await page.locator("[data-motion-pin]").scrollIntoViewIfNeeded();
  expect(await page.locator(".pin-spacer").count()).toBe(0);
  expect(
    await page.evaluate(() =>
      performance
        .getEntriesByType("resource")
        .some((e) => /gsap|ScrollTrigger/.test(e.name)),
    ),
  ).toBe(false);
  expect(
    await page.evaluate(() => window.__THARA_MOTION__?.engineLoaded ?? false),
  ).toBe(false);
  const result = await new AxeBuilder({ page })
    .withTags(["wcag2a", "wcag2aa", "wcag21aa", "wcag22aa"])
    .analyze();
  expect(result.violations).toEqual([]);
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= innerWidth,
    ),
  ).toBe(true);
  await context.close();
});
test("S03 commits only the latest explicit intent, independently of animation", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/motion-lab");
  await page.locator("[data-motion-index]").scrollIntoViewIfNeeded();
  await page.locator('[data-preview="1"]').waitFor();
  await page.waitForFunction(() => !!window.__THARA_MOTION__);
  await page.evaluate(() => {
    for (let i = 0; i < 20; i++)
      (
        document.querySelector(
          `[data-preview="${(i % 3) + 1}"]`,
        ) as HTMLButtonElement
      ).click();
  });
  await expect(page.locator("[data-index-panel]")).toHaveAttribute(
    "data-committed",
    "2",
  );
  await expect(page.locator("[data-committed-label]")).toHaveText(
    "الدراسة الثانية",
  );
  await expect(page.locator('[data-preview="2"]')).toHaveAttribute(
    "aria-pressed",
    "true",
  );
});
test("pin is locally reverted at resize and mid-animation reduced preference", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/motion-lab");
  await page.waitForFunction(() => !!window.__THARA_MOTION__);
  const host = page.locator("[data-motion-pin]");
  await page.evaluate(() =>
    scrollTo(
      0,
      document.querySelector("[data-motion-pin]")!.getBoundingClientRect().top +
        scrollY -
        innerHeight +
        150,
    ),
  );
  await expect(host).toHaveAttribute("data-pin", "active");
  expect(
    await page
      .locator("[data-pin-frame]")
      .evaluate((el) => getComputedStyle(el).position),
  ).toBe("sticky");
  await page.emulateMedia({ reducedMotion: "reduce" });
  await expect.poll(() => page.locator(".pin-spacer").count()).toBe(0);
  expect(
    await page.evaluate(() => window.__THARA_MOTION__!.snapshot().animations),
  ).toBe(0);
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.setViewportSize({ width: 768, height: 900 });
  await expect.poll(() => page.locator(".pin-spacer").count()).toBe(0);
  await expect(host).toHaveAttribute("data-pin-eligible", "false");
});
test("twenty client route cycles leave zero scene listeners, triggers and active work", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/motion-lab");
  const client = await page.context().newCDPSession(page);
  await client.send("Performance.enable");
  const samples = [];
  for (let i = 0; i < 20; i++) {
    await page.waitForFunction(
      () => window.__THARA_MOTION__?.snapshot().scopes === 4,
    );
    await page.evaluate(() =>
      scrollTo(
        0,
        document.querySelector("[data-motion-pin]")!.getBoundingClientRect()
          .top +
          scrollY -
          innerHeight +
          150,
      ),
    );
    await expect(page.locator("[data-motion-pin]")).toHaveAttribute(
      "data-pin",
      "active",
    );
    await page
      .getByRole("link", { name: "نظام التصميم ←", exact: true })
      .click();
    await expect(page).toHaveURL(/design-system$/);
    await expect
      .poll(() =>
        page.evaluate(() => window.__THARA_MOTION__!.snapshot().scopes),
      )
      .toBe(0);
    const state = await page.evaluate(() =>
      window.__THARA_MOTION__!.snapshot(),
    );
    expect(state.listeners).toBe(0);
    expect(state.observers).toBe(0);
    expect(state.timers).toBe(0);
    expect(state.frames).toBe(0);
    expect(state.animations).toBe(0);
    expect(state.triggers).toBe(0);
    await client.send("HeapProfiler.collectGarbage");
    const metrics = await client.send("Performance.getMetrics");
    samples.push({
      cycle: i + 1,
      state,
      metrics: metrics.metrics.filter((m) =>
        ["JSEventListeners", "JSHeapUsedSize", "Nodes"].includes(m.name),
      ),
    });
    await page
      .getByRole("link", { name: "مختبر الحركة ←", exact: true })
      .click();
  }
  await fs.writeFile(
    out + "/cleanup-20.json",
    JSON.stringify(samples, null, 2),
  );
  const counts = samples.map(
    (s) => s.metrics.find((m) => m.name === "JSEventListeners")?.value ?? 0,
  );
  expect(
    Math.max(...counts.slice(2)) - Math.min(...counts.slice(2)),
  ).toBeLessThanOrEqual(1);
});
test("pause, hidden/persisted lifecycle and navigation from an open modal", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/motion-lab");
  await page.waitForFunction(() => !!window.__THARA_MOTION__);
  await page.getByRole("button", { name: "إيقاف الحركة", exact: true }).click();
  expect(
    await page.evaluate(() => window.__THARA_MOTION__!.snapshot().animations),
  ).toBe(0);
  await page.evaluate(() =>
    dispatchEvent(new PageTransitionEvent("pagehide", { persisted: true })),
  );
  expect(await page.locator(".pin-spacer").count()).toBe(0);
  await page.evaluate(() =>
    dispatchEvent(new PageTransitionEvent("pageshow", { persisted: true })),
  );
  await expect(page.locator("html")).toHaveAttribute("data-motion", "paused");
  await page.getByRole("button", { name: "اختبار الحوار والتنقل" }).click();
  await page.getByRole("link", { name: "انتقل إلى نظام التصميم ←" }).click();
  await expect(page).toHaveURL(/design-system$/);
  expect(await page.evaluate(() => document.body.style.overflow)).not.toBe(
    "hidden",
  );
  expect(
    await page.evaluate(() => window.__THARA_MOTION__!.snapshot().scopes),
  ).toBe(0);
  await page.goBack();
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(
    "أربع لحظات.وتحكّم كامل.",
  );
});
test("native RAF activity stops outside the scene, beyond scoped counters", async ({
  browser,
}) => {
  const context = await browser.newContext({
    viewport: { width: 1440, height: 900 },
  });
  const page = await context.newPage();
  await page.addInitScript(() => {
    const native = requestAnimationFrame.bind(window);
    let count = 0;
    Object.defineProperty(window, "__rafCount", { get: () => count });
    window.requestAnimationFrame = (callback) =>
      native((time) => {
        count++;
        callback(time);
      });
  });
  await page.goto("/motion-lab");
  await page.waitForFunction(
    () => window.__THARA_MOTION__?.snapshot().scopes === 4,
  );
  await page.evaluate(() =>
    scrollTo(
      0,
      document.querySelector("[data-motion-pin]")!.getBoundingClientRect().top +
        scrollY -
        innerHeight +
        150,
    ),
  );
  await expect(page.locator("[data-motion-pin]")).toHaveAttribute(
    "data-pin",
    "active",
  );
  await page.locator("#lab-action").scrollIntoViewIfNeeded();
  await expect
    .poll(() =>
      page.evaluate(() => window.__THARA_MOTION__!.snapshot().triggers),
    )
    .toBe(0);
  await page.waitForTimeout(1000);
  const before = await page.evaluate(() => Reflect.get(window, "__rafCount"));
  await page.waitForTimeout(600);
  const after = await page.evaluate(() => Reflect.get(window, "__rafCount"));
  expect(after - before).toBe(0);
  await fs.writeFile(
    out + "/native-raf-idle.json",
    JSON.stringify({ before, after, delta: after - before, waitingMs: 600 }),
  );
  await context.close();
});
