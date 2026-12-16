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


test("R17 P01 editorial layout and conditional story on all widths",async ({page})=>{
  await page.emulateMedia({reducedMotion:"reduce"});
  await page.goto("/about");
  const intro=page.locator('[data-support-scene="P01-intro"]'), title=intro.locator("h1"), image=intro.locator("[data-detail-image]"), status=intro.locator("[data-about-status]");
  await expect(title).toContainText("ثرا، من المكان");
  await expect(title).toContainText("تبدأ الحكاية.");
  await expect(status).toHaveAttribute("data-about-status","awaiting-approval");
  await expect(status).toContainText("قصة تأسيس ثرا وقيمها");
  await expect(page.locator('main img')).toHaveCount(1);
  await expect(page.locator('main video,main form')).toHaveCount(0);
  for(const [width,height] of [[1440,900],[768,1024],[390,844],[320,640]]){
    await page.setViewportSize({width,height});
    const h=(await title.boundingBox())!, im=(await image.boundingBox())!, s=(await status.boundingBox())!;
    expect(im.width/im.height).toBeCloseTo(width>=1024?3/2:4/5,1);
    if(width>=768){expect(h.x).toBeGreaterThan(im.x);expect(Math.abs(h.y-im.y)).toBeLessThan(450);}
    else{expect(im.y).toBeGreaterThan(h.y+h.height);expect(s.y).toBeGreaterThan(im.y+im.height);}
    await expect.poll(()=>image.locator("img").evaluate((img:HTMLImageElement)=>img.complete&&img.naturalWidth>0)).toBe(true);
    expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(width+1);
  }
});

test("R17 P01 420ms secondary reveal, no image concealment, reduced fallback",async ({page})=>{
  await page.setViewportSize({width:1440,height:900});
  await page.emulateMedia({reducedMotion:"no-preference"});
  await page.addInitScript(()=>{
    const animate=Element.prototype.animate;
    Element.prototype.animate=function(keyframes,options){
      if(this.closest('[data-support-scene="P01-intro"]')){
        const logs=JSON.parse(document.documentElement.dataset.aboutMotionLog??"[]");
        logs.push({edge:this.hasAttribute("data-about-edge"),duration:typeof options==="number"?options:options?.duration,keyframes});
        document.documentElement.dataset.aboutMotionLog=JSON.stringify(logs);
      }
      return animate.call(this,keyframes,options);
    };
  });
  await page.goto("/about");
  await expect.poll(()=>page.evaluate(()=>JSON.parse(document.documentElement.dataset.aboutMotionLog??"[]").length)).toBe(1);
  const log=await page.evaluate(()=>JSON.parse(document.documentElement.dataset.aboutMotionLog??"[]"));
  expect(log).toEqual([{edge:true,duration:420,keyframes:[{clipPath:"inset(0 92% 0 0)"},{clipPath:"inset(0 100% 0 0)"}]}]);
  await expect(page.locator('[data-about-motion] [data-detail-image]')).toHaveCSS("clip-path","none");
  await page.emulateMedia({reducedMotion:"reduce"});
  await expect(page.locator("[data-about-edge]")).toHaveCount(0);
  await expect(page.locator("#about-title")).toBeVisible();
});

test("R17 P01 no-script route has content, photo and two paths",async ({browser})=>{
  const ctx=await browser.newContext({javaScriptEnabled:false,viewport:{width:390,height:844}});
  try{
    const page=await ctx.newPage();
    await page.goto("/about");
    await expect(page.locator("#about-title")).toBeVisible();
    await expect.poll(()=>page.locator("main img").evaluate((i:HTMLImageElement)=>i.complete&&i.naturalWidth>0)).toBe(true);
    await expect(page.locator('[data-support-scene="P01-purpose"] a[href="/owners"]')).toBeVisible();
    await expect(page.locator('[data-support-scene="P01-purpose"] a[href="/villas"]')).toBeVisible();
  }finally{await ctx.close();}
});
