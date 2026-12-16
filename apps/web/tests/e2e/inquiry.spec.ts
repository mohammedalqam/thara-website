import { test, expect, type Page } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

async function ready(page: Page, width = 390) {
  await page.setViewportSize({ width, height: width < 600 ? 844 : 1000 });
  await page.goto("/opening#booking");
  await expect(page.locator("[data-inquiry-ready]")).toHaveAttribute(
    "data-inquiry-ready",
    "true",
  );
  await page.evaluate(() => document.fonts.ready);
}
const message = "[data-inquiry-message]";
const open = "[data-inquiry-open]:visible";

for (const width of [1440, 768, 390, 320]) {
  test(`R09: readable RTL composition, controls and axe at ${width}`, async ({
    page,
  }) => {
    await ready(page, width);
    await expect(page.locator("#booking")).toHaveAttribute(
      "data-home-story",
      "H07",
    );
    expect(await page.locator("html").getAttribute("dir")).toBe("rtl");
    expect(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
    ).toBe(true);
    await expect(page.locator("#booking h2")).toContainText("نبدأها بحديث.");
    for (const locator of [
      page.locator(open),
      page.getByRole("button", { name: "نسخ الرسالة" }),
      ...(await page.locator("#booking label").all()),
      page.locator("#booking summary"),
    ]) {
      const rect = (await locator.boundingBox())!;
      expect(rect.width).toBeGreaterThanOrEqual(44);
      expect(rect.height).toBeGreaterThanOrEqual(44);
    }
    expect(
      (await new AxeBuilder({ page }).include("#booking").analyze()).violations,
    ).toEqual([]);
  });
}

test("R09: every editorial topic produces the matching visible message and correct external handoff", async ({
  page,
}) => {
  await ready(page);
  for (const title of ["الموعد والتوفّر", "تفاصيل الفيلا", "ترتيبات الإقامة"]) {
    await page.getByText(title, { exact: true }).click();
    const url = new URL((await page.locator(open).getAttribute("href"))!);
    expect(url.origin).toBe("https://wa.me");
    expect(url.pathname).toBe("/972584429998");
    expect([...url.searchParams.keys()]).toEqual(["text"]);
    expect(url.searchParams.get("text")).toBe(
      await page.locator(message).innerText(),
    );
    await expect(
      page.getByRole("radio", { name: new RegExp(title) }),
    ).toBeChecked();
  }
  await expect(page.locator(open)).toHaveAttribute("target", "_blank");
  await expect(page.locator(open)).toHaveAttribute(
    "rel",
    "noopener noreferrer",
  );
  await expect(page.locator("#booking")).toContainText(
    "فتحه لا يعني إرسالها أو تأكيد حجز",
  );
  await expect(
    page.locator(
      "#booking form, #booking input[type=date], #booking input[type=tel], #booking input[type=email]",
    ),
  ).toHaveCount(0);
  expect(
    await page.evaluate(() => ({
      local: localStorage.length,
      session: sessionStorage.length,
    })),
  ).toEqual({ local: 0, session: 0 });
});

test("R09: native keyboard radio navigation, visible focus and recovery disclosure", async ({
  page,
}) => {
  await ready(page, 320);
  const first = page.getByRole("radio", { name: /الموعد والتوفّر/ });
  await first.focus();
  await page.keyboard.press("ArrowDown");
  await expect(
    page.getByRole("radio", { name: /تفاصيل الفيلا/ }),
  ).toBeChecked();
  await expect(page.locator(message)).toContainText("تفاصيل الفيلا");
  expect(
    await page
      .getByRole("radio", { name: /تفاصيل الفيلا/ })
      .evaluate((e) => getComputedStyle(e.closest("label")!).outlineStyle),
  ).toBe("solid");
  await page.locator("#booking summary").focus();
  await page.keyboard.press("Enter");
  await expect(page.locator("#booking details")).toHaveAttribute("open", "");
  await expect(page.locator("#booking details bdi")).toHaveText(
    "+972 58 442 9998",
  );
  await expect(page.locator("#booking details bdi")).toHaveAttribute(
    "dir",
    "ltr",
  );
});

test("R09: verified clipboard success is announced only after write resolves", async ({
  page,
}) => {
  await page.addInitScript(() =>
    Object.defineProperty(navigator, "clipboard", {
      configurable: true,
      value: {
        writeText: (text: string) => {
          (window as unknown as { copied: string }).copied = text;
          return Promise.resolve();
        },
      },
    }),
  );
  await ready(page);
  await page.getByText("ترتيبات الإقامة", { exact: true }).click();
  await page.getByRole("button", { name: "نسخ الرسالة" }).click();
  await expect(page.locator("#booking [role=status]")).toContainText(
    "نُسخت الرسالة",
  );
  expect(
    await page.evaluate(() => (window as unknown as { copied: string }).copied),
  ).toBe(await page.locator(message).innerText());
  await page.getByText("تفاصيل الفيلا", { exact: true }).click();
  await expect(page.locator("#booking [role=status]")).toBeEmpty();
});

test("R09: denied clipboard gives a labelled selected manual fallback and retains topic on resize", async ({
  page,
}) => {
  await page.addInitScript(() =>
    Object.defineProperty(navigator, "clipboard", {
      configurable: true,
      value: { writeText: () => Promise.reject(new Error("denied-for-test")) },
    }),
  );
  await ready(page, 320);
  await page.getByText("تفاصيل الفيلا", { exact: true }).click();
  await page.getByRole("button", { name: "نسخ الرسالة" }).click();
  const fallback = page.getByLabel("نص الرسالة للنسخ اليدوي");
  await expect(fallback).toBeFocused();
  await expect(fallback).toHaveValue(await page.locator(message).innerText());
  expect(
    await fallback.evaluate(
      (e: HTMLTextAreaElement) => e.selectionEnd - e.selectionStart,
    ),
  ).toBe((await fallback.inputValue()).length);
  await page.setViewportSize({ width: 844, height: 390 });
  await expect(
    page.getByRole("radio", { name: /تفاصيل الفيلا/ }),
  ).toBeChecked();
  await expect(fallback).toBeVisible();
  expect(
    (await new AxeBuilder({ page }).include("#booking").analyze()).violations,
  ).toEqual([]);
});

test("R09: a late copy result cannot announce stale text after a new topic", async ({
  page,
}) => {
  await page.addInitScript(() =>
    Object.defineProperty(navigator, "clipboard", {
      configurable: true,
      value: {
        writeText: () =>
          new Promise<void>((resolve) => {
            (window as unknown as { resolveCopy: () => void }).resolveCopy =
              resolve;
          }),
      },
    }),
  );
  await ready(page);
  await page.getByRole("button", { name: "نسخ الرسالة" }).click();
  await page.getByText("ترتيبات الإقامة", { exact: true }).click();
  await page.evaluate(() =>
    (window as unknown as { resolveCopy: () => void }).resolveCopy(),
  );
  await expect(page.locator("#booking [role=status]")).toBeEmpty();
  await expect(page.locator(message)).toContainText("ترتيبات الإقامة");
});

for (const blocked of [false, true]) {
  test(`R09: static external handoff survives ${blocked ? "blocked scripts" : "no JavaScript"}`, async ({
    browser,
  }) => {
    const context = await browser.newContext({
      javaScriptEnabled: blocked,
      viewport: { width: 320, height: 568 },
    });
    if (blocked)
      await context.route("**/*", (route) =>
        route.request().resourceType() === "script"
          ? route.abort()
          : route.continue(),
      );
    const page = await context.newPage();
    await page.goto("/opening#booking");
    await expect(page.locator("#booking h2")).toBeVisible();
    await expect(page.locator(open)).toBeVisible();
    await expect(page.locator("#booking fieldset")).toBeVisible();
    await expect(
      page.getByRole("button", { name: "نسخ الرسالة" }),
    ).toBeHidden();
    await page.getByText("تفاصيل الفيلا", { exact: true }).click();
    await expect(
      page.getByRole("radio", { name: /تفاصيل الفيلا/ }),
    ).toBeChecked();
    expect(
      new URL(
        (await page.locator(open).getAttribute("href"))!,
      ).searchParams.get("text"),
    ).toBe(await page.locator(message).innerText());
    await context.close();
  });
}

test("R09: reduced/paused feedback is instant and 20 choices issue no operational requests", async ({
  page,
}) => {
  const operational: string[] = [];
  page.on("request", (r) => {
    if (r.method() !== "GET" || /\/api\/|wa\.me|whatsapp\.com/.test(r.url()))
      operational.push(r.url());
  });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await ready(page);
  for (let i = 0; i < 20; i++)
    await page
      .getByText(i % 2 ? "تفاصيل الفيلا" : "ترتيبات الإقامة", { exact: true })
      .click();
  expect(
    await page
      .locator("#booking label")
      .last()
      .evaluate(
        (e) => getComputedStyle(e.lastElementChild!).transitionDuration,
      ),
  ).toBe("0s");
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.evaluate(() => {
    document.documentElement.dataset.motion = "paused";
  });
  expect(
    await page
      .locator("#booking label")
      .last()
      .evaluate(
        (e) => getComputedStyle(e.lastElementChild!).transitionDuration,
      ),
  ).toBe("0s");
  expect(operational).toEqual([]);
  await expect(page.locator(message)).toContainText("تفاصيل الفيلا");
});

test("R09: offline changes preserve context; outbound click is intercepted without contacting WhatsApp", async ({
  context,
  page,
}) => {
  await ready(page);
  await context.setOffline(true);
  await page.getByText("تفاصيل الفيلا", { exact: true }).click();
  await expect(page.locator(message)).toContainText("تفاصيل الفيلا");
  await context.setOffline(false);
  const intercepted = context.waitForEvent("request", {
    predicate: (r) => r.url().startsWith("https://wa.me/"),
  });
  await context.route("https://wa.me/**", (route) => route.abort());
  await page.locator(open).click();
  const r = await intercepted;
  expect(new URL(r.url()).searchParams.get("text")).toContain("تفاصيل الفيلا");
  await expect(page.locator("#booking [role=status]")).toBeEmpty();
});

test("R09: the accepted opening action lands on H07 with sufficient header clearance", async ({
  page,
}) => {
  await page.goto("/opening");
  await page.locator("#opening .opening-actions a[href='#booking']").click();
  await expect(page).toHaveURL(/#booking$/);
  const top = await page
    .locator("#booking")
    .evaluate((e) => e.getBoundingClientRect().top);
  const bottom = await page
    .locator(".opening-header")
    .evaluate((e) => e.getBoundingClientRect().bottom);
  expect(top).toBeGreaterThanOrEqual(bottom);
  expect(top).toBeLessThanOrEqual(bottom + 32);
  await expect(page.locator("#booking h2")).toBeInViewport();
});

test("R09: late client scripts cannot move the native letter or block topic choice", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.route("**/*", async (route) => {
    if (route.request().resourceType() === "script")
      await new Promise((resolve) => setTimeout(resolve, 3500));
    await route.continue();
  });
  await page.goto("/opening#booking", { waitUntil: "commit" });
  await page.locator("#booking article").waitFor({ state: "attached" });
  await expect(page.locator("#booking h2")).toHaveCSS("font-family", /Amiri/);
  await page.evaluate(() => document.fonts.ready);
  const measure = () =>
    page.locator("#booking article").evaluate((e) => ({
      top:
        e.getBoundingClientRect().top -
        document.getElementById("booking")!.getBoundingClientRect().top,
      height: e.getBoundingClientRect().height,
    }));
  const before = await measure();
  await expect(page.locator("[data-inquiry-ready]")).toHaveCount(0);
  await page.getByText("تفاصيل الفيلا", { exact: true }).click();
  await expect(
    page.getByRole("radio", { name: /تفاصيل الفيلا/ }),
  ).toBeChecked();
  await expect(page.locator("[data-inquiry-ready=true]")).toHaveCount(1);
  await expect(
    page.getByRole("radio", { name: /تفاصيل الفيلا/ }),
  ).toBeChecked();
  const after = await measure();
  expect(Math.abs(after.top - before.top)).toBeLessThan(1);
  expect(Math.abs(after.height - before.height)).toBeLessThan(1);
  expect(
    new URL((await page.locator(open).getAttribute("href"))!).searchParams.get(
      "text",
    ),
  ).toBe(await page.locator(message).innerText());
});
