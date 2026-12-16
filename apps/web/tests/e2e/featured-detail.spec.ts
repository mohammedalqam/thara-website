import { expect, test } from "@playwright/test";

const route = "/villas/preview-featured";

test("R14 has nine scenes, a distinct static hero and one contact identity", async ({ page }) => {
  await page.goto(route);
  await expect(page.locator("[data-villa-scene]")).toHaveCount(9);
  await expect(page.locator("h1")).toHaveCount(1);
  await expect(page.locator("video")).toHaveCount(0);
  await expect(page.locator("[data-gallery-variant=detail]")).toHaveCount(1);
  for (const link of await page.locator("[data-detail-inquiry]").all()) {
    const url = new URL((await link.getAttribute("href"))!);
    expect(url.origin).toBe("https://wa.me");
    expect(url.pathname).toBe("/972584429998");
    expect(url.searchParams.get("text")).toContain("الفيلا المميزة");
  }
  await page.locator('[data-villa-scene="A01"] a[href="#inquiry"]').click();
  await expect(page).toHaveURL(/#inquiry$/);
  await expect(page.locator("#inquiry")).toBeVisible();
});

test("R14 connects the collection and featured detail without invented production slugs", async ({ page }) => {
  await page.goto("/villas#collection-featured");
  await page.locator("#collection-featured").getByRole("link", { name: "اكتشف الفيلا" }).click();
  await expect(page).toHaveURL(new RegExp(route + "$"));
  await page.goBack();
  await expect(page).toHaveURL(/\/villas#collection-featured$/);
});

test("R14 shared gallery changes photograph and restores focus after expanded view", async ({ page }) => {
  await page.goto(route + "#gallery");
  const gallery = page.locator("[data-gallery-variant=detail]");
  await expect(gallery).toHaveAttribute("data-gallery-enhanced", "true");
  const next = gallery.getByRole("button", { name: "الصورة التالية" });
  await next.click();
  await expect(gallery).toHaveAttribute("data-gallery-index", "1");
  const trigger = gallery.getByRole("link", { name: "عرض الصورة بحجم أكبر" });
  await trigger.click();
  await expect(page.getByRole("dialog")).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(page.getByRole("dialog")).not.toBeVisible();
  await expect(trigger).toBeFocused();
});

for (const width of [320, 390, 768, 1440]) {
  test(`R14 layout at ${width}px and enlarged text`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto(route);
    for (const fontSize of ["16px", "32px"]) {
      await page.locator("html").evaluate((el, size) => { el.style.fontSize = size; }, fontSize);
      const geometry = await page.evaluate(() => ({ viewport: innerWidth, document: document.documentElement.scrollWidth, overflowing: [...document.querySelectorAll("main *")].filter(el => { const b = el.getBoundingClientRect(); return b.width > 0 && (b.left < -2 || b.right > innerWidth + 2) && !el.closest('[role="group"]'); }).slice(0,8).map(el => ({tag:el.tagName, className: String(el.className).slice(0,90)})) }));
      expect(geometry.document, JSON.stringify(geometry)).toBeLessThanOrEqual(width + 1);
    }
    await expect(page.locator("h1")).toBeVisible();
  });
}

test("R14 private photo derivatives load and no-JS links work", async ({ browser }) => {
  const context = await browser.newContext({ javaScriptEnabled: false, viewport: { width: 390, height: 844 } });
  try {
    const page = await context.newPage();
    await page.goto(route);
    for (const img of await page.locator("[data-detail-image] img").all()) {
      await img.scrollIntoViewIfNeeded();
      await expect.poll(() => img.evaluate((el: HTMLImageElement) => el.complete && el.naturalWidth > 0)).toBe(true);
    }
    await expect(page.locator("[data-detail-inquiry]")).toHaveCount(1);
    await expect(page.locator("[data-inquiry-open]:visible")).toHaveCount(1);
    await expect(page.locator("#gallery a[href*='-expanded.webp']")).toHaveCount(5);
  } finally {
    await context.close();
  }
});

test("R14 reuses the H07 letter with three native choices and no sending", async ({ browser }) => {
  const context = await browser.newContext({ javaScriptEnabled: false, viewport: { width: 390, height: 844 } });
  try {
    const page = await context.newPage();
    await page.goto(route + "#inquiry");
    await expect(page.locator("[data-inquiry]")).toHaveCount(1);
    for (const [id, phrase] of [["stay","الإقامة والتوفّر"],["place","تفاصيل الفيلا المميزة"],["arrangements","ترتيبات الإقامة"]]) {
      await page.locator(`label:has(input[value="${id}"])`).click();
      const link = page.locator("[data-inquiry-open]:visible");
      await expect(link).toHaveCount(1);
      const url = new URL((await link.getAttribute("href"))!);
      expect(url.origin).toBe("https://wa.me");
      expect(url.pathname).toBe("/972584429998");
      expect(url.searchParams.get("text")).toContain(phrase);
      await expect(page.locator("[data-inquiry-message]")).toContainText(phrase);
    }
    await page.locator("#inquiry summary").click();
    await expect(page.locator("#inquiry details bdi")).toContainText("+972");
    await expect(page.locator("form, iframe, input[type=text], input[type=email], input[type=tel]")).toHaveCount(0);
  } finally { await context.close(); }
});

test("R14 gallery keyboard and arrival details preserve focus", async ({ page }) => {
  await page.goto(route + "#gallery");
  const gallery = page.locator("[data-gallery-variant=detail]");
  await expect(gallery).toHaveAttribute("data-gallery-enhanced", "true");
  await gallery.getByRole("button", {name:"الصورة التالية"}).focus();
  await page.keyboard.press("ArrowLeft");
  await expect(gallery).toHaveAttribute("data-gallery-index", "1");
  const summary = page.locator('[data-villa-scene="A06"] summary').first();
  await summary.focus();
  await page.keyboard.press("Enter");
  await expect(summary.locator("..")).toHaveAttribute("open", "");
  await expect(summary).toBeFocused();
});

test("R14 copy selection works and failure leaves a manual read-only recovery", async ({ browser }) => {
  const ctx=await browser.newContext({ permissions:["clipboard-read","clipboard-write"] });
  try {
    const page=await ctx.newPage();
    await page.goto(route+"#inquiry");
    await page.locator('label:has(input[value="place"])').click();
    await page.getByRole("button",{name:"نسخ الرسالة"}).click();
    await expect(page.getByRole("status").filter({hasText:"نُسخت الرسالة"})).toBeVisible();
    expect(await page.evaluate(()=>navigator.clipboard.readText())).toContain("تفاصيل الفيلا المميزة");
    await page.evaluate(()=>Object.defineProperty(navigator,"clipboard",{configurable:true,value:{writeText:()=>Promise.reject(new Error("denied"))}}));
    await page.getByRole("button",{name:"نسخ الرسالة"}).click();
    const manual=page.locator("#inquiry-manual");
    await expect(manual).toBeVisible();
    await expect(manual).toHaveAttribute("readonly","");
    await expect(manual).toBeFocused();
    await expect(manual).toHaveValue(/تفاصيل الفيلا المميزة/);
  } finally { await ctx.close(); }
});


test("R14 A04 implements the specified 320ms incoming and 200ms outgoing animation", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.addInitScript(() => {
    const animate = Element.prototype.animate;
    Element.prototype.animate = function (keyframes, options) {
      if (this.closest('[data-gallery-motion="detail-fade"]')) {
        const duration = typeof options === "number" ? options : options?.duration;
        const log = JSON.parse(document.documentElement.dataset.r14Motion ?? "[]");
        log.push({ duration, keyframes });
        document.documentElement.dataset.r14Motion = JSON.stringify(log);
      }
      return animate.call(this, keyframes, options);
    };
  });
  await page.goto(route + "#gallery");
  const gallery = page.locator('[data-gallery-motion="detail-fade"]');
  await expect(gallery).toHaveAttribute("data-gallery-enhanced", "true");
  await gallery.getByRole("button", { name: "الصورة التالية" }).click();
  await expect(gallery).toHaveAttribute("data-gallery-index", "1");
  const entries = await page.evaluate(() => JSON.parse(document.documentElement.dataset.r14Motion ?? "[]"));
  expect(entries).toContainEqual({duration:320,keyframes:[{opacity:0,transform:"translateX(12px)"},{opacity:1,transform:"translateX(0)"}]});
  expect(entries).toContainEqual({duration:200,keyframes:[{opacity:1},{opacity:0}]});
  await gallery.getByRole("button", { name: "الصورة السابقة" }).click();
  await expect(gallery).toHaveAttribute("data-gallery-index", "0");
  const reverse = await page.evaluate(() => JSON.parse(document.documentElement.dataset.r14Motion ?? "[]"));
  expect(reverse).toContainEqual({duration:320,keyframes:[{opacity:0,transform:"translateX(-12px)"},{opacity:1,transform:"translateX(0)"}]});
});

test("R14 static picture, editorial titles and final local inquiry follow A01–A09", async ({ page }) => {
  await page.setViewportSize({width:1440,height:900});
  await page.emulateMedia({reducedMotion:"reduce"});
  await page.goto(route);
  await expect(page.getByRole("heading", {name:"الإقامة في تفاصيلها."})).toBeVisible();
  await expect(page.getByRole("heading", {name:"اكتشفوا المكان بالصور."})).toBeVisible();
  const hero = page.locator('[data-villa-scene="A01"]');
  expect((await hero.boundingBox())!.height).toBeGreaterThanOrEqual(648);
  await expect(hero.locator('[data-detail-image="a-hero"]')).toHaveCSS("clip-path","none");
  await expect(page.locator('[data-featured-edge]')).toHaveCount(0);
  const img = page.locator('[data-villa-scene="A08"] img').first();
  await img.hover();
  await expect(img).toHaveCSS("transform","none");
  await page.locator('[data-villa-scene="A09"] a[href="#inquiry"]').click();
  await expect(page).toHaveURL(/#inquiry$/);
  await expect(page.locator("[data-inquiry]")).toBeVisible();
});
