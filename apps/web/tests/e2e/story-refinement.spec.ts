import { test, expect } from "@playwright/test";

test("R05 refinement: staggered Arabic ink stays separate from the paragraph and link", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  for (const width of [1100, 1200, 1440, 1920]) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto("/opening");
    await page.evaluate(() => document.fonts.ready);
    const collisions = await page.locator("#about").evaluate((section) => {
      const textRect = (e: Element) => {
        const range = document.createRange();
        range.selectNodeContents(e);
        return [...range.getClientRects()].filter((r) => r.width > 1);
      };
      const title = [...section.querySelectorAll("h2 > span")].flatMap(
        textRect,
      );
      const copy = [
        section.querySelector("div > p")!,
        section.querySelector("a")!,
      ].flatMap(textRect);
      return title.some((a) =>
        copy.some(
          (b) =>
            a.left < b.right &&
            a.right > b.left &&
            a.top < b.bottom &&
            a.bottom > b.top,
        ),
      );
    });
    expect(collisions, `Arabic ink/copy collision at ${width}`).toBe(false);
  }
});

test("R05 refinement: native wide-image depth is bounded, reversible and leaves the frame and text stationary", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/opening");
  const frame = page.locator("[data-story-depth-frame]");
  await frame.scrollIntoViewIfNeeded();
  await expect(page.locator("#place")).toHaveAttribute(
    "data-story-depth",
    "on",
  );
  const measure = () =>
    page.evaluate(() => {
      const frame = document.querySelector("[data-story-depth-frame]")!;
      const image = frame.querySelector("img")!;
      const h2 = document.querySelector("#place-title")!;
      const box = frame.getBoundingClientRect();
      const transform = getComputedStyle(image).transform;
      return {
        y: transform === "none" ? 0 : new DOMMatrixReadOnly(transform).m42,
        height: box.height,
        frameY: box.top + scrollY,
        titleY: h2.getBoundingClientRect().top + scrollY,
        animations: image.getAnimations().length,
      };
    });
  await page.waitForTimeout(80);
  const initial = await measure();
  await page.evaluate(() => scrollBy(0, 180));
  await page.waitForTimeout(80);
  const forward = await measure();
  await page.evaluate(() => scrollBy(0, -180));
  await page.waitForTimeout(80);
  const reverse = await measure();
  for (const state of [initial, forward, reverse]) {
    expect(Math.abs(state.y)).toBeLessThanOrEqual(12.01);
    expect(state.height).toBeCloseTo(initial.height, 1);
    expect(state.frameY).toBeCloseTo(initial.frameY, 1);
    expect(state.titleY).toBeCloseTo(initial.titleY, 1);
    expect(state.animations).toBe(1);
  }
  expect(Math.abs(forward.y - initial.y)).toBeGreaterThan(0.5);
  expect(reverse.y).toBeCloseTo(initial.y, 1);
  await page.evaluate(() => {
    document.documentElement.dataset.motion = "paused";
    document.dispatchEvent(new Event("thara:motion-policy"));
  });
  await expect(page.locator("#place")).toHaveAttribute(
    "data-story-depth",
    "off",
  );
  expect((await measure()).animations).toBe(0);
  await page.evaluate(() => {
    document.documentElement.dataset.motion = "normal";
    document.dispatchEvent(new Event("thara:motion-policy"));
  });
  await expect(page.locator("#place")).toHaveAttribute(
    "data-story-depth",
    "on",
  );
  await page.emulateMedia({ reducedMotion: "reduce" });
  await expect(page.locator("#place")).toHaveAttribute(
    "data-story-depth",
    "off",
  );
  expect((await measure()).animations).toBe(0);
});

test("R05 refinement: depth stops outside the frame and under an open menu", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/opening");
  await page.locator("[data-story-depth-frame]").scrollIntoViewIfNeeded();
  await expect(page.locator("#place")).toHaveAttribute(
    "data-story-depth",
    "on",
  );
  await page.getByRole("button", { name: "فتح قائمة ثرا" }).click();
  await expect(page.locator("#place")).toHaveAttribute(
    "data-story-depth",
    "off",
  );
  await page.keyboard.press("Escape");
  await expect(page.locator("#place")).toHaveAttribute(
    "data-story-depth",
    "on",
  );
  await page.evaluate(() => scrollTo(0, 0));
  await expect(page.locator("#place")).toHaveAttribute(
    "data-story-depth",
    "off",
  );
  expect(
    await page
      .locator("[data-story-depth-frame] img")
      .evaluate((i) => i.getAnimations().length),
  ).toBe(0);
});

test("R05 refinement: phone reading order and enlarged-text detail layout remain complete", async ({
  browser,
}) => {
  for (const width of [320, 390]) {
    const context = await browser.newContext({
      viewport: { width, height: 844 },
      isMobile: true,
      hasTouch: true,
    });
    const page = await context.newPage();
    await page.goto("/opening");
    await page.locator("[data-story-detail]").scrollIntoViewIfNeeded();
    await expect(page.locator("#place")).toHaveAttribute(
      "data-story-depth",
      "off",
    );
    await page.evaluate(() => document.fonts.ready);
    for (const factor of [1, 2]) {
      await page.evaluate(
        (z) => (document.documentElement.style.fontSize = `${z * 100}%`),
        factor,
      );
      const state = await page.locator("#place").evaluate((s) => {
        const r = (selector: string) =>
          s.querySelector(selector)!.getBoundingClientRect();
        const caption = s.querySelector("[data-story-detail] figcaption")!;
        return {
          main: r("[data-story-depth-frame]").top,
          title: r("h2").top,
          body: r("h2 + p").top,
          detail: r("[data-story-detail]").top,
          caption: caption.scrollWidth,
          captionWidth: caption.getBoundingClientRect().width,
          overflow: document.documentElement.scrollWidth - innerWidth,
        };
      });
      expect(state.title).toBeGreaterThan(state.main);
      expect(state.body).toBeGreaterThan(state.title);
      expect(state.detail).toBeGreaterThan(state.body);
      expect(state.caption).toBeLessThanOrEqual(Math.ceil(state.captionWidth));
      expect(state.overflow).toBe(0);
      if (factor === 1) {
        const balanced = await page
          .locator("[data-story-detail] figcaption")
          .evaluate((e) => {
            const text = e.firstChild!;
            const rect = (word: string) => {
              const start = text.textContent!.indexOf(word);
              const range = document.createRange();
              range.setStart(text, start);
              range.setEnd(text, start + word.length);
              return range.getBoundingClientRect().top;
            };
            return Math.abs(rect("من") - rect("قرب")) < 2;
          });
        expect(
          balanced,
          "the caption must not strand قرب on its own line",
        ).toBe(true);
      }
    }
    await context.close();
  }
});

test("R05 refinement: unsupported timeline leaves a static, fully usable composition", async ({
  page,
}) => {
  await page.addInitScript(() => {
    const original = CSS.supports.bind(CSS);
    CSS.supports = ((...args: [string, string?]) =>
      args[0].includes("animation-timeline")
        ? false
        : args.length === 2
          ? original(args[0], args[1]!)
          : original(args[0])) as typeof CSS.supports;
  });
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/opening");
  await page.locator("[data-story-depth-frame]").scrollIntoViewIfNeeded();
  await expect(page.locator("#place")).toHaveAttribute(
    "data-story-depth",
    "off",
  );
  expect(
    await page
      .locator("[data-story-depth-frame] img")
      .evaluate((e) => getComputedStyle(e).transform),
  ).toBe("none");
  await expect(page.locator("#place-title")).toBeVisible();
});
