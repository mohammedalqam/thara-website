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


test("R17 P02 stacks distinct handoffs; keyboard opens intercepted destination only", async ({page,context})=>{
  const hits:string[]=[];
  await context.route("https://wa.me/**",async route=>{
    hits.push(route.request().url());
    await route.fulfill({status:503,contentType:"text/plain",body:"Controlled handoff only"});
  });
  await page.goto("/contact");
  const scene=page.locator('[data-support-scene="P02"]');
  const links=scene.locator("[data-contact-kind]");
  expect(hits).toEqual([]);
  await expect(scene.locator('a[href="/privacy"]')).toBeVisible();
  await expect(scene.locator('a[href="/terms"]')).toBeVisible();
  await expect(scene.locator("[data-inquiry-recovery]")).toContainText("+972 58 442 9998");
  await expect(scene.locator("[data-contact-status]")).toHaveAttribute("data-contact-status","awaiting-approval");
  for (const [width,height] of [[1440,900],[768,1024],[390,844],[320,640]]) {
    await page.setViewportSize({width,height});
    const title=(await scene.locator("h1").boundingBox())!, first=(await scene.locator("[data-contact-lane]").first().boundingBox())!;
    if(width===1440) expect(title.x).toBeGreaterThan(first.x);
    else expect(first.y).toBeGreaterThan(title.y+title.height);
    for(const link of await links.all()) expect((await link.boundingBox())!.height).toBeGreaterThanOrEqual(44);
  }
  for(const link of await links.all()){
    const href=(await link.getAttribute("href"))!;
    await expect(link).toHaveAttribute("aria-describedby","contact-handoff-note");
    await link.focus();
    const popupPromise=context.waitForEvent("page");
    await page.keyboard.press("Enter");
    const popup=await popupPromise;
    await popup.waitForLoadState("domcontentloaded");
    await expect(popup.locator("body")).toHaveText("Controlled handoff only");
    await popup.close();
    expect(hits.at(-1)).toBe(href);
    await expect(page).toHaveURL(/\/contact$/);
  }
  expect(hits).toHaveLength(3);
  await expect(scene.locator("form,input,textarea,[data-receipt]")).toHaveCount(0);
  await page.emulateMedia({reducedMotion:"reduce"});
  expect(await scene.locator("[data-contact-lane]").first().evaluate(el=>getComputedStyle(el,"::before").transitionDuration)).toBe("0s");
});

for(const kind of ["privacy","terms"]){
  test(`R17 ${kind}: keyboard contents, back restoration and draft print`,async ({page})=>{
    await page.setViewportSize({width:320,height:640});
    await page.goto("/"+kind);
    await expect(page.locator("h1")).toHaveText(kind==="privacy"?"سياسة الخصوصية":"الشروط والأحكام");
    await expect(page.locator("[data-legal-status]")).toContainText("الإصدار وتاريخ السريان: غير معتمدين");
    const toc=page.getByRole("navigation",{name:"فهرس بنود المراجعة"});
    const links=toc.getByRole("link");
    for(const link of await links.all()){
      const hash=(await link.getAttribute("href"))!;
      await link.focus();
      await page.keyboard.press("Enter");
      await expect(page).toHaveURL(new RegExp(hash+"$"));
      await expect(page.locator(hash)).toBeFocused();
      const box=(await page.locator(hash).boundingBox())!;
      expect(box.y).toBeLessThan(640);
    }
    await page.goBack();
    const currentHash=new URL(page.url()).hash;
    expect(currentHash).not.toBe("");
    await expect(page.locator(currentHash)).toBeVisible();
    await page.emulateMedia({media:"print"});
    await expect(page.getByText("مسودة هيكلية غير معتمدة، وليست سياسة نافذة.")).toBeVisible();
    await expect(toc).toBeHidden();
    await expect(page.locator("main article section")).toHaveCount(kind==="privacy"?7:6);
    await expect(page.locator("main form,main iframe,main img,main video")).toHaveCount(0);
  });
}

test("R17 P08 real 404 for unknown paths and both native recovery links",async ({page,request})=>{
  await page.setViewportSize({width:320,height:640});
  for(const path of ["/missing-r17-test","/villas/nonexistent-r17","/faq","/policies/booking","/booking/status","/checkout","/admin"]){
    const r=await request.get(path,{maxRedirects:0});
    expect(r.status(),path).toBe(404);
    expect(r.headers()["x-robots-tag"]).toContain("noindex");
  }
  for(const [name,target] of [["استكشف الفلل","/villas"],["العودة إلى الرئيسية","/opening"]]){
    const response=await page.goto("/missing-r17-test");
    expect(response?.status()).toBe(404);
    const scene=page.locator('[data-support-scene="P08"]');
    const action=scene.getByRole("link",{name,exact:true});
    await expect(action).toHaveAttribute("href",target);
    const heading=(await scene.locator("h1").boundingBox())!, art=(await scene.locator('div[aria-hidden="true"]').boundingBox())!;
    expect(heading.y).toBeLessThan(art.y);
    await action.focus();
    await page.keyboard.press("Enter");
    await expect(page).toHaveURL(new RegExp(target+"$"));
    await expect(page.locator("main")).toBeVisible();
  }
});

test("R17 private links resolve; no public indexing or new data collection",async ({page,request})=>{
  const routes=["/opening","/villas","/villas/preview-featured","/villas/preview-reef","/villas/preview-anaqa","/villas/preview-hudoo","/owners","/about","/contact","/privacy","/terms"];
  for(const route of routes){
    const r=await request.get(route);
    expect(r.status(),route).toBe(200);
    expect(r.headers()["x-robots-tag"],route).toContain("noindex");
  }
  for(const route of ["/about","/contact","/privacy","/terms","/missing-r17-test"]){
    await page.goto(route);
    for(const link of await page.locator("a[href]").all()){
      const href=(await link.getAttribute("href"))!;
      if(href.startsWith("#")) await expect(page.locator(href)).toHaveCount(1);
      else if(href.startsWith("/")) expect(routes,route+" "+href).toContain(href);
      else expect(href).toMatch(/^https:\/\/wa\.me\/972584429998\?text=/);
    }
    await expect(page.locator("main form, main input, main textarea, main [data-receipt]")).toHaveCount(0);
  }
});
