import { test, expect, type Page } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
const root = "[data-gallery-index]";
async function ready(page: Page, width = 1440) {
  await page.setViewportSize({ width, height: width < 600 ? 844 : 1000 });
  await page.goto("/opening");
  await page.locator("#gallery").scrollIntoViewIfNeeded();
  await expect(page.locator(root)).toHaveAttribute(
    "data-gallery-status",
    "ready",
  );
  await page
    .locator("[data-gallery-frame] picture img")
    .evaluate((i: HTMLImageElement) => i.decode());
}
async function index(page: Page, value: number) {
  await expect(page.locator(root)).toHaveAttribute(
    "data-gallery-index",
    String(value),
  );
  await expect(page.locator(root)).toHaveAttribute(
    "data-gallery-status",
    "ready",
  );
}
function choice(page: Page, n: number) {
  return page.getByRole("button", {
    name: new RegExp(
      `^الصورة ${(n + 1).toLocaleString("ar", { minimumIntegerDigits: 2, numberingSystem: "arab" })}:`,
    ),
  });
}

for (const width of [1440, 768, 390, 320]) {
  test(`R07 base: fixed geometry, Arabic, targets and axe at ${width}`, async ({
    page,
  }) => {
    await ready(page, width);
    await page.evaluate(() => document.fonts.ready);
    const frame = (await page.locator("[data-gallery-frame]").boundingBox())!;
    expect(frame.width / frame.height).toBeCloseTo(
      width >= 1200 ? 1.5 : width >= 600 ? 4 / 3 : 0.8,
      2,
    );
    if (width === 1440) expect(frame.width).toBeCloseTo(845.33, 0);
    expect(await page.locator("html").getAttribute("dir")).toBe("rtl");
    expect(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
    ).toBe(true);
    await expect(page.locator("#gallery h2")).toHaveText("من زاوية إلى أخرى.");
    for (const button of await page.locator("#gallery button").all()) {
      const box = (await button.boundingBox())!;
      expect(box.width).toBeGreaterThanOrEqual(44);
      expect(box.height).toBeGreaterThanOrEqual(44);
    }
    if (width < 600) {
      const next = (await page
        .getByRole("button", { name: "الصورة التالية", exact: true })
        .boundingBox())!;
      expect(next.y).toBeGreaterThan(frame.y + frame.height);
    }
    expect(
      (await new AxeBuilder({ page }).include("#gallery").analyze()).violations,
    ).toEqual([]);
  });
}

test("R07 base: no-JS photo grid, real full-image links and no invented villa identity", async ({
  browser,
}) => {
  const context = await browser.newContext({
    javaScriptEnabled: false,
    viewport: { width: 390, height: 844 },
  });
  const page = await context.newPage();
  await page.goto("/opening#gallery");
  await expect(page.locator("#gallery h2")).toBeVisible();
  await expect(page.locator("#gallery img:visible")).toHaveCount(5);
  await expect(page.locator("#gallery button:visible")).toHaveCount(0);
  const links = await page
    .locator('#gallery a[href$="-expanded.webp"]')
    .evaluateAll((a) => a.map((e) => (e as HTMLAnchorElement).href));
  expect(new Set(links).size).toBe(5);
  for (const url of links)
    expect((await page.request.get(url)).status()).toBe(200);
  await expect(page.locator("#gallery")).toContainText(
    "الصور لا توثّق الفيلا المميزة",
  );
  await context.close();
});

test("R07 A: next/previous use exact DEC-H06 clips, 420ms and one announced image", async ({
  page,
}) => {
  await ready(page);
  for (const [name, start, expected] of [
    ["الصورة التالية", "inset(0px 0px 0px 100%)", 1],
    ["الصورة السابقة", "inset(0px 100% 0px 0px)", 0],
  ] as const) {
    await page.getByRole("button", { name, exact: true }).click();
    await expect(page.locator(root)).toHaveAttribute(
      "data-gallery-status",
      "revealing",
    );
    const anim = await page
      .locator('[data-gallery-frame] img[aria-hidden="true"]')
      .evaluate((e) => {
        const a = e.getAnimations()[0];
        return {
          duration: a.effect!.getTiming().duration,
          start: (a.effect as KeyframeEffect).getKeyframes()[0].clipPath,
        };
      });
    expect(anim.duration).toBe(420);
    expect(anim.start).toBe(start);
    await expect(
      page.locator('[data-gallery-frame] img:not([aria-hidden="true"])'),
    ).toHaveCount(1);
    await index(page, expected);
  }
});

test("R07 A: late decode cannot replace a newer intent; 20 rapid choices stay coherent", async ({
  page,
}) => {
  await page.addInitScript(() => {
    const original = HTMLImageElement.prototype.decode;
    HTMLImageElement.prototype.decode = function () {
      const isPassage = this.src.includes("passage");
      return original
        .call(this)
        .then(
          () =>
            new Promise<void>((resolve) =>
              setTimeout(resolve, isPassage ? 1500 : 180),
            ),
        );
    };
  });
  await ready(page);
  await choice(page, 1).click();
  await expect(page.locator(root)).toHaveAttribute(
    "data-gallery-status",
    "loading",
  );
  await expect(page.locator(root)).toHaveAttribute("data-gallery-index", "0");
  const sequence = [2, 1, 4, 0, 2, 3, 4, 1, 2, 4, 0, 3, 2, 1, 4, 0, 2, 4, 1, 3];
  await page.locator("#gallery").evaluate((e, choices) => {
    const buttons = e.querySelectorAll<HTMLButtonElement>("[aria-pressed]");
    for (const i of choices) buttons[i].click();
  }, sequence);
  await index(page, 3);
  await page.waitForTimeout(1700);
  await index(page, 3);
  await expect(choice(page, 3)).toHaveAttribute("aria-pressed", "true");
  await expect(
    page.locator("[data-gallery-frame] picture img"),
  ).toHaveAttribute("alt", /سرير/);
});

test("R07 A: failed replacement retains old image/count, retry and later navigation work", async ({
  page,
}) => {
  await page.route("**/gallery-rest-*.webp", (route) =>
    route.request().url().includes("thumb") ? route.continue() : route.abort(),
  );
  await ready(page);
  await choice(page, 3).click();
  await expect(page.locator(root)).toHaveAttribute(
    "data-gallery-status",
    "error",
  );
  await expect(page.locator(root)).toHaveAttribute("data-gallery-index", "0");
  await expect(
    page.locator("[data-gallery-frame] picture img"),
  ).toHaveAttribute("alt", /جلسة/);
  await page.unroute("**/gallery-rest-*.webp");
  await page
    .getByRole("button", { name: "إعادة المحاولة", exact: true })
    .click();
  await index(page, 3);
  await page
    .getByRole("button", { name: "الصورة التالية", exact: true })
    .click();
  await index(page, 4);
});

test("R07 base: failed first image preserves dimensions and offers recovery", async ({
  page,
}) => {
  await page.route("**/gallery-threshold-*.webp", (route) => route.abort());
  await page.goto("/opening");
  await page.locator("#gallery").scrollIntoViewIfNeeded();
  const before = (await page.locator("[data-gallery-frame]").boundingBox())!;
  await expect(page.getByText("تعذر عرض الصورة الحالية.")).toBeVisible();
  await page.unroute("**/gallery-threshold-*.webp");
  await page
    .getByRole("button", { name: "إعادة المحاولة", exact: true })
    .click();
  await expect(page.getByText("تعذر عرض الصورة الحالية.")).toHaveCount(0);
  await page
    .locator("[data-gallery-frame] picture img")
    .evaluate((i: HTMLImageElement) => i.decode());
  expect(
    (await page.locator("[data-gallery-frame]").boundingBox())!.height,
  ).toBe(before.height);
});

test("R07 A: reduced and unsupported WAAPI keep direct selection usable", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await ready(page);
  await choice(page, 2).click();
  await index(page, 2);
  expect(
    await page
      .locator("[data-gallery-frame]")
      .evaluate((e) => e.getAnimations({ subtree: true }).length),
  ).toBe(0);
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.evaluate(() => {
    Element.prototype.animate =
      undefined as unknown as typeof Element.prototype.animate;
  });
  await choice(page, 4).click();
  await index(page, 4);
});

test("R07 A: reduced motion switched mid-reveal finishes the chosen image", async ({
  page,
}) => {
  await ready(page);
  await choice(page, 2).click();
  await expect(page.locator(root)).toHaveAttribute(
    "data-gallery-status",
    "revealing",
  );
  await page.emulateMedia({ reducedMotion: "reduce" });
  await index(page, 2);
  await expect(page.locator("[data-gallery-frame] img")).toHaveCount(1);
});

test("R07 A: expanded original loads only on demand, 240/180ms dialog, Escape and exact focus return", async ({
  page,
}) => {
  // Observe the native animation at creation. Sampling getAnimations() after
  // a 180ms close races the renderer and can inspect an already finished one.
  await page.addInitScript(() => {
    const timings: { closing: boolean; duration: unknown }[] = [];
    (window as unknown as { dialogTimings: typeof timings }).dialogTimings =
      timings;
    const native = Element.prototype.animate;
    Element.prototype.animate = function (frames, options) {
      const animation = native.call(this, frames, options);
      if (this instanceof HTMLDialogElement)
        timings.push({
          closing: this.hasAttribute("data-closing"),
          duration: animation.effect?.getTiming().duration,
        });
      return animation;
    };
  });
  const expanded: string[] = [];
  page.on("request", (r) => {
    if (r.url().includes("-expanded.webp")) expanded.push(r.url());
  });
  await ready(page);
  expect(expanded).toEqual([]);
  const trigger = page.getByRole("link", { name: "عرض الصورة بحجم أكبر" });
  await trigger.click();
  const modal = page.getByRole("dialog", { name: "صور المكان" });
  await expect(modal).toBeVisible();
  expect(
    await page.evaluate(
      () =>
        (
          window as unknown as {
            dialogTimings: { closing: boolean; duration: number }[];
          }
        ).dialogTimings.find((entry) => !entry.closing)?.duration,
    ),
  ).toBe(240);
  await expect.poll(() => expanded.length).toBeGreaterThan(0);
  await expect(modal.locator("img")).toHaveCSS("object-fit", "contain");
  expect(
    (await new AxeBuilder({ page }).include("dialog").analyze()).violations,
  ).toEqual([]);
  await page.keyboard.press("Escape");
  await expect
    .poll(() =>
      page.evaluate(
        () =>
          (
            window as unknown as {
              dialogTimings: { closing: boolean; duration: number }[];
            }
          ).dialogTimings.find((entry) => entry.closing)?.duration,
      ),
    )
    .toBe(180);
  await expect(modal).toHaveCount(0);
  await expect(trigger).toBeFocused();
  expect(new URL(page.url()).hash).not.toBe("#gallery-view");
  expect(await page.evaluate(() => document.body.style.overflow)).toBe("");
});

test("R07 A: dialog focus trap, RTL keys single-step, shared index and browser Back", async ({
  page,
}) => {
  await ready(page);
  await page.getByRole("link", { name: "عرض الصورة بحجم أكبر" }).click();
  const modal = page.getByRole("dialog");
  await expect(modal).toBeVisible();
  await expect(
    modal.getByRole("button", { name: "إغلاق عرض الصورة" }),
  ).toBeFocused();
  await page.keyboard.press("Shift+Tab");
  await expect(
    modal.getByRole("button", { name: "الصورة التالية" }),
  ).toBeFocused();
  await page.keyboard.press("Tab");
  await expect(
    modal.getByRole("button", { name: "إغلاق عرض الصورة" }),
  ).toBeFocused();
  await page.keyboard.press("ArrowLeft");
  await index(page, 1);
  await expect(modal.locator("img")).toHaveAttribute("alt", /درج/);
  await page.keyboard.press("ArrowRight");
  await index(page, 0);
  await page.goBack();
  await expect(modal).toHaveCount(0);
  await expect(
    page.getByRole("link", { name: "عرض الصورة بحجم أكبر" }),
  ).toBeFocused();
});

test("R07 A: expanded decode failure keeps old selection and navigation recovers", async ({
  page,
}) => {
  await ready(page);
  await page.getByRole("link", { name: "عرض الصورة بحجم أكبر" }).click();
  const modal = page.getByRole("dialog");
  await expect(modal).toBeVisible();
  await page.route("**/gallery-passage-expanded.webp", (r) => r.abort());
  await modal.getByRole("button", { name: "الصورة التالية" }).click();
  await expect(page.locator(root)).toHaveAttribute(
    "data-gallery-status",
    "error",
  );
  await expect(page.locator(root)).toHaveAttribute("data-gallery-index", "0");
  await modal.getByRole("button", { name: "الصورة التالية" }).click();
  await index(page, 2);
  await page.keyboard.press("Escape");
});

test("R07 A: only current and next preload; no gallery autoplay, no full-size speculative loads", async ({
  page,
}) => {
  const images = new Set<string>();
  page.on("request", (r) => {
    const url = r.url();
    if (/gallery-.*\.webp/.test(url) && !url.includes("-thumb"))
      images.add(url.split("/").at(-1)!);
  });
  await page.goto("/opening");
  await page.waitForTimeout(400);
  expect([...images]).toEqual([]);
  await page.locator("#gallery").scrollIntoViewIfNeeded();
  await expect
    .poll(() => [...images].some((s) => s.includes("passage")))
    .toBe(true);
  expect([...images].every((s) => /gallery-(threshold|passage)-/.test(s))).toBe(
    true,
  );
  await page.waitForTimeout(2200);
  await index(page, 0);
  await page.locator("#opening-title").focus();
  await page.keyboard.press("ArrowLeft");
  await index(page, 0);
});

test("R07 A: phone real touch vertical scrolling, horizontal swipe and button alternative", async ({
  browser,
}) => {
  const context = await browser.newContext({
    viewport: { width: 390, height: 844 },
    isMobile: true,
    hasTouch: true,
  });
  const page = await context.newPage();
  await ready(page, 390);
  await page.locator("[data-gallery-frame]").scrollIntoViewIfNeeded();
  const client = await context.newCDPSession(page);
  const frame = (await page.locator("[data-gallery-frame]").boundingBox())!;
  async function swipe(x: number, y: number, dx: number, dy: number) {
    await client.send("Input.dispatchTouchEvent", {
      type: "touchStart",
      touchPoints: [{ x, y }],
    });
    for (let i = 1; i <= 6; i++)
      await client.send("Input.dispatchTouchEvent", {
        type: "touchMove",
        touchPoints: [{ x: x + (dx * i) / 6, y: y + (dy * i) / 6 }],
      });
    await client.send("Input.dispatchTouchEvent", {
      type: "touchEnd",
      touchPoints: [],
    });
  }
  const before = await page.evaluate(() => scrollY);
  await swipe(
    frame.x + frame.width / 2,
    Math.min(650, frame.y + frame.height * 0.6),
    2,
    -120,
  );
  await expect
    .poll(() => page.evaluate(() => scrollY))
    .toBeGreaterThan(before + 50);
  await index(page, 0);
  await page.locator("[data-gallery-frame]").scrollIntoViewIfNeeded();
  const f = (await page.locator("[data-gallery-frame]").boundingBox())!;
  await swipe(f.x + f.width * 0.8, Math.max(150, f.y + f.height / 2), -120, 2);
  await index(page, 1);
  await page
    .getByRole("button", { name: "الصورة التالية", exact: true })
    .click();
  await index(page, 2);
  await context.close();
});

test("R07: font doubling, 200 percent zoom and visible dialog controls on 320px phone", async ({
  page,
}) => {
  await ready(page, 320);
  await page.evaluate(() => {
    document.documentElement.style.fontSize = "200%";
  });
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= innerWidth,
    ),
  ).toBe(true);
  await page.getByRole("link", { name: "عرض الصورة بحجم أكبر" }).click();
  await expect(
    page.getByRole("dialog").getByRole("button", { name: "إغلاق عرض الصورة" }),
  ).toBeVisible();
  expect(
    await page
      .getByRole("dialog")
      .evaluate((e) => e.scrollWidth <= e.clientWidth),
  ).toBe(true);
  await page.keyboard.press("Escape");
});

test("R07: scroll return preserves choice without replay or global scroll work", async ({
  page,
}) => {
  await ready(page);
  await choice(page, 4).click();
  await index(page, 4);
  await page.locator("#opening-title").scrollIntoViewIfNeeded();
  await page.locator("#gallery").scrollIntoViewIfNeeded();
  await index(page, 4);
  expect(
    await page
      .locator("[data-gallery-frame]")
      .evaluate((e) => e.getAnimations({ subtree: true }).length),
  ).toBe(0);
});

test("R07: decode rejection, not just HTTP failure, keeps the previous photo", async ({
  page,
}) => {
  await page.addInitScript(() => {
    const original = HTMLImageElement.prototype.decode;
    HTMLImageElement.prototype.decode = function () {
      return this.src.includes("rest-")
        ? Promise.reject(
            new DOMException("Test decode failure", "EncodingError"),
          )
        : original.call(this);
    };
  });
  await ready(page);
  await choice(page, 3).click();
  await expect(page.locator(root)).toHaveAttribute(
    "data-gallery-status",
    "error",
  );
  await expect(page.locator(root)).toHaveAttribute("data-gallery-index", "0");
  await choice(page, 2).click();
  await index(page, 2);
});

test("R07: optional lightbox chunk failure leaves a focused full-photo link and usable gallery", async ({
  page,
}) => {
  await ready(page);
  await page.route("**/_next/static/chunks/*.js", (r) => r.abort());
  await page.getByRole("link", { name: "عرض الصورة بحجم أكبر" }).click();
  await expect(
    page.getByRole("link", { name: "فتح الصورة كاملة" }),
  ).toBeFocused();
  await expect(
    page.getByRole("link", { name: "فتح الصورة كاملة" }),
  ).toHaveAttribute("href", /threshold-expanded/);
  await page.getByRole("button", { name: "العودة إلى المعرض" }).click();
  await expect(
    page.getByRole("link", { name: "عرض الصورة بحجم أكبر" }),
  ).toBeFocused();
  await choice(page, 2).click();
  await index(page, 2);
});

test("R07: owner motion pause completes a pending reveal without delaying selection", async ({
  page,
}) => {
  await ready(page);
  await choice(page, 2).click();
  await expect(page.locator(root)).toHaveAttribute(
    "data-gallery-status",
    "revealing",
  );
  await page.evaluate(() => {
    document.documentElement.dataset.motion = "paused";
    document.dispatchEvent(new Event("thara:motion-policy"));
  });
  await index(page, 2);
  await choice(page, 4).click();
  await index(page, 4);
  expect(
    await page
      .locator("[data-gallery-frame]")
      .evaluate((e) => e.getAnimations({ subtree: true }).length),
  ).toBe(0);
});

test("R07: blocked client scripts keep all five full-image links available in server HTML", async ({
  page,
}) => {
  await page.route("**/_next/static/chunks/*.js", (r) => r.abort());
  await page.goto("/opening");
  await page.locator("#gallery").scrollIntoViewIfNeeded();
  await expect(page.locator("[data-gallery-enhanced]")).toHaveAttribute(
    "data-gallery-enhanced",
    "false",
  );
  await expect(page.locator("#gallery img:visible")).toHaveCount(5);
  await expect(page.locator('#gallery a[href$="-expanded.webp"]')).toHaveCount(
    5,
  );
  await expect(page.locator("#gallery button:visible")).toHaveCount(0);
});

test("R07: desktop text doubling reflows the folio instead of overlapping its photographic column", async ({
  page,
}) => {
  await ready(page, 1200);
  await page.evaluate(() => (document.documentElement.style.fontSize = "200%"));
  await page.evaluate(() => document.fonts.ready);
  const typography = await page.locator("#gallery h2").evaluate((e) => ({
    client: e.clientWidth,
    scroll: e.scrollWidth,
    size: parseFloat(getComputedStyle(e).fontSize),
  }));
  expect(typography.scroll).toBeLessThanOrEqual(typography.client + 1);
  expect(typography.size).toBeGreaterThanOrEqual(120);
  expect(
    await page
      .locator(root)
      .evaluate(
        (e) => getComputedStyle(e).gridTemplateColumns.split(" ").length,
      ),
  ).toBe(1);
});

test("R07: client-side route Back restores the committed photo; a fresh reload starts the gallery anew", async ({
  page,
}) => {
  await ready(page);
  await choice(page, 3).click();
  await index(page, 3);
  await page.locator('#preview-scope a[href="/design-system"]').click();
  await page.waitForURL("**/design-system");
  await page.goBack();
  await index(page, 3);
  await expect(
    page.locator("[data-gallery-frame] picture img"),
  ).toHaveAttribute("alt", /سرير/);
  await page.reload();
  await index(page, 0);
});

test("R07: settled responsive decode helpers do not accumulate detached DOM nodes", async ({
  page,
  context,
}, testInfo) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await ready(page);
  await page.evaluate(() => document.fonts.ready);
  const client = await context.newCDPSession(page);
  async function cycle(n: number) {
    for (let i = 0; i < n; i++) {
      await page
        .getByRole("button", { name: "الصورة التالية", exact: true })
        .click();
      await expect(page.locator(root)).toHaveAttribute(
        "data-gallery-status",
        "ready",
      );
    }
  }
  await cycle(5);
  await page.getByRole("link", { name: "عرض الصورة بحجم أكبر" }).click();
  await expect(page.getByRole("dialog")).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(page.getByRole("dialog")).toHaveCount(0);
  await page.waitForTimeout(150);
  await client.send("HeapProfiler.collectGarbage");
  const before = await client.send("Memory.getDOMCounters");
  await cycle(30);
  for (let i = 0; i < 10; i++) {
    await page.getByRole("link", { name: "عرض الصورة بحجم أكبر" }).click();
    await expect(page.getByRole("dialog")).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(page.getByRole("dialog")).toHaveCount(0);
  }
  await page.waitForTimeout(150);
  await client.send("HeapProfiler.collectGarbage");
  const after = await client.send("Memory.getDOMCounters");
  await testInfo.attach("responsive-decode-memory.json", {
    body: JSON.stringify({ before, after }),
    contentType: "application/json",
  });
  expect(after.nodes - before.nodes).toBeLessThan(40);
  expect(after.jsEventListeners - before.jsEventListeners).toBeLessThan(8);
});
