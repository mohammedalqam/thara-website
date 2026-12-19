import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
const film = (page: import("@playwright/test").Page) => page.locator("video");
test("opening: four compositions, native RTL fonts, first-screen actions, no horizontal overflow and axe", async ({
  page,
}) => {
  for (const [width, height] of [
    [1440, 900],
    [768, 1024],
    [390, 844],
    [320, 700],
  ]) {
    await page.setViewportSize({ width, height });
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto("/opening");
    await page.evaluate(() => document.fonts.ready);
    expect(await page.evaluate(() => document.documentElement.dir)).toBe("rtl");
    const cta = page.locator('.opening-actions a[href="#booking"]');
    await expect(cta).toBeVisible();
    const rect = await cta.boundingBox();
    expect(rect!.y + rect!.height).toBeLessThanOrEqual(height);
    expect(
      await page.evaluate(() => document.documentElement.scrollWidth),
    ).toBeLessThanOrEqual(width);
    expect(await page.locator("h1").textContent()).toBe("هنا، يتّسع الوقت.");
    expect(
      await page
        .locator("h1")
        .evaluate((el) => getComputedStyle(el).fontFamily),
    ).toContain("Amiri");
    expect((await new AxeBuilder({ page }).analyze()).violations).toEqual([]);
  }
});
test("opening: no JavaScript keeps poster, connected heading and genuine booking anchor", async ({
  browser,
}) => {
  const c = await browser.newContext({
    javaScriptEnabled: false,
    viewport: { width: 390, height: 844 },
  });
  const p = await c.newPage();
  await p.goto("/opening");
  await expect(p.locator("#opening-poster")).toBeVisible();
  expect(
    await p
      .locator("#opening-poster")
      .evaluate((e: HTMLImageElement) => e.naturalWidth),
  ).toBe(720);
  await p.locator('.opening-actions a[href="#booking"]').click();
  await expect(p).toHaveURL(/#booking$/);
  await expect(p.locator("#booking")).toBeInViewport();
  expect(await film(p).getAttribute("src")).toBeNull();
  await c.close();
});
test("opening: reduced motion and save-data never download film until explicit play", async ({
  browser,
}) => {
  for (const mode of ["reduced", "saveData"]) {
    const c = await browser.newContext({
      viewport: { width: 390, height: 844 },
      reducedMotion: mode === "reduced" ? "reduce" : "no-preference",
    });
    const p = await c.newPage();
    if (mode === "saveData")
      await p.addInitScript(() =>
        Object.defineProperty(navigator, "connection", {
          value: { saveData: true, effectiveType: "4g" },
        }),
      );
    const requests: string[] = [];
    p.on("request", (r) => {
      if (r.url().endsWith(".mp4")) requests.push(r.url());
    });
    await p.goto("/opening");
    await p.waitForTimeout(700);
    expect(requests).toHaveLength(0);
    await p.getByRole("button", { name: "تشغيل الفيديو", exact: true }).click();
    await expect(film(p)).toHaveJSProperty("paused", false);
    expect(requests.length).toBeGreaterThan(0);
    if (mode === "reduced")
      expect(
        await p.locator("#opening").getAttribute("data-reveal-duration"),
      ).toBeNull();
    await c.close();
  }
});
test("opening: autoplay refusal retains poster and accepts explicit play with no late intro", async ({
  page,
}) => {
  await page.addInitScript(() => {
    document.addEventListener("DOMContentLoaded", () =>
      document.querySelectorAll("video").forEach((v) => (v.autoplay = false)),
    );
    const play = HTMLMediaElement.prototype.play;
    let first = true;
    HTMLMediaElement.prototype.play = function () {
      if (first) {
        first = false;
        return Promise.reject(
          new DOMException("test refusal", "NotAllowedError"),
        );
      }
      return play.call(this);
    };
  });
  await page.goto("/opening");
  await expect(page.locator("#opening").getByRole("status")).toContainText(
    "الصورة الثابتة متاحة",
  );
  await expect(page.locator("#opening-poster")).toBeVisible();
  await page
    .getByRole("button", { name: "تشغيل الفيديو", exact: true })
    .click();
  await expect(film(page)).toHaveJSProperty("paused", false);
  await expect(film(page)).toHaveAttribute("data-ready", "true");
});
test("opening: visibility hysteresis, modal pause, manual intent and BFCache policy simulation", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/opening");
  await expect(film(page)).toHaveJSProperty("paused", false);
  await page.getByRole("button", { name: "فتح قائمة ثرا" }).click();
  await expect(film(page)).toHaveJSProperty("paused", true);
  await page.keyboard.press("Escape");
  await expect(film(page)).toHaveJSProperty("paused", false);
  await page
    .getByRole("button", { name: "إيقاف الفيديو", exact: true })
    .click();
  for (let i = 0; i < 5; i++) {
    await page.evaluate(() => {
      window.dispatchEvent(
        new PageTransitionEvent("pagehide", { persisted: true }),
      );
      window.dispatchEvent(
        new PageTransitionEvent("pageshow", { persisted: true }),
      );
    });
    await page.evaluate(() => scrollTo(0, 1000));
    await page.waitForTimeout(40);
    await page.evaluate(() => scrollTo(0, 0));
    await page.waitForTimeout(40);
  }
  await expect(film(page)).toHaveJSProperty("paused", true);
  await page
    .getByRole("button", { name: "تشغيل الفيديو", exact: true })
    .click();
  await expect(film(page)).toHaveJSProperty("paused", false);
  await page.evaluate(() => scrollTo(0, innerHeight * 0.6));
  await page.waitForTimeout(100);
  await expect(film(page)).toHaveJSProperty("paused", false); // 40% remains, hysteresis
  await page.evaluate(() => scrollTo(0, innerHeight * 0.8));
  await expect(film(page)).toHaveJSProperty("paused", true);
  await page.evaluate(() => scrollTo(0, 0));
  await expect(film(page)).toHaveJSProperty("paused", false);
  await page.evaluate(() => {
    Object.defineProperty(document, "hidden", {
      configurable: true,
      value: true,
    });
    document.dispatchEvent(new Event("visibilitychange"));
  });
  await expect(film(page)).toHaveJSProperty("paused", true);
  await page.evaluate(() => {
    Object.defineProperty(document, "hidden", {
      configurable: true,
      value: false,
    });
    document.dispatchEvent(new Event("visibilitychange"));
  });
  await expect(film(page)).toHaveJSProperty("paused", false);
});
test("opening: poster/video failure, font failure and 200% text do not remove content or actions", async ({
  browser,
}) => {
  for (const mode of ["video", "poster-font"]) {
    const c = await browser.newContext({
      viewport: { width: 320, height: 700 },
    });
    const p = await c.newPage();
    await p.route(mode === "video" ? "**/*.mp4" : "**/*.{webp,woff2}", (r) =>
      r.abort(),
    );
    await p.goto("/opening");
    if (mode === "video") {
      await expect(p.locator("#opening").getByRole("status")).toContainText(
        "الصورة الثابتة متاحة",
      );
    } else {
      await expect(p.locator("#opening")).toHaveAttribute(
        "data-poster",
        "failed",
      );
    }
    await p.evaluate(() => (document.documentElement.style.fontSize = "200%"));
    await expect(p.locator("h1")).toBeVisible();
    await expect(
      p.locator('.opening-actions a[href="#booking"]'),
    ).toBeVisible();
    expect(await p.evaluate(() => document.documentElement.scrollWidth)).toBe(
      320,
    );
    await p.locator('.opening-actions a[href="#booking"]').click();
    await expect(p).toHaveURL(/#booking$/);
    await c.close();
  }
});
test("opening: resize source, live reduced policy, focus return and landscape", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/opening");
  await expect(film(page)).toHaveJSProperty("paused", false);
  expect(await film(page).getAttribute("src")).toContain("desktop");
  await page.setViewportSize({ width: 390, height: 844 });
  await expect(film(page)).toHaveAttribute("src", /mobile/);
  await expect(film(page)).toHaveJSProperty("paused", false);
  await page.emulateMedia({ reducedMotion: "reduce" });
  await expect(film(page)).toHaveJSProperty("paused", true);
  await page.getByRole("button", { name: "فتح قائمة ثرا" }).click();
  expect((await new AxeBuilder({ page }).analyze()).violations).toEqual([]);
  await page.keyboard.press("Escape");
  await expect(
    page.getByRole("button", { name: "فتح قائمة ثرا" }),
  ).toBeFocused();
  await page.setViewportSize({ width: 844, height: 390 });
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(
    844,
  );
  await page.locator('.opening-actions a[href="#booking"]').click();
  await expect(page).toHaveURL(/#booking$/);
});
test("opening: coarse touch phone/tablet control playback, navigation and native menu", async ({
  browser,
}) => {
  for (const [width, height] of [
    [390, 844],
    [768, 1024],
  ]) {
    const context = await browser.newContext({
      viewport: { width, height },
      isMobile: true,
      hasTouch: true,
      deviceScaleFactor: 2,
    });
    const page = await context.newPage();
    await page.goto("/opening");
    await expect(film(page)).toHaveJSProperty("paused", false);
    await page
      .getByRole("button", { name: "إيقاف الفيديو", exact: true })
      .tap();
    await expect(film(page)).toHaveJSProperty("paused", true);
    await page.locator('.opening-actions a[href="#booking"]').tap();
    await expect(page).toHaveURL(/#booking$/);
    await page.getByRole("button", { name: "فتح قائمة ثرا" }).tap();
    await expect(page.getByRole("dialog")).toBeVisible();
    await page.getByRole("button", { name: "إغلاق القائمة" }).tap();
    await expect(
      page.getByRole("button", { name: "فتح قائمة ثرا" }),
    ).toBeFocused();
    await expect(film(page)).toHaveJSProperty("paused", true);
    await context.close();
  }
});
test("opening: visits autoplay; manual pause survives SPA return and BFCache, reload starts a fresh visit", async ({
  page,
}) => {
  await page.goto("/opening");
  await expect(film(page)).toHaveAttribute("data-ready", "true");
  await page
    .getByRole("button", { name: "إيقاف الفيديو", exact: true })
    .click();
  await page.locator('footer a[href="/contact"]').click();
  await page.waitForURL("**/contact");
  await page.goBack();
  await page.waitForURL("**/opening");
  await page.waitForTimeout(350);
  await expect(film(page)).toHaveJSProperty("paused", true);
  // Back can restore the previous footer scroll. Manual pause must persist
  // even after the hero becomes visible again; autoplay is intentionally offscreen-gated.
  await page.evaluate(() => window.scrollTo({ top: 0, behavior: "instant" }));
  await expect(page.locator("#opening")).toBeInViewport({ ratio: 0.5 });
  await page.waitForTimeout(350);
  await expect(film(page)).toHaveJSProperty("paused", true);
  await expect(page.getByRole("button", { name: "تشغيل الفيديو", exact: true })).toBeVisible();
  await page.reload();
  await expect(page.locator("#opening")).toBeInViewport({ ratio: 0.5 });
  await expect(film(page)).toHaveJSProperty("paused", false);
  await expect(film(page)).toHaveAttribute("data-ready", "true");
  expect(await film(page).getAttribute("controls")).toBeNull();
  expect(await film(page).getAttribute("loop")).not.toBeNull();
  expect(await film(page).getAttribute("autoplay")).not.toBeNull();
  expect(await film(page).evaluate((v: HTMLVideoElement) => v.muted)).toBe(
    true,
  );
  expect(
    await page.locator(".opening-bottom,.opening-film-note,progress").count(),
  ).toBe(0);
  const button = page.locator(".opening-play-button");
  const rect = await button.boundingBox();
  expect(rect!.width).toBe(44);
  expect(rect!.height).toBe(44);
  expect(
    await button.locator("span").evaluate((e) => getComputedStyle(e).clipPath),
  ).toBe("inset(50%)");
});
test("opening: looping advances without interaction and the only media affordance remains a small accessible pause", async ({
  page,
}) => {
  await page.goto("/opening");
  await expect(film(page)).toHaveAttribute("data-ready", "true");
  await film(page).evaluate(
    (v: HTMLVideoElement) =>
      new Promise<void>((resolve) => {
        v.addEventListener("seeked", () => resolve(), { once: true });
        v.currentTime = v.duration - 0.15;
      }),
  );
  // Seeking and decoding are asynchronous; prove the native wrap, not a 600ms assumption.
  await expect
    .poll(() => film(page).evaluate((v: HTMLVideoElement) => v.currentTime))
    .toBeLessThan(2);
  const video = await film(page).evaluate((v: HTMLVideoElement) => ({
    time: v.currentTime,
    paused: v.paused,
    muted: v.muted,
    controls: v.controls,
  }));
  expect(video.time).toBeLessThan(2);
  expect(video.paused).toBe(false);
  expect(video.muted).toBe(true);
  expect(video.controls).toBe(false);
  await expect(
    page.getByRole("button", { name: "إيقاف الفيديو", exact: true }),
  ).toBeVisible();
  expect(
    await page
      .locator(
        ".opening-playback input,.opening-playback progress,[role=slider]",
      )
      .count(),
  ).toBe(0); // no DOM progress/timeline control
});
test("opening: intermediate breakpoints and 200% text reflow without losing booking or introducing horizontal scroll", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  for (const width of [320, 360, 390, 430, 600, 768, 900, 1024, 1200, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto("/opening");
    await page.evaluate(
      () => (document.documentElement.style.fontSize = "200%"),
    );
    expect(
      await page.evaluate(() => document.documentElement.scrollWidth),
      `200% at ${width}`,
    ).toBeLessThanOrEqual(width);
    await expect(
      page.locator('.opening-actions a[href="#booking"]'),
    ).toBeVisible();
    await page.getByRole("button", { name: "فتح قائمة ثرا" }).click();
    await page.keyboard.press("Escape");
    await expect(
      page.getByRole("button", { name: "فتح قائمة ثرا" }),
    ).toBeFocused();
  }
});

test("opening: a pending below-fold font never blocks the ready first-screen film", async ({
  page,
}) => {
  let release!: () => void;
  const hold = new Promise<void>((resolve) => {
    release = resolve;
  });
  let blocked = false;
  await page.route("**/fonts/thara-ui-medium.woff2", async (route) => {
    blocked = true;
    await hold;
    await route.continue();
  });
  try {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto("/opening", { waitUntil: "domcontentloaded" });
    await expect.poll(() => blocked).toBe(true);
    await expect
      .poll(() =>
        page.locator("video").evaluate((v: HTMLVideoElement) => v.readyState),
      )
      .toBeGreaterThanOrEqual(2);
    expect(
      await page.locator("video").evaluate((v: HTMLVideoElement) => v.paused),
    ).toBe(false);
    expect(
      await page.evaluate(() =>
        [...document.fonts].some(
          (f) => f.weight === "500" && f.status === "loading",
        ),
      ),
    ).toBe(true);
    await expect(page.locator("#opening-title")).toBeVisible();
  } finally {
    release();
  }
});
