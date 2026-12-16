import { expect, test } from "@playwright/test";

test("R16 has eight preview scenes, without fabricated proof or submission", async ({ page }) => {
  await page.goto("/villas");
  await page.getByRole("link", { name: "خدمات الملاك", exact: true }).click();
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
