import { expect, test } from "@playwright/test";

const villas = [
  { key: "reef", name: "فيلا الريف", recipe: "horizon", prefix: "B" },
  { key: "anaqa", name: "فيلا الأناقة", recipe: "edge", prefix: "C-V" },
  { key: "hudoo", name: "فيلا الهدوء", recipe: "album", prefix: "D" },
] as const;

for (const villa of villas) {
  const route = `/villas/preview-${villa.key}`;
  test(`R15 ${villa.key}: route, nine scenes and scoped handoff`, async ({ page }) => {
    await page.goto(`/villas#collection-${villa.key}`);
    await page.locator(`#collection-${villa.key}`).getByRole("link", { name: "اكتشف الفيلا" }).click();
    await expect(page).toHaveURL(new RegExp(route + "$"));
    await expect(page.locator("h1")).toHaveText(villa.name);
    await expect(page.locator("[data-villa-detail]")).toHaveAttribute("data-recipe", villa.recipe);
    await expect(page.locator("[data-villa-scene]")).toHaveCount(9);
    for (let i = 1; i <= 9; i++) await expect(page.locator(`[data-villa-scene="${villa.prefix}0${i}"]`)).toHaveCount(1);
    await expect(page.locator("[data-detail-inquiry]")).toHaveCount(2);
    for (const link of await page.locator("[data-detail-inquiry]").all()) {
      const url = new URL((await link.getAttribute("href"))!);
      expect(url.origin).toBe("https://wa.me");
      expect(url.pathname).toBe("/972584429998");
      expect(url.searchParams.get("text")).toContain(villa.name);
    }
    await expect(page.locator("[data-related-villa]")).toHaveCount(3);
    await expect(page.locator(`[data-related-villa="${villa.key}"]`)).toHaveCount(0);
    await expect(page.locator("video, form, input")).toHaveCount(0);
    await page.goBack();
    await expect(page).toHaveURL(new RegExp(`/villas#collection-${villa.key}$`));
  });

  test(`R15 ${villa.key}: gallery selection and modal identity`, async ({ page }) => {
    await page.goto(route + "#gallery");
    const gallery = page.locator("[data-gallery-variant=detail]");
    await expect(gallery).toHaveAttribute("data-gallery-enhanced", "true");
    await gallery.getByRole("button", { name: "الصورة التالية" }).click();
    await expect(gallery).toHaveAttribute("data-gallery-index", "1");
    const trigger = gallery.getByRole("link", { name: "عرض الصورة بحجم أكبر" });
    await trigger.click();
    await expect(page.getByRole("dialog")).toBeVisible();
    await expect(page.getByRole("dialog")).toContainText("هوية العقار");
    await page.keyboard.press("Escape");
    await expect(page.getByRole("dialog")).not.toBeVisible();
    await expect(trigger).toBeFocused();
  });

  for (const width of [320, 390, 768, 1440]) {
    test(`R15 ${villa.key}: ${width}px, enlarged type and reduced motion`, async ({ page }) => {
      await page.setViewportSize({ width, height: 900 });
      await page.emulateMedia({ reducedMotion: "reduce" });
      await page.goto(route);
      for (const fontSize of ["16px", "32px"]) {
        await page.locator("html").evaluate((el, size) => { el.style.fontSize = size; }, fontSize);
        const actual = await page.evaluate(() => document.documentElement.scrollWidth);
        expect(actual, `${villa.key} at ${width}px / ${fontSize}`).toBeLessThanOrEqual(width + 1);
      }
      await expect(page.locator("h1")).toBeVisible();
    });
  }

  test(`R15 ${villa.key}: static content and photo fallback without JavaScript`, async ({ browser }) => {
    const context = await browser.newContext({ javaScriptEnabled: false, viewport: { width: 390, height: 844 } });
    try {
      const page = await context.newPage();
      await page.goto(route);
      await expect(page.locator("h1")).toHaveText(villa.name);
      for (const img of await page.locator("[data-detail-image] img:visible").all()) {
        await img.scrollIntoViewIfNeeded();
        await expect.poll(() => img.evaluate((el: HTMLImageElement) => el.complete && el.naturalWidth > 0)).toBe(true);
      }
      await expect(page.locator("#gallery a[href*='-expanded.webp']")).toHaveCount(3);
      await expect(page.locator("[data-detail-inquiry]")).toHaveCount(2);
    } finally { await context.close(); }
  });
}

// R15 tablet and short-phone recipe geometry. Not executed in source-only review.
test("R15 edge portrait remains bounded on a short phone", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 667 });
  await page.goto("/villas/preview-anaqa");
  const image = page.locator('[data-villa-scene="C-V01"] [data-detail-image]');
  await expect(image).toBeVisible();
  const box = await image.boundingBox();
  expect(box).not.toBeNull();
  expect(box!.height).toBeLessThanOrEqual(667 * 0.55 + 2);
  expect(box!.width / box!.height).toBeCloseTo(4 / 5, 1);
});

test("R15 album shows two images at tablet width and one on phone", async ({ page }) => {
  await page.setViewportSize({ width: 768, height: 1024 });
  await page.goto("/villas/preview-hudoo");
  const images = page.locator('[data-villa-scene="D01"] [data-detail-image]:visible');
  await expect(images).toHaveCount(2);
  await page.setViewportSize({ width: 390, height: 844 });
  await expect(images).toHaveCount(1);
});

test("R15 three independent desktop and mobile hero recipes", async ({ page }) => {
  for (const [key, recipe] of [["reef","horizon"],["anaqa","edge"],["hudoo","album"]] as const) {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto("/villas/preview-" + key);
    const hero = page.locator("[data-villa-scene]").first();
    const h = (await hero.locator("h1").boundingBox())!;
    const photo = (await hero.locator("[data-detail-image]").first().boundingBox())!;
    if (recipe === "edge") expect(Math.abs(h.x-photo.x)).toBeGreaterThan(100);
    else expect(photo.y).toBeGreaterThan(h.y+h.height);
    await expect(hero.locator("[data-detail-image]:visible")).toHaveCount(recipe==="album"?2:1);
    await page.setViewportSize({ width: 390, height: 844 });
    await expect(hero.locator("[data-detail-image]:visible")).toHaveCount(1);
    const mobileTitle = (await hero.locator("h1").boundingBox())!;
    const mobilePhoto = (await hero.locator("[data-detail-image]").first().boundingBox())!;
    if(recipe==="edge") expect(mobilePhoto.y).toBeLessThan(mobileTitle.y);
    else expect(mobileTitle.y).toBeLessThan(mobilePhoto.y);
    await expect(page.locator("[data-inquiry-recovery]")).toContainText("واتساب");
  }
});


test("R15 reef: B01–B09 editorial contract and truthful facts", async ({page}) => {
  await page.setViewportSize({width:1440,height:900});
  await page.emulateMedia({reducedMotion:"reduce"});
  await page.goto("/villas/preview-reef");
  const hero=page.locator('[data-villa-scene="B01"]');
  await expect(hero.getByRole("link",{name:"استفسر عن هذه الفيلا"})).toBeVisible();
  const title=(await hero.locator("h1").boundingBox())!;
  const image=(await hero.locator("[data-detail-image]").boundingBox())!;
  expect(image.y).toBeGreaterThan(title.y+title.height);
  expect(image.height).toBeLessThanOrEqual(900*.65+2);
  const figure=(await hero.locator("figure").boundingBox())!;
  expect(image.width).toBeGreaterThan(1000);
  expect(Math.abs(image.width-figure.width)).toBeLessThanOrEqual(1);
  expect(image.height).toBeLessThanOrEqual(900*.55+2);
  await expect(hero.getByRole("link",{name:"استفسر عن هذه الفيلا"})).toHaveCSS("text-decoration-line","none");
  const facts=page.locator('[data-reef-facts="pending"]');
  await expect(facts.locator("dt")).toHaveCount(4);
  await expect(facts.locator("dd")).toHaveText(Array(4).fill("قيد الاعتماد"));
  await expect(page.getByRole("heading",{name:"الإقامة في أرقام"})).toBeVisible();
  await expect(page.getByRole("heading",{name:"شاهدوا المكان"})).toBeVisible();
  await expect(page.getByRole("heading",{name:"المساحات والمرافق",exact:true})).toBeVisible();
  await expect(page.getByRole("heading",{name:"اختاروا مكانكم"})).toBeVisible();
  const gallery=page.locator('[data-villa-scene="B04"]');
  const frame=gallery.locator("[data-gallery-frame]");
  const next=gallery.getByRole("button",{name:"الصورة التالية"});
  await expect(next).toBeVisible();
  const frameBox=(await frame.boundingBox())!;
  expect((await next.boundingBox())!.y).toBeGreaterThan(frameBox.y+frameBox.height);
  for(const width of [768,390,320]){
    await page.setViewportSize({width,height:844});
    const b=(await hero.locator("[data-detail-image]").boundingBox())!;
    expect(b.width/b.height).toBeCloseTo(width===768?16/10:4/3,1);
    const h=(await hero.locator("h1").boundingBox())!;
    expect(b.y).toBeGreaterThan(h.y+h.height);
    for(const story of await page.locator('[data-villa-scene="B03"] [data-detail-image]').all()){
      const s=(await story.boundingBox())!;expect(s.width/s.height).toBeCloseTo(4/3,1);
    }
    expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(width+1);
  }
});

test("R15 reef: V10 motion and B-specific responsive media", async ({page}) => {
  await page.setViewportSize({width:390,height:844});
  await page.emulateMedia({reducedMotion:"no-preference"});
  await page.addInitScript(()=>{
    const animate=Element.prototype.animate;
    Element.prototype.animate=function(keyframes,options){
      if(this.closest('[data-gallery-motion="detail-fade"]')){
        const duration=typeof options==="number"?options:options?.duration;
        const log=JSON.parse(document.documentElement.dataset.reefMotion??"[]");
        log.push({duration,keyframes});
        document.documentElement.dataset.reefMotion=JSON.stringify(log);
      }
      return animate.call(this,keyframes,options);
    };
  });
  await page.goto("/villas/preview-reef#gallery");
  const gallery=page.locator('[data-gallery-motion="detail-fade"]');
  await expect(gallery).toHaveAttribute("data-gallery-enhanced","true");
  await expect.poll(()=>gallery.locator("[data-gallery-frame] picture img").evaluate((img:HTMLImageElement)=>img.currentSrc)).toContain("r15-b-gallery-");
  await gallery.getByRole("button",{name:"الصورة التالية"}).click();
  await expect(gallery).toHaveAttribute("data-gallery-index","1");
  const log=await page.evaluate(()=>JSON.parse(document.documentElement.dataset.reefMotion??"[]"));
  expect(log).toContainEqual({duration:320,keyframes:[{opacity:0,transform:"translateX(12px)"},{opacity:1,transform:"translateX(0)"}]});
  expect(log).toContainEqual({duration:200,keyframes:[{opacity:1},{opacity:0}]});
  await page.emulateMedia({reducedMotion:"reduce"});
  await gallery.getByRole("button",{name:"الصورة السابقة"}).click();
  await expect(gallery).toHaveAttribute("data-gallery-index","0");
  expect(await page.evaluate(()=>document.getAnimations().length)).toBe(0);
  for(const key of ["anaqa","hudoo"]){
    await page.goto("/villas/preview-"+key+"#gallery");
    await expect(page.locator("[data-gallery-variant=detail]")).toHaveCount(1);
    await expect(page.locator('[data-gallery-motion="detail-fade"]')).toHaveCount(1);
  }
});


test("R15 anaqa: C-V01–09 portrait composition and truthful content", async ({page}) => {
  await page.setViewportSize({width:1440,height:900});
  await page.emulateMedia({reducedMotion:"reduce"});
  await page.goto("/villas/preview-anaqa");
  const hero=page.locator('[data-villa-scene="C-V01"]');
  const title=(await hero.locator("h1").boundingBox())!;
  const image=hero.locator("[data-detail-image]");
  const box=(await image.boundingBox())!;
  expect(Math.abs(title.x-box.x)).toBeGreaterThan(100);
  expect(box.width/box.height).toBeCloseTo(3/4,1);
  expect((await hero.boundingBox())!.height).toBeLessThanOrEqual(900*.76+8);
  await expect(image).toHaveCSS("clip-path","none");
  await expect(page.locator("[data-anaqa-edge]")).toHaveCount(0);
  await expect(hero.getByRole("link",{name:"استفسر عن هذه الفيلا"})).toBeVisible();
  await expect(page.locator('[data-anaqa-facts="pending"] dd')).toHaveText(Array(4).fill("قيد الاعتماد"));
  for(const name of ["الإقامة في أرقام","بين المساحة والتفصيل","جولة في المكان","المساحات والمرافق","قبل الوصول","فلل أخرى من ثرا","تعرّفوا إلى المكان"]){
    await expect(page.getByRole("heading",{name,exact:true})).toBeVisible();
  }
  const story=page.locator('[data-villa-scene="C-V03"] [data-detail-image]');
  expect((await story.nth(0).boundingBox())!.width/(await story.nth(0).boundingBox())!.height).toBeCloseTo(3/4,1);
  expect((await story.nth(1).boundingBox())!.width/(await story.nth(1).boundingBox())!.height).toBeCloseTo(4/3,1);
  const gallery=page.locator('[data-villa-scene="C-V04"] [data-gallery-frame]');
  const g=(await gallery.boundingBox())!;
  expect(g.width/g.height).toBeCloseTo(4/3,1);
  for(const width of [390,320]){
    await page.setViewportSize({width,height:667});
    const b=(await image.boundingBox())!;
    const h=(await hero.locator("h1").boundingBox())!;
    expect(b.y).toBeLessThan(h.y);
    expect(b.height).toBeLessThanOrEqual(667*.55+2);
    expect(b.width/b.height).toBeCloseTo(4/5,1);
    const mobileGallery=(await gallery.boundingBox())!;
    expect(mobileGallery.width/mobileGallery.height).toBeCloseTo(3/4,1);
    expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(width+1);
  }
  await page.setViewportSize({width:320,height:640});
  await page.reload();
  const primary=await hero.getByRole("link",{name:"استفسر عن هذه الفيلا"}).boundingBox();
  expect(primary!.y+primary!.height).toBeLessThanOrEqual(640);
  await page.setViewportSize({width:1440,height:900});
  await page.reload();
  await expect.poll(()=>image.locator("img").evaluate((img:HTMLImageElement)=>img.currentSrc)).toContain("-640.webp");
});

test("R15 anaqa: secondary 540ms edge and V10 transitions leave LCP image static", async ({page}) => {
  await page.setViewportSize({width:1440,height:900});
  await page.emulateMedia({reducedMotion:"no-preference"});
  await page.addInitScript(()=>{
    const animate=Element.prototype.animate;
    Element.prototype.animate=function(keyframes,options){
      const actor=this.hasAttribute("data-anaqa-edge")?"edge":this.closest('[data-villa-scene="C-V04"]')?"gallery":null;
      if(actor){
        const duration=typeof options==="number"?options:options?.duration;
        const log=JSON.parse(document.documentElement.dataset.anaqaMotion??"[]");
        log.push({actor,duration,keyframes});
        document.documentElement.dataset.anaqaMotion=JSON.stringify(log);
      }
      return animate.call(this,keyframes,options);
    };
  });
  await page.goto("/villas/preview-anaqa");
  await expect.poll(async()=>page.evaluate(()=>JSON.parse(document.documentElement.dataset.anaqaMotion??"[]").some((x:{actor:string})=>x.actor==="edge"))).toBe(true);
  await expect(page.locator('[data-villa-scene="C-V01"] [data-detail-image]')).toHaveCSS("clip-path","none");
  const gallery=page.locator('[data-villa-scene="C-V04"] [data-gallery-motion="detail-fade"]');
  await expect(gallery).toHaveAttribute("data-gallery-enhanced","true");
  await gallery.scrollIntoViewIfNeeded();
  await expect.poll(()=>gallery.locator("[data-gallery-frame] picture img").evaluate((img:HTMLImageElement)=>img.currentSrc)).toContain("r15-c-gallery-");
  await gallery.getByRole("button",{name:"الصورة التالية"}).click();
  await expect(gallery).toHaveAttribute("data-gallery-index","1");
  const log=await page.evaluate(()=>JSON.parse(document.documentElement.dataset.anaqaMotion??"[]"));
  expect(log).toContainEqual({actor:"edge",duration:540,keyframes:[{clipPath:"inset(0 0 0 94%)"},{clipPath:"inset(0 0 0 100%)"}]});
  expect(log).toContainEqual({actor:"gallery",duration:320,keyframes:[{opacity:0,transform:"translateX(12px)"},{opacity:1,transform:"translateX(0)"}]});
  expect(log).toContainEqual({actor:"gallery",duration:200,keyframes:[{opacity:1},{opacity:0}]});
  await page.emulateMedia({reducedMotion:"reduce"});
  await gallery.getByRole("button",{name:"الصورة السابقة"}).click();
  await expect(gallery).toHaveAttribute("data-gallery-index","0");
  await expect(page.locator("[data-anaqa-edge]")).toHaveCount(0);
});


test("R15 hudoo: D01–09 album geometry, image priority and truthful facts", async ({page}) => {
  await page.setViewportSize({width:1440,height:900});
  await page.emulateMedia({reducedMotion:"reduce"});
  await page.goto("/villas/preview-hudoo");
  const hero=page.locator('[data-villa-scene="D01"]');
  const photos=hero.locator("[data-detail-image]:visible");
  await expect(photos).toHaveCount(2);
  const main=(await photos.nth(0).boundingBox())!;
  const detail=(await photos.nth(1).boundingBox())!;
  expect(main.width/main.height).toBeCloseTo(4/3,1);
  expect(detail.width/detail.height).toBeCloseTo(3/4,1);
  expect(main.width/detail.width).toBeGreaterThan(1.6);
  expect(Math.abs(main.y+main.height-detail.y-detail.height)).toBeGreaterThan(4);
  await expect(photos.nth(0).locator("img")).toHaveAttribute("fetchpriority","high");
  await expect(photos.nth(1).locator("img")).toHaveAttribute("loading","lazy");
  await expect(photos.nth(1).locator("img")).toHaveAttribute("fetchpriority","low");
  await expect(photos.nth(0)).toHaveCSS("clip-path","none");
  await expect(photos.nth(1)).toHaveCSS("clip-path","none");
  const action=hero.getByRole("link",{name:"استفسر عن هذه الفيلا"});
  await expect(action).toBeVisible();
  expect((await action.boundingBox())!.y+(await action.boundingBox())!.height).toBeLessThan(main.y);
  await expect(page.locator('[data-hudoo-facts="pending"] dd')).toHaveText(Array(4).fill("قيد الاعتماد"));
  for(const name of ["الإقامة في أرقام","تفاصيل تصنع الإقامة","من صورة إلى أخرى","المساحات والمرافق","قبل الوصول","فلل أخرى من ثرا","خططوا لإقامتكم"]){
    await expect(page.getByRole("heading",{name,exact:true})).toBeVisible();
  }
  const story=page.locator('[data-villa-scene="D03"] [data-detail-image]:visible');
  await expect(story).toHaveCount(1);
  const gallery=page.locator('[data-villa-scene="D04"] [data-gallery-frame]');
  for(const [width,height] of [[1440,900],[768,1024],[390,844],[320,640]]){
    await page.setViewportSize({width,height});
    await expect(photos).toHaveCount(width>=768?2:1);
    const b=(await photos.first().boundingBox())!;
    expect(b.width/b.height).toBeCloseTo(4/3,1);
    const g=(await gallery.boundingBox())!;
    expect(g.width/g.height).toBeCloseTo(4/3,1);
    expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(width+1);
    if(width<768){
      await expect(story).toHaveCount(2);
      const first=(await story.nth(0).boundingBox())!, second=(await story.nth(1).boundingBox())!;
      expect(first.width/first.height).toBeCloseTo(3/4,1);
      expect(second.width/second.height).toBeCloseTo(4/3,1);
      expect(first.y).toBeLessThan(second.y);
      const a=(await action.boundingBox())!;
      expect(a.y+a.height).toBeLessThan(b.y);
      expect(a.y+a.height).toBeLessThan(height);
    }
  }
});

test("R15 hudoo: only the secondary album image reveals at 420ms, V10 shared", async ({page}) => {
  await page.setViewportSize({width:1440,height:900});
  await page.emulateMedia({reducedMotion:"no-preference"});
  await page.addInitScript(()=>{
    const animate=Element.prototype.animate;
    Element.prototype.animate=function(keyframes,options){
      const actor=this.closest('[data-villa-scene="D01"]')?(this.closest('[data-recipe-motion="album"]')?"detail":"primary"):this.closest('[data-villa-scene="D04"]')?"gallery":null;
      if(actor){
        const duration=typeof options==="number"?options:options?.duration;
        const log=JSON.parse(document.documentElement.dataset.hudooMotion??"[]");
        log.push({actor,duration,keyframes});
        document.documentElement.dataset.hudooMotion=JSON.stringify(log);
      }
      return animate.call(this,keyframes,options);
    };
  });
  await page.goto("/villas/preview-hudoo");
  await page.locator('[data-recipe-motion="album"] [data-detail-image]').scrollIntoViewIfNeeded();
  await expect.poll(()=>page.evaluate(()=>JSON.parse(document.documentElement.dataset.hudooMotion??"[]").some((x:{actor:string})=>x.actor==="detail"))).toBe(true);
  const gallery=page.locator('[data-villa-scene="D04"] [data-gallery-motion="detail-fade"]');
  await expect(gallery).toHaveAttribute("data-gallery-enhanced","true");
  await gallery.scrollIntoViewIfNeeded();
  await expect.poll(()=>gallery.locator("[data-gallery-frame] picture img").evaluate((img:HTMLImageElement)=>img.currentSrc)).toContain("r15-d-gallery-");
  await gallery.getByRole("button",{name:"الصورة التالية"}).click();
  await expect(gallery).toHaveAttribute("data-gallery-index","1");
  const log=await page.evaluate(()=>JSON.parse(document.documentElement.dataset.hudooMotion??"[]"));
  expect(log.filter((x:{actor:string})=>x.actor==="primary")).toEqual([]);
  expect(log).toContainEqual({actor:"detail",duration:420,keyframes:[{clipPath:"inset(0 0 0 5%)"},{clipPath:"inset(0)"}]});
  expect(log).toContainEqual({actor:"gallery",duration:320,keyframes:[{opacity:0,transform:"translateX(12px)"},{opacity:1,transform:"translateX(0)"}]});
  expect(log).toContainEqual({actor:"gallery",duration:200,keyframes:[{opacity:1},{opacity:0}]});
  await page.emulateMedia({reducedMotion:"reduce"});
  await gallery.getByRole("button",{name:"الصورة السابقة"}).click();
  await expect(gallery).toHaveAttribute("data-gallery-index","0");
  expect(await page.evaluate(()=>document.getAnimations().length)).toBe(0);
});
