import { expect, test } from "@playwright/test";

test("R17 routes guests and owners separately without sending anything", async ({ page }) => {
  await page.goto("/contact");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("كيف نساعدكم؟");
  await expect(page.locator("[data-contact-kind]")).toHaveCount(3);
  for (const [kind, message] of [["featured", "الفيلا المميزة"], ["guest", "الفلل"], ["owner", "صاحب فيلا"]]) {
    const url = new URL((await page.locator(`[data-contact-kind="${kind}"]`).getAttribute("href"))!);
    expect(url.origin).toBe("https://wa.me");
    expect(url.pathname).toBe("/972584429998");
    expect(url.searchParams.get("text")).toContain(message);
  }
  await expect(page.locator("form, input, iframe, video")).toHaveCount(0);
});

for (const kind of ["privacy", "terms"]) {
  test(`R17 ${kind}: explicit unapproved status and native contents`, async ({ page }) => {
    await page.goto("/" + kind);
    await expect(page.locator("[data-legal-status]")).toHaveAttribute("data-legal-status", "awaiting-approval");
    await expect(page.getByText("مسودة هيكلية غير معتمدة، وليست سياسة نافذة.")).toBeVisible();
    const links = page.getByRole("navigation", { name: "فهرس بنود المراجعة" }).getByRole("link");
    for (const link of await links.all()) {
      const href = (await link.getAttribute("href"))!;
      await link.click();
      await expect(page.locator(href)).toBeVisible();
    }
  });
}

test("R17 404 provides recovery without a redirect", async ({ page }) => {
  const response = await page.goto("/missing-r17-test");
  expect(response?.status()).toBe(404);
  await expect(page.getByRole("heading", { name: "لم نجد هذا الطريق." })).toBeVisible();
  await page.getByRole("link", { name: "استكشف الفلل", exact: true }).click();
  await expect(page).toHaveURL(/\/villas$/);
});

test("R17 about has two real journeys", async ({ page }) => {
  await page.goto("/about");
  await page.getByRole("link", { name: "اكتشفوا المجموعة", exact: true }).click();
  await expect(page).toHaveURL(/\/villas$/);
  await page.goBack();
  await page.locator("main").getByRole("link", { name: "خدمات الملاك", exact: true }).click();
  await expect(page).toHaveURL(/\/owners$/);
});

for (const width of [320, 390, 768, 1440]) {
  test(`R17 support pages at ${width}px and enlarged text`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    await page.emulateMedia({ reducedMotion: "reduce" });
    for (const route of ["/about", "/contact", "/privacy", "/terms", "/missing-r17-test"]) {
      await page.goto(route);
      for (const size of ["16px", "32px"]) {
        await page.locator("html").evaluate((el, value) => { el.style.fontSize = value; }, size);
        expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1), route).toBe(true);
      }
      await expect(page.locator("h1")).toHaveCount(1);
    }
  });
}

test("R17 legal contents and contact links work without JavaScript", async ({ browser }) => {
  const context = await browser.newContext({ javaScriptEnabled: false });
  try {
    const page = await context.newPage();
    await page.goto("/privacy");
    const link = page.getByRole("navigation", { name: "فهرس بنود المراجعة" }).getByRole("link").first();
    await link.click();
    await expect(page).toHaveURL(/#controller$/);
    await page.goto("/contact");
    await expect(page.locator("[data-contact-kind]")).toHaveCount(3);
  } finally { await context.close(); }
});

test("R17 routes are private preview, booking and admin routes stay absent", async ({ request }) => {
  for (const route of ["/about", "/contact", "/privacy", "/terms"]) {
    const response = await request.get(route);
    expect(response.status(),route).toBe(200);
    expect(response.headers()["x-robots-tag"]).toContain("noindex");
  }
  for (const route of ["/booking/status", "/checkout", "/admin", "/missing-r17-test"]) {
    const response = await request.get(route);
    expect(response.status(),route).toBe(404);
    expect(response.headers()["x-robots-tag"]).toContain("noindex");
  }
});

test("R17 draft status stays visible in print; mobile 404 prioritizes recovery", async ({ page }) => {
  await page.goto("/terms");
  await page.emulateMedia({ media: "print" });
  await expect(page.getByText("مسودة هيكلية غير معتمدة، وليست سياسة نافذة.")).toBeVisible();
  await page.emulateMedia({ media: "screen" });
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/missing-r17-test");
  const h = (await page.locator("h1").boundingBox())!;
  const art = (await page.locator('main [aria-hidden="true"]').first().boundingBox())!;
  expect(h.y).toBeLessThan(art.y);
});
