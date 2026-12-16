import { test, expect } from "@playwright/test";

const villas = ["featured", "reef", "anaqa", "hudoo"] as const;

test("R19 private collection/detail journeys retain ordinary history and native links", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  for (let i = 0; i < 5; i++) {
    for (const key of villas) {
      await page.goto(`/villas#collection-${key}`);
      const link = page.locator(`#collection-${key}`).getByRole("link", { name: "اكتشف الفيلا" });
      await link.click();
      await expect(page).toHaveURL(new RegExp(`/villas/preview-${key}$`));
      await expect(page.locator("[data-site-header]")).toHaveCount(1);
      await expect(page.locator("[data-site-footer]")).toHaveCount(1);
      await page.goBack();
      await expect(page).toHaveURL(new RegExp(`/villas#collection-${key}$`));
      await page.goForward();
      await expect(page).toHaveURL(new RegExp(`/villas/preview-${key}$`));
    }
  }
});

test("R19 ordinary navigation works with broken image and disabled transitions", async ({ page }) => {
  await page.route("**/preview-media/**", (route) => route.abort());
  await page.addInitScript(() => {
    Object.defineProperty(document, "startViewTransition", { value: undefined, configurable: true });
  });
  await page.goto("/villas#collection-featured");
  await page.locator("#collection-featured").getByRole("link", { name: "اكتشف الفيلا" }).click();
  await expect(page).toHaveURL(/\/villas\/preview-featured$/);
  await page.locator("[data-site-header]").getByRole("link", { name: "مجموعة الفلل", exact: true }).click();
  await expect(page).toHaveURL(/\/villas$/);
});

test("R19 keyboard and no-JS navigation remains available", async ({ browser }) => {
  const context = await browser.newContext({ javaScriptEnabled: false, viewport: { width: 390, height: 844 } });
  try {
    const page = await context.newPage();
    await page.goto("/owners");
    await page.locator("[data-site-header]").getByRole("link", { name: "مجموعة الفلل" }).focus();
    await page.keyboard.press("Enter");
    await expect(page).toHaveURL(/\/villas$/);
    await page.locator("[data-site-header]").getByRole("link", { name: "تواصل معنا" }).click();
    await expect(page).toHaveURL(/\/contact$/);
    await expect(page.locator("[data-contact-kind]")).toHaveCount(3);
  } finally { await context.close(); }
});

test("R19 modifier click opens a new tab without hijacking the source", async ({ page, context }) => {
  await page.goto("/villas#collection-reef");
  const link = page.locator("#collection-reef").getByRole("link", { name: "اكتشف الفيلا" });
  const [tab] = await Promise.all([context.waitForEvent("page"), link.click({ modifiers: ["ControlOrMeta"] })]);
  try {
    await expect(tab).toHaveURL(/\/villas\/preview-reef$/);
    await expect(page).toHaveURL(/\/villas#collection-reef$/);
  } finally { await tab.close(); }
});
