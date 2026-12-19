import { test, expect, type Page } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

const layouts = [
  [1440, 900],
  [768, 1024],
  [390, 844],
  [320, 700],
] as const;
async function ready(page: Page) {
  await page.goto("/opening");
  await page.evaluate(() => document.fonts.ready);
}
async function loadPlace(page: Page) {
  await page.locator("[data-story-detail]").scrollIntoViewIfNeeded();
  await page.waitForFunction(() =>
    [
      ...document.querySelectorAll<HTMLImageElement>(
        '[data-home-story="H03"] img',
      ),
    ].every((i) => i.complete && i.naturalWidth > 0),
  );
}

test("R05: H01→H02→H03, direct identity, connected headings, original photos and axe across four artboards", async ({
  page,
}) => {
  for (const [width, height] of layouts) {
    await page.setViewportSize({ width, height });
    await ready(page);
    await expect(page.locator("h1")).toHaveText("هنا، يتّسع الوقت.");
    await expect(page.locator("#about > p")).toHaveText(
      "ثرا، مجموعة فلل خاصة في أريحا.",
    );
    await expect(page.locator("#manifesto-title")).toHaveText(
      "المكان ليس مجرّد عنوان.",
    );
    await expect(page.locator("#place-title")).toHaveText("للضوء هنا طريقته.");
    expect(await page.locator("#manifesto-title > span").count()).toBe(2);
    await loadPlace(page);
    for (const img of await page.locator('[data-home-story="H03"] img').all()) {
      expect((await img.getAttribute("alt"))!.length).toBeGreaterThan(25);
      expect(await img.getAttribute("loading")).toBe("lazy");
      expect(await img.getAttribute("fetchpriority")).toBe("low");
    }
    expect(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
    ).toBe(true);
    expect(
      await page.locator("#about").evaluate((e) => getComputedStyle(e).color),
    ).toBe("rgb(38, 55, 46)");
    expect(
      await page
        .locator("#manifesto-title")
        .evaluate((e) => getComputedStyle(e).fontFamily),
    ).toContain("Amiri");
    expect(
      await page
        .locator("#manifesto-title")
        .evaluate((e) => getComputedStyle(e).letterSpacing),
    ).toBe("normal");
    // R19 includes the accepted H08 scene; the 2D guard is unchanged.
    expect(await page.locator("canvas").count()).toBe(0);
    expect(await page.locator('[data-home-story="H08"]').count()).toBe(1);
    expect(await page.locator('[data-home-story="H04"]').count()).toBe(1);
    expect(await page.locator('[data-home-story="H07"]').count()).toBe(1);
    expect((await new AxeBuilder({ page }).analyze()).violations).toEqual([]);
  }
});

test("R05: mobile reading order and 4:5 crop; tablet/desktop 16:10 and an independent 3:4 detail", async ({
  page,
}) => {
  for (const [width, height] of layouts) {
    await page.setViewportSize({ width, height });
    await ready(page);
    await loadPlace(page);
    const g = await page.locator("#place").evaluate((e) => {
      const r = (s: string) => e.querySelector(s)!.getBoundingClientRect();
      const wide = e
        .querySelector("picture")!
        .parentElement!.getBoundingClientRect();
      const detail = r("[data-story-detail-visual]");
      return {
        loc: r("p").top,
        image: wide.top,
        copy: r("h2").top,
        detail: r("[data-story-detail]").top,
        ratio: wide.width / wide.height,
        detailRatio: detail.width / detail.height,
        src: e.querySelector("picture img")!.getAttribute("src"),
        selected: (e.querySelector("picture img") as HTMLImageElement)
          .currentSrc,
      };
    });
    expect(g.detailRatio).toBeCloseTo(0.75, 2);
    expect(g.ratio).toBeCloseTo(width < 600 ? 0.8 : 1.6, 2);
    expect(g.selected).toMatch(
      width < 600 ? /place-rf-mobile/ : /place-rf-wide/,
    );
    if (width < 600) {
      expect(g.loc).toBeLessThan(g.image);
      expect(g.image).toBeLessThan(g.copy);
      expect(g.copy).toBeLessThan(g.detail);
    }
  }
});

test("R05: no JavaScript retains the complete journey, real images, useful anchors and a non-obscuring header", async ({
  browser,
}) => {
  for (const [width, height] of layouts) {
    const c = await browser.newContext({
      javaScriptEnabled: false,
      viewport: { width, height },
    });
    const p = await c.newPage();
    await ready(p);
    await loadPlace(p);
    await expect(p.locator("#manifesto-title")).toBeVisible();
    await expect(p.locator("#place-title")).toBeVisible();
    expect(
      await p
        .locator(".opening-header")
        .evaluate((e) => getComputedStyle(e).position),
    ).toBe("absolute");
    await p.locator('#about a[href="#place"]').click();
    await expect(p).toHaveURL(/#place$/);
    await expect(p.locator("#place")).toBeInViewport();
    expect(await p.locator("video").getAttribute("src")).toBeNull();
    expect(
      await p.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
    ).toBe(true);
    await c.close();
  }
});

test("R05: 200% text reflows at the four artboards and intermediate desktop/tablet breakpoints", async ({
  page,
}) => {
  for (const width of [320, 390, 600, 768, 900, 959, 1024, 1200, 1440, 1920]) {
    await page.setViewportSize({ width, height: 900 });
    await ready(page);
    await page.evaluate(
      () => (document.documentElement.style.fontSize = "200%"),
    );
    await loadPlace(page);
    expect(
      await page.evaluate(() => document.documentElement.scrollWidth),
      `overflow at ${width}`,
    ).toBeLessThanOrEqual(width);
    for (const s of ["#about", "#place", "#manifesto-title", "#place-title"]) {
      const g = await page.locator(s).evaluate((e) => ({
        w: e.getBoundingClientRect().width,
        scroll: e.scrollWidth,
      }));
      expect(g.scroll, `${s} at ${width}`).toBeLessThanOrEqual(
        Math.ceil(g.w) + 1,
      );
    }
    await page.locator("#about a").click();
    await expect(page).toHaveURL(/#place$/);
    await page.evaluate(() =>
      document.documentElement.style.removeProperty("font-size"),
    );
  }
});

test("R05: exact quiet motion poses, 420ms, no opacity changes, one entry and no reverse replay", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.addInitScript(() => {
    const original = Element.prototype.animate;
    (window as unknown as { __storyRuns: unknown[] }).__storyRuns = [];
    Element.prototype.animate = function (frames, options) {
      if (this.matches("[data-story-rule],[data-story-detail-visual]"))
        (window as unknown as { __storyRuns: unknown[] }).__storyRuns.push({
          kind: this.hasAttribute("data-story-rule") ? "rule" : "detail",
          frames,
          options,
          origin: getComputedStyle(this).transformOrigin,
          width: this.getBoundingClientRect().width,
        });
      return original.call(this, frames, options);
    };
  });
  await ready(page);
  await page.locator("[data-story-rule]").scrollIntoViewIfNeeded();
  await expect(page.locator("[data-story-rule]")).toHaveAttribute(
    "data-story-runs",
    "1",
  );
  await page.locator("[data-story-detail]").scrollIntoViewIfNeeded();
  await expect(page.locator("[data-story-detail-visual]")).toHaveAttribute(
    "data-story-motion",
    "complete",
  );
  const runs = await page.evaluate(
    () =>
      (
        window as unknown as {
          __storyRuns: {
            kind: string;
            frames: Keyframe[];
            options: KeyframeAnimationOptions;
            origin: string;
            width: number;
          }[];
        }
      ).__storyRuns,
  );
  expect(runs).toHaveLength(2);
  expect(runs[0].frames).toEqual([
    { transform: "scaleX(0)" },
    { transform: "scaleX(1)" },
  ]);
  expect(parseFloat(runs[0].origin)).toBeCloseTo(runs[0].width, 0);
  expect(runs[1].frames).toEqual([
    { transform: "translateY(18px)" },
    { transform: "translateY(0)" },
  ]);
  expect(
    runs.every(
      (r) =>
        r.options.duration === 420 &&
        !r.frames.some((f) => f.opacity !== undefined),
    ),
  ).toBe(true);
  await page.evaluate(() => scrollTo(0, 0));
  await page.locator("[data-story-detail]").scrollIntoViewIfNeeded();
  expect(
    await page.evaluate(
      () =>
        (window as unknown as { __storyRuns: unknown[] }).__storyRuns.length,
    ),
  ).toBe(2);
  expect(
    await page
      .locator("#manifesto-title")
      .evaluate((e) => getComputedStyle(e).opacity),
  ).toBe("1");
});

test("R05: reduced motion and fast scroll keep every element visible without delayed intros", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await ready(page);
  await loadPlace(page);
  expect(
    await page
      .locator("[data-story-rule]")
      .evaluate((e) => getComputedStyle(e).transform),
  ).toBe("none");
  expect(
    await page
      .locator("[data-story-detail-visual]")
      .evaluate((e) => getComputedStyle(e).transform),
  ).toBe("none");
  expect(
    await page
      .locator("[data-story-detail-visual]")
      .getAttribute("data-story-runs"),
  ).toBeNull();
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.evaluate(() => scrollTo(0, 0));
  await page.locator("[data-story-detail]").scrollIntoViewIfNeeded();
  expect(
    await page
      .locator("[data-story-detail-visual]")
      .getAttribute("data-story-runs"),
  ).toBeNull();
  await page.reload();
  await page.evaluate(() => scrollTo(0, document.documentElement.scrollHeight));
  await page.waitForTimeout(500);
  expect(
    await page.locator("#about").evaluate((e) => getComputedStyle(e).opacity),
  ).toBe("1");
  expect(
    await page.locator("#place").evaluate((e) => getComputedStyle(e).opacity),
  ).toBe("1");
});

test("R05: failed photos retain their alt and dimensions; font failure and 200% remain usable", async ({
  browser,
}) => {
  const c = await browser.newContext({
    viewport: { width: 320, height: 700 },
    reducedMotion: "reduce",
  });
  const p = await c.newPage();
  await p.route("**/preview-media/place-*", (r) => r.abort());
  await p.route("**/*.woff2", (r) => r.abort());
  await p.goto("/opening");
  await p.evaluate(() => (document.documentElement.style.fontSize = "200%"));
  await p.locator("[data-story-detail]").scrollIntoViewIfNeeded();
  const image = p.locator('[data-home-story="H03"] picture img');
  await expect(image).toBeVisible();
  expect((await image.boundingBox())!.height).toBeGreaterThan(200);
  expect(await image.getAttribute("alt")).toContain("أريحا");
  await expect(p.locator("#manifesto-title")).toBeVisible();
  expect(
    await p.evaluate(() => document.documentElement.scrollWidth),
  ).toBeLessThanOrEqual(320);
  await p.locator("#about a").click();
  await expect(p).toHaveURL(/#place$/);
  await c.close();
});

test("R05: keyboard has a genuine place anchor; route interruption cleans all story resources", async ({
  page,
}) => {
  await ready(page);
  const link = page.locator("#about a");
  await link.focus();
  await page.keyboard.press("Enter");
  await expect(page).toHaveURL(/#place$/);
  await expect(page.locator("#place")).toBeInViewport();
  await page.locator('footer a[href="/contact"]').click();
  await expect(page).toHaveURL(/contact/);
  await expect
    .poll(() =>
      page.evaluate(() => window.__THARA_MOTION__?.snapshot().scopes ?? 0),
    )
    .toBe(0);
  await page.goBack();
  await expect(page.locator("#place-title")).toBeVisible();
  const s = await page.evaluate(() => window.__THARA_MOTION__?.snapshot());
  expect(s!.ids.filter((id) => id === "H02-H03")).toHaveLength(1);
});

test("R05: history restores the actual page after story, hero and header fragment navigation", async ({
  page,
}) => {
  for (const selector of [
    "#about a",
    '.opening-actions a[href="#booking"]',
    '.opening-actions a[href="#preview-collection"]',
  ]) {
    await page.setViewportSize({ width: 1440, height: 900 });
    await ready(page);
    const fragment = await page.locator(selector).getAttribute("href");
    await page.locator(selector).click();
    await expect(page).toHaveURL(new RegExp(`${fragment}$`));
    const anchorUrl = page.url();
    await page.locator('footer a[href="/contact"]').click();
    await expect(page.locator("#support-main")).toBeVisible();
    await page.goBack({ waitUntil: "commit" });
    await expect(page).toHaveURL(anchorUrl);
    await expect(page.locator("#place-title")).toBeVisible();
    await expect(page.locator("h1")).toHaveText("هنا، يتّسع الوقت.");
    await expect
      .poll(() =>
        page.evaluate(
          () =>
            window.__THARA_MOTION__
              ?.snapshot()
              .ids.filter((id) => id === "H02-H03").length,
        ),
      )
      .toBe(1);
  }
});
