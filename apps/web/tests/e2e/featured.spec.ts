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
      reveal.getByRole("link", { name: "استفسر عن الإقامة" }),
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
          innerWidth < 600 ? "featured-mobile" : "featured-wide",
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

async function readyFeatured(page: import("@playwright/test").Page) {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/opening");
  await page.waitForFunction(() =>
    window.__THARA_MOTION__?.snapshot().ids.includes("H04-S02"),
  );
  await page.evaluate(() =>
    scrollTo(
      0,
      document.querySelector("[data-featured-stage]")!.getBoundingClientRect()
        .top +
        scrollY -
        innerHeight * 0.8,
    ),
  );
  await expect(page.locator("[data-featured-stage]")).toHaveAttribute(
    "data-pin",
    "active",
  );
  return page.locator("[data-featured-stage]");
}
async function atProgress(
  page: import("@playwright/test").Page,
  progress: number,
) {
  const stage = page.locator("[data-featured-stage]");
  const data = await stage.evaluate((e: HTMLElement) => ({
    start: Number(e.dataset.scrollStart),
    range: Number(e.dataset.scrollRange),
  }));
  await page.evaluate(
    ({ start, range, progress }) => scrollTo(0, start + range * progress),
    { ...data, progress },
  );
  await expect
    .poll(async () => Number(await stage.getAttribute("data-progress")))
    .toBeCloseTo(Math.min(1, progress), 2);
}

test("R06-A S02 reaches all three exact states and reverses while frame/actions remain pinned", async ({
  page,
}) => {
  const stage = await readyFeatured(page);
  for (const [p, left, scale] of [
    [0, 58, 1.06],
    [0.45, 28, 1.035],
    [1, 0, 1],
    [0.45, 28, 1.035],
    [0, 58, 1.06],
  ]) {
    await atProgress(page, p);
    const view = await stage.evaluate((e) => {
      const media = e.querySelector<HTMLElement>("[data-featured-media]")!,
        img = media.querySelector("img")!,
        sticky = e.querySelector<HTMLElement>("[data-featured-sticky]")!;
      return {
        clip: getComputedStyle(media).clipPath,
        scale: new DOMMatrix(getComputedStyle(img).transform).a,
        top: sticky.getBoundingClientRect().top,
        offset:
          document.querySelector(".opening-header")!.getBoundingClientRect()
            .height + 16,
        bottom: sticky.getBoundingClientRect().bottom,
        range: Number((e as HTMLElement).dataset.scrollRange),
        total: e.getBoundingClientRect().height,
        height: sticky.getBoundingClientRect().height,
      };
    });
    const values = view.clip.match(/[\d.]+/g)!.map(Number);
    expect(values.length === 1 ? values[0] : values.at(-1)).toBeCloseTo(
      left,
      0,
    );
    expect(view.scale).toBeCloseTo(scale, 3);
    expect(Math.abs(view.top - view.offset)).toBeLessThan(1);
    expect(view.bottom).toBeLessThanOrEqual(900);
    expect(view.range).toBe(675);
    expect(view.total - view.height).toBeCloseTo(675, 0);
  }
  await atProgress(page, 1.1);
  expect(
    await stage
      .locator("[data-featured-sticky]")
      .evaluate((e) => e.getBoundingClientRect().top),
  ).toBeLessThan(96);
});

test("R06-A pause/modal preserves reserved geometry and resumes the same progress", async ({
  page,
}) => {
  const stage = await readyFeatured(page);
  await atProgress(page, 0.45);
  const height = await stage.evaluate((e) => e.getBoundingClientRect().height);
  await page.getByRole("button", { name: "فتح قائمة ثرا" }).click();
  await expect(stage).toHaveAttribute("data-pin", "static");
  expect(await stage.evaluate((e) => e.getBoundingClientRect().height)).toBe(
    height,
  );
  await page.keyboard.press("Escape");
  await expect(stage).toHaveAttribute("data-pin", "active");
  expect(Number(await stage.getAttribute("data-progress"))).toBeCloseTo(
    0.45,
    2,
  );
});

test("R06-A resize/reduced/200% remove sticky, extra range and clipping without stale resources", async ({
  page,
}) => {
  const stage = await readyFeatured(page);
  await atProgress(page, 0.45);
  await page.setViewportSize({ width: 768, height: 1024 });
  await expect(stage).toHaveAttribute("data-pin-eligible", "false");
  expect(
    await stage.evaluate((e) => getComputedStyle(e, "::after").height),
  ).toBe("0px");
  expect(
    await stage
      .locator("[data-featured-media]")
      .evaluate((e) => getComputedStyle(e).clipPath),
  ).toBe("none");
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.evaluate(() => scrollTo(0, 0));
  await expect(stage).toHaveAttribute("data-pin-eligible", "true");
  await page.evaluate(() => (document.documentElement.style.fontSize = "32px"));
  await page.dispatchEvent("body", "thara:motion-policy");
  await page.evaluate(() => window.dispatchEvent(new Event("resize")));
  await expect(stage).toHaveAttribute("data-pin-eligible", "false");
  await page.evaluate(() =>
    document.documentElement.style.removeProperty("font-size"),
  );
  await page.evaluate(() => window.dispatchEvent(new Event("resize")));
  await page.emulateMedia({ reducedMotion: "reduce" });
  await expect(stage).toHaveAttribute("data-pin", "static");
  expect(
    await stage.evaluate((e) => getComputedStyle(e, "::after").height),
  ).toBe("0px");
});

test("R06-A direct booking bypasses the reveal and Tab actions stay outside the mask", async ({
  page,
}) => {
  await page.goto("/opening#booking");
  await page.waitForFunction(() =>
    window.__THARA_MOTION__?.snapshot().ids.includes("H04-S02"),
  );
  const stage = page.locator("[data-featured-stage]");
  await expect(stage).toHaveAttribute("data-pin-eligible", "false");
  await expect(page.locator("#booking")).toBeInViewport();
  expect(
    await stage.evaluate((e) => getComputedStyle(e, "::after").height),
  ).toBe("0px");
  await readyFeatured(page);
  await atProgress(page, 0.45);
  await page
    .locator("#featured")
    .getByRole("link", { name: "اكتشف الفيلا" })
    .focus();
  await page.keyboard.press("Tab");
  await expect(
    page.locator("#featured").getByRole("link", { name: "استفسر عن الإقامة" }),
  ).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(page.locator("#booking")).toBeInViewport();
});

test("R06-A failed image keeps complete server geometry and truthful fallback", async ({
  page,
}) => {
  await page.route("**/preview-media/featured-*.webp", (r) => r.abort());
  await page.goto("/opening");
  await page.waitForFunction(() =>
    window.__THARA_MOTION__?.snapshot().ids.includes("H04-S02"),
  );
  await page.locator("#featured").scrollIntoViewIfNeeded();
  const stage = page.locator("[data-featured-stage]");
  await expect(stage).toHaveAttribute("data-media-failed", "true");
  await expect(stage).toHaveAttribute("data-pin-eligible", "false");
  expect(
    await stage.evaluate((e) => getComputedStyle(e, "::after").height),
  ).toBe("0px");
  await expect(
    page.locator("#featured").getByRole("link", { name: "استفسر عن الإقامة" }),
  ).toBeVisible();
});

test("R06-A cleanup is local across repeated route returns", async ({
  page,
}) => {
  for (let i = 0; i < 4; i++) {
    await readyFeatured(page);
    await atProgress(page, 0.45);
    await page
      .locator("#preview-scope")
      .getByRole("link", { name: /نظام التصميم/ })
      .click();
    await expect(page).toHaveURL(/design-system/);
    expect(
      await page.evaluate(
        () =>
          window.__THARA_MOTION__?.snapshot().ids.includes("H04-S02") ?? false,
      ),
    ).toBe(false);
    expect(await page.locator("[data-featured-stage]").count()).toBe(0);
  }
});

test("R06-A eligibility respects height, width, touch and unsupported animation fallback", async ({
  browser,
}) => {
  for (const [width, height, touch, expected] of [
    [1199, 900, false, false],
    [1200, 699, false, false],
    [1200, 700, false, true],
    [1440, 700, false, true],
    [1440, 900, true, false],
  ] as const) {
    const context = await browser.newContext({
      viewport: { width, height },
      hasTouch: touch,
    });
    const page = await context.newPage();
    await page.goto(
      `${process.env.PREVIEW_BASE_URL ?? "http://127.0.0.1:3000"}/opening`,
    );
    await page.waitForFunction(() =>
      window.__THARA_MOTION__?.snapshot().ids.includes("H04-S02"),
    );
    await page.evaluate(() =>
      scrollTo(
        0,
        document.querySelector("[data-featured-stage]")!.getBoundingClientRect()
          .top +
          scrollY -
          innerHeight * 0.8,
      ),
    );
    const stage = page.locator("[data-featured-stage]");
    await expect(stage).toHaveAttribute("data-media-ready", "true");
    await expect(stage).toHaveAttribute("data-pin-eligible", String(expected));
    if (expected) {
      const data = await stage.evaluate((e) => ({
        start: Number((e as HTMLElement).dataset.scrollStart),
        range: Number((e as HTMLElement).dataset.scrollRange),
      }));
      await page.evaluate(
        ({ start, range }) => scrollTo(0, start + range * 0.45),
        data,
      );
      await expect(stage).toHaveAttribute("data-pin", "active");
      expect(
        await stage
          .locator("[data-featured-sticky]")
          .evaluate((e) => e.getBoundingClientRect().bottom),
      ).toBeLessThanOrEqual(height + 1);
    }
    await context.close();
  }
  const context = await browser.newContext({
    viewport: { width: 1440, height: 900 },
  });
  const page = await context.newPage();
  await page.addInitScript(() =>
    Object.defineProperty(Element.prototype, "animate", {
      value: undefined,
      configurable: true,
    }),
  );
  await page.goto(
    `${process.env.PREVIEW_BASE_URL ?? "http://127.0.0.1:3000"}/opening`,
  );
  await page.waitForFunction(() =>
    window.__THARA_MOTION__?.snapshot().ids.includes("H04-S02"),
  );
  await page.locator("#featured").scrollIntoViewIfNeeded();
  const stage = page.locator("[data-featured-stage]");
  await expect(stage).toHaveAttribute("data-media-ready", "true");
  await expect(stage).toHaveAttribute("data-pin-eligible", "false");
  expect(
    await stage.evaluate((e) => getComputedStyle(e, "::after").height),
  ).toBe("0px");
  await context.close();
});

test("R06 refinement: v1 inquiry uses the existing WhatsApp number without booking API or automatic sending", async ({
  page,
}) => {
  const operational: string[] = [];
  page.on("request", (request) => {
    if (/\/api\/|neon|supabase|villa-booking-platform/.test(request.url()))
      operational.push(request.url());
  });
  await page.goto("/opening");
  await page.locator('.opening-actions a[href="#booking"]').click();
  // R09 replaces the footer stub with native editorial topic controls and a
  // disclosure fallback. The v1 invariant is no PII collection or booking API.
  const inquiry = page.locator("#booking [data-inquiry-open]:visible");
  await expect(inquiry).toBeVisible();
  const url = new URL((await inquiry.getAttribute("href"))!);
  expect(url.pathname).toBe("/972584429998");
  expect(url.searchParams.get("text")).toContain("أود الاستفسار");
  await expect(inquiry).toHaveAttribute("target", "_blank");
  await expect(inquiry).toHaveAttribute("rel", "noopener noreferrer");
  await expect(
    page.locator('#booking input:not([type="radio"]), #booking form'),
  ).toHaveCount(0);
  expect(operational).toEqual([]);
});

test("R06 refinement: static phone and reduced fallback do no synchronous stage geometry work on scroll", async ({
  page,
}) => {
  for (const [width, reduced] of [
    [390, false],
    [1440, true],
  ] as const) {
    await page.setViewportSize({ width, height: 900 });
    await page.emulateMedia({
      reducedMotion: reduced ? "reduce" : "no-preference",
    });
    await page.goto("/opening");
    await page.waitForFunction(() =>
      (
        window as Window & {
          __THARA_MOTION__?: { snapshot: () => { ids: string[] } };
        }
      ).__THARA_MOTION__
        ?.snapshot()
        .ids.includes("H04-S02"),
    );
    await page.evaluate(() =>
      scrollTo(
        0,
        document.querySelector("[data-featured-stage]")!.getBoundingClientRect()
          .top +
          scrollY -
          innerHeight * 0.5,
      ),
    );
    await expect(page.locator("[data-featured-stage]")).toHaveAttribute(
      "data-media-ready",
      "true",
    );
    const reads = await page
      .locator("[data-featured-stage]")
      .evaluate((stage) => {
        const original = stage.getBoundingClientRect;
        let count = 0;
        stage.getBoundingClientRect = function () {
          count++;
          return original.call(this);
        };
        window.dispatchEvent(new Event("scroll"));
        stage.getBoundingClientRect = original;
        return count;
      });
    expect(reads).toBe(0);
  }
});
