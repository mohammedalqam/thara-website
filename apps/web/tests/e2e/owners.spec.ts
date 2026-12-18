import { expect, test } from "@playwright/test";

test("R16 has eight preview scenes, without fabricated proof or submission", async ({ page }) => {
  await page.goto("/villas");
  await page.locator("header").getByRole("link", { name: "خدمات الملاك", exact: true }).first().click();
  await expect(page).toHaveURL(/\/owners$/);
  await expect(page.locator("[data-owner-scene]")).toHaveCount(8);
  await expect(page.locator('[data-owner-scene="O04"]')).toHaveCount(0);
  await expect(page.locator("h1")).toHaveCount(1);
  await expect(page.locator("form, input, video")).toHaveCount(0);
  await page.locator('[data-owner-scene="O01"] a[href="#partner"]').click();
  await expect(page).toHaveURL(/#partner$/);
  await expect(page.locator("#partner")).toBeVisible();
  for (const link of await page.locator("[data-owner-inquiry]").all()) {
    const url = new URL((await link.getAttribute("href"))!);
    expect(url.origin).toBe("https://wa.me");
    expect(url.pathname).toBe("/972584429998");
    expect(url.searchParams.get("text")).toContain("صاحب فيلا");
    expect(await link.getAttribute("rel")).toContain("noopener");
  }
});

test("R16 FAQ has native keyboard interaction", async ({ page }) => {
  await page.goto("/owners");
  const first = page.locator('[data-owner-scene="O07"] summary').first();
  await first.focus();
  await page.keyboard.press("Enter");
  await expect(first.locator("..")).toHaveAttribute("open", "");
  await expect(first).toBeFocused();
  await page.keyboard.press("Space");
  await expect(first.locator("..")).not.toHaveAttribute("open", "");
});

for (const width of [320, 390, 768, 1440]) {
  test(`R16 layout at ${width}px with enlarged text`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto("/owners");
    for (const fontSize of ["16px", "32px"]) {
      await page.locator("html").evaluate((el, value) => { el.style.fontSize = value; }, fontSize);
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1)).toBe(true);
    }
    await expect(page.locator("h1")).toBeVisible();
    await expect(page.locator("#partner")).toBeVisible();
  });
}

test("R16 native CTA, images and FAQ work without JavaScript", async ({ browser }) => {
  const context = await browser.newContext({ javaScriptEnabled: false, viewport: { width: 390, height: 844 } });
  try {
    const page = await context.newPage();
    await page.goto("/owners");
    for (const img of await page.locator("[data-detail-image] img").all()) {
      await img.scrollIntoViewIfNeeded();
      await expect.poll(() => img.evaluate((el: HTMLImageElement) => el.complete && el.naturalWidth > 0)).toBe(true);
    }
    await expect(page.locator("[data-owner-inquiry]")).toHaveCount(2);
    await page.locator('[data-owner-scene="O07"] summary').first().click();
    await expect(page.locator('[data-owner-scene="O07"] details').first()).toHaveAttribute("open", "");
  } finally { await context.close(); }
});


test("R16.1 O01–04 owner opening, three questions, honest method and no proof", async ({page}) => {
  await page.setViewportSize({width:1440,height:900});
  await page.emulateMedia({reducedMotion:"reduce"});
  await page.goto("/owners");
  const hero=page.locator('[data-owner-scene="O01"]');
  const title=hero.locator("h1");
  const photo=hero.locator("[data-detail-image]");
  const action=hero.getByRole("link",{name:"ابدأ الحديث معنا"});
  await expect(title).toContainText("تعاون يبدأ");
  await expect(title).toContainText("بفهم فيلتكم.");
  await expect(action).toHaveAttribute("href","#partner");
  const h=(await title.boundingBox())!, im=(await photo.boundingBox())!;
  expect(Math.abs(h.x-im.x)).toBeGreaterThan(100);
  expect(im.width/im.height).toBeCloseTo(3/2,1);
  await expect(photo).toHaveCSS("clip-path","none");
  await expect(page.locator("[data-owner-edge]")).toHaveCount(0);
  expect((await hero.boundingBox())!.height).toBeLessThanOrEqual(900*.78+8);
  const questions=page.locator('[data-owner-scene="O02"] li');
  await expect(questions.locator("p")).toHaveText(["هل تعكس الصور واقع المكان؟","هل يجد الضيف المعلومات التي يحتاجها؟","هل طريقة التعامل مع الاستفسارات واضحة؟"]);
  await expect(page.locator('[data-owner-scene="O03"] [data-detail-image]')).toHaveCount(1);
  await expect(page.locator('[data-owner-scene="O03"]')).toContainText("نناقش تفاصيل فيلتكم وأهدافكم");
  await expect(page.locator('[data-owner-scene="O04"]')).toHaveCount(0);
  for(const [width,height] of [[390,844],[320,640]]){
    await page.setViewportSize({width,height});
    const a=(await action.boundingBox())!, b=(await photo.boundingBox())!;
    expect(a.y+a.height).toBeLessThan(b.y);
    expect(a.y+a.height).toBeLessThan(height);
    expect(b.width/b.height).toBeCloseTo(4/5,1);
    expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(width+1);
  }
});

test("R16.1 O01 secondary edge and title timing, motion-reduced fallback", async ({page}) => {
  await page.setViewportSize({width:1440,height:900});
  await page.emulateMedia({reducedMotion:"no-preference"});
  await page.addInitScript(()=>{
    const animate=Element.prototype.animate;
    Element.prototype.animate=function(keyframes,options){
      const actor=this.hasAttribute("data-owner-edge")?"edge":this.getAttribute("data-owner-motion")==="title"?"title":this.hasAttribute("data-detail-image")?"image":null;
      if(actor){
        const duration=typeof options==="number"?options:options?.duration;
        const log=JSON.parse(document.documentElement.dataset.ownerMotionLog??"[]");
        log.push({actor,duration,keyframes});
        document.documentElement.dataset.ownerMotionLog=JSON.stringify(log);
      }
      return animate.call(this,keyframes,options);
    };
  });
  await page.goto("/owners");
  await expect.poll(()=>page.evaluate(()=>JSON.parse(document.documentElement.dataset.ownerMotionLog??"[]").length)).toBe(2);
  const log=await page.evaluate(()=>JSON.parse(document.documentElement.dataset.ownerMotionLog??"[]"));
  expect(log).toContainEqual({actor:"edge",duration:540,keyframes:[{clipPath:"inset(0 93% 0 0)"},{clipPath:"inset(0 100% 0 0)"}]});
  expect(log).toContainEqual({actor:"title",duration:320,keyframes:[{transform:"translateY(12px)"},{transform:"translateY(0)"}]});
  expect(log.filter((x:{actor:string})=>x.actor==="image")).toEqual([]);
  await page.emulateMedia({reducedMotion:"reduce"});
  await expect(page.locator("[data-owner-edge]")).toHaveCount(0);
  await expect(page.locator("#owners-title")).toBeVisible();
  await expect(page.locator('[data-owner-scene="O01"] [data-detail-image]')).toHaveCSS("clip-path","none");
});


test("R16.2 O05 discussion-only scope, four steps with actor/outcome and native FAQ", async ({page}) => {
  await page.setViewportSize({width:1440,height:900});
  await page.emulateMedia({reducedMotion:"reduce"});
  await page.goto("/owners");
  const scope=page.locator('[data-owner-scene="O05"]');
  await expect(scope.locator("[data-owner-scope]")).toHaveAttribute("data-owner-scope","discussion-only");
  await expect(scope.locator("dt")).toHaveCount(4);
  await expect(scope).toContainText("ليست قائمة خدمات معتمدة");
  await expect(scope.getByRole("link",{name:"ناقشوا نطاق التعاون"})).toHaveAttribute("href","#partner");
  const head=(await scope.locator("h2").boundingBox())!, rows=(await scope.locator("dl").boundingBox())!;
  expect(rows.y).toBeGreaterThan(head.y+head.height);
  const journey=page.locator('[data-owner-scene="O06"]');
  await expect(journey.locator("li")).toHaveCount(4);
  await expect(journey.locator("dt")).toHaveText(Array.from({length:4},()=>["المسؤول","النتيجة المقترحة"]).flat());
  await expect(journey).toContainText("ليس وعداً بقبول الفيلا");
  const first=(await journey.locator("li").first().boundingBox())!, last=(await journey.locator("li").last().boundingBox())!;
  expect(Math.abs(first.y-last.y)).toBeLessThan(2);
  expect(first.x).toBeGreaterThan(last.x);
  const faq=page.locator('[data-owner-scene="O07"]');
  await expect(faq.locator("details")).toHaveCount(4);
  const button=faq.locator("summary").first();
  expect((await button.boundingBox())!.height).toBeGreaterThanOrEqual(56);
  await button.focus();
  await page.keyboard.press("Enter");
  await expect(button.locator("..")).toHaveAttribute("open","");
  await expect(button).toBeFocused();
  await page.keyboard.press("Space");
  await expect(button.locator("..")).not.toHaveAttribute("open","");
  for(const width of [768,390,320]){
    await page.setViewportSize({width,height:844});
    const first=(await journey.locator("li").first().boundingBox())!, last=(await journey.locator("li").last().boundingBox())!;
    expect(last.y).toBeGreaterThan(first.y+first.height);
    await expect(journey.locator("[data-owner-motion=line]")).toBeHidden();
    expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(width+1);
  }
});

test("R16.2 O06 420ms line begins only when journey group is visible; text static", async ({page}) => {
  await page.setViewportSize({width:1440,height:900});
  await page.emulateMedia({reducedMotion:"no-preference"});
  await page.addInitScript(()=>{
    const animate=Element.prototype.animate;
    Element.prototype.animate=function(keyframes,options){
      if(this.closest('[data-owner-scene="O06"]')){
        const duration=typeof options==="number"?options:options?.duration;
        const log=JSON.parse(document.documentElement.dataset.ownerJourneyLog??"[]");
        log.push({actor:this.getAttribute("data-owner-motion"),duration,keyframes});
        document.documentElement.dataset.ownerJourneyLog=JSON.stringify(log);
      }
      return animate.call(this,keyframes,options);
    };
  });
  await page.goto("/owners");
  await expect(page.locator('[data-owner-journey] li')).toHaveCount(4);
  expect(await page.evaluate(()=>JSON.parse(document.documentElement.dataset.ownerJourneyLog??"[]"))).toEqual([]);
  await page.locator("[data-owner-journey]").scrollIntoViewIfNeeded();
  await expect.poll(()=>page.evaluate(()=>JSON.parse(document.documentElement.dataset.ownerJourneyLog??"[]").length)).toBe(1);
  const log=await page.evaluate(()=>JSON.parse(document.documentElement.dataset.ownerJourneyLog??"[]"));
  expect(log).toEqual([{actor:"line",duration:420,keyframes:[{transform:"scaleX(0)"},{transform:"scaleX(1)"}]}]);
  await page.emulateMedia({reducedMotion:"reduce"});
  // MediaQueryList change is dispatched asynchronously by the browser. Require
  // policy-driven cancellation promptly, not the natural 420ms animation end.
  await expect.poll(() => page.evaluate(() => {
    const line = document.querySelector('[data-owner-motion="line"]');
    return {
      reduced: matchMedia("(prefers-reduced-motion: reduce)").matches,
      lineAnimations: line?.getAnimations().length ?? -1,
      ownedAnimations: window.__THARA_MOTION__?.snapshot().animations ?? -1,
    };
  }), {timeout: 200, intervals: [10, 20, 30]}).toEqual({reduced:true,lineAnimations:0,ownedAnimations:0});
  await expect(page.locator("[data-owner-journey] li").first()).toBeVisible();
  await expect(page.locator("[data-owner-motion=line]")).toHaveCSS("transform","none");
  await page.locator("#owners-title").scrollIntoViewIfNeeded();
  await page.locator("[data-owner-journey]").scrollIntoViewIfNeeded();
  expect(await page.evaluate(()=>JSON.parse(document.documentElement.dataset.ownerJourneyLog??"[]").length)).toBe(1);
});


test("R16.3 O08 owner-specific WhatsApp action, recovery and no fabricated receipt", async ({page,context}) => {
  const intercepted:string[]=[];
  await context.route("https://wa.me/**",async route=>{
    intercepted.push(route.request().url());
    await route.fulfill({status:503,contentType:"text/plain",body:"Controlled offline handoff fixture; no message sent"});
  });
  await page.goto("/owners");
  const partner=page.locator("#partner");
  await expect(partner).toHaveAttribute("data-owner-scene","O08");
  const handoff=partner.locator("[data-owner-handoff=whatsapp]");
  await expect(handoff).toHaveCount(1);
  const primary=handoff.locator("[data-owner-inquiry]");
  const retry=handoff.locator("[data-owner-retry]");
  await expect(primary).toHaveAttribute("aria-describedby","owner-handoff-note");
  const url=new URL((await primary.getAttribute("href"))!);
  expect(url.origin).toBe("https://wa.me");
  expect(url.pathname).toBe("/972584429998");
  expect([...url.searchParams.keys()]).toEqual(["text"]);
  expect(url.searchParams.get("text")).toBe(await handoff.locator("[data-owner-message]").innerText());
  await expect(retry).toHaveAttribute("href",url.toString());
  await expect(handoff.locator("[data-inquiry-recovery]")).toContainText("+972 58 442 9998");
  await expect(handoff.locator('a[href="/privacy"]')).toContainText("معاينة");
  await expect(handoff).toContainText("لا يستقبل الموقع بياناتكم");
  await expect(page.locator("form,input,textarea,[data-receipt]")).toHaveCount(0);
  await expect(page.getByText("وصل طلبكم إلى ثرا",{exact:true})).toHaveCount(0);
  expect(intercepted).toEqual([]);
  await primary.focus();
  const first=context.waitForEvent("page");
  await page.keyboard.press("Enter");
  const popup=await first;
  await popup.waitForLoadState("domcontentloaded");
  await expect(popup.locator("body")).toContainText("Controlled offline handoff fixture");
  await popup.close();
  await expect(page).toHaveURL(/\/owners$/);
  await expect(primary).toBeVisible();
  await retry.focus();
  const second=context.waitForEvent("page");
  await page.keyboard.press("Enter");
  const retryPopup=await second;
  await retryPopup.waitForLoadState("domcontentloaded");
  await retryPopup.close();
  expect(intercepted).toEqual([url.toString(),url.toString()]);
  await expect(handoff.locator("[data-owner-message]")).toBeVisible();
});

test("R16.3 O08–09 phone reading order, static ending and full-width 320 actions", async ({page})=>{
  await page.emulateMedia({reducedMotion:"reduce"});
  await page.goto("/owners");
  const partner=page.locator("#partner"), h=partner.locator("h2"), letter=partner.locator("[data-owner-handoff]");
  const action=letter.locator("[data-owner-inquiry]");
  const finale=page.locator('[data-owner-scene="O09"]');
  await expect(finale.getByRole("heading",{name:"لنبدأ بفهم المكان."})).toBeVisible();
  await expect(finale.getByRole("link",{name:"ابدأ الحديث",exact:true})).toHaveAttribute("href","#partner");
  await expect(finale.locator("[data-owner-inquiry]")).toHaveAttribute("href",await action.getAttribute("href")??"");
  await expect(finale.locator("img,video")).toHaveCount(0);
  for(const [width,height] of [[1440,900],[768,1024],[390,844],[320,640]]){
    await page.setViewportSize({width,height});
    const title=(await h.boundingBox())!, panel=(await letter.boundingBox())!, a=(await action.boundingBox())!;
    expect(a.height).toBeGreaterThanOrEqual(52);
    if(width===1440){
      expect(panel.x).toBeLessThan(title.x);
      expect(Math.abs(panel.y-title.y)).toBeLessThan(200);
    } else {
      expect(panel.y).toBeGreaterThan(title.y+title.height);
    }
    if(width<=390){
      expect(a.width).toBeGreaterThan(panel.width-65);
    }
    if(width===320){
      const button=(await finale.getByRole("link",{name:"ابدأ الحديث",exact:true}).boundingBox())!;
      expect(button.width).toBeGreaterThan(250);
    }
    expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(width+1);
  }
  await finale.getByRole("link",{name:"ابدأ الحديث",exact:true}).click();
  await expect(page).toHaveURL(/#partner$/);
  await expect(partner).toBeVisible();
});


test("R16.close skip link is outside viewport when unfocused, keyboard accessible when focused", async ({page})=>{
  for(const [width,height] of [[320,640],[390,844],[1440,900]]){
    await page.setViewportSize({width,height});
    await page.emulateMedia({reducedMotion:"reduce"});
    await page.goto("/owners");
    const skip=page.locator(".skip-link");
    const intersects=()=>skip.evaluate(el=>{
      const r=el.getBoundingClientRect();
      return r.bottom>0&&r.top<innerHeight&&r.right>0&&r.left<innerWidth;
    });
    // Normal viewport capture, not element screenshot compositing.
    expect(await intersects()).toBe(false);
    for(const id of ["O02","O06","O08","O09"]){
      await page.locator('[data-owner-scene="'+id+'"]').scrollIntoViewIfNeeded();
      expect(await intersects(),id+" at "+width).toBe(false);
    }
    await page.evaluate(()=>window.scrollTo(0,0));
    await page.keyboard.press("Tab");
    await expect(skip).toBeFocused();
    await expect.poll(intersects).toBe(true);
    await page.keyboard.press("Enter");
    await expect(page).toHaveURL(/#owners-title$/);
    await expect(page.locator("#owners-title")).toBeFocused();
    expect(await intersects()).toBe(false);
  }
});

test("R16.close owner handoff privacy preview and collection entry, no actual external traffic",async ({page})=>{
  await page.setViewportSize({width:390,height:844});
  await page.emulateMedia({reducedMotion:"reduce"});
  await page.route("https://wa.me/**",route=>route.abort());
  await page.goto("/villas");
  await page.locator("header summary").click();
  await page.locator("header details").getByRole("link",{name:"خدمات الملاك",exact:true}).click();
  await expect(page).toHaveURL(/\/owners$/);
  await page.locator('[data-owner-scene="O01"] a[href="#partner"]').click();
  await expect(page).toHaveURL(/#partner$/);
  await page.locator('#partner a[href="/privacy"]').click();
  await expect(page).toHaveURL(/\/privacy$/);
  await expect(page).toHaveTitle(/مسودة غير معتمدة/);
  await page.goBack();
  await expect(page).toHaveURL(/\/owners#partner$/);
  await expect(page.locator('#partner [data-owner-inquiry]')).toBeVisible();
});
