import { expect, test } from "@playwright/test";
const pages = ["/", "/villas", "/villas/preview-featured", "/villas/preview-reef", "/villas/preview-anaqa", "/villas/preview-hudoo", "/owners", "/about", "/contact", "/privacy", "/terms", "/missing-r19"];
const sizes = [[1440,900],[768,1024],[390,844],[320,640]];
for (const [width,height] of sizes) {
  test(`R19 all routes and shared chrome at ${width}`, async ({page})=>{
    await page.setViewportSize({width,height});
    await page.emulateMedia({reducedMotion:"reduce"});
    for(const route of pages){
      const response=await page.goto(route);
      expect(response?.status(),route).toBe(route==="/missing-r19"?404:200);
      await expect(page.locator("h1")).toHaveCount(1);
      await expect(page.locator("[data-site-header]")).toHaveCount(1);
      await expect(page.locator("[data-site-footer]")).toHaveCount(1);
      await expect(page.locator('a[href="/design-system"], a[href="/motion-lab"]')).toHaveCount(0);
      await expect.poll(()=>page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),{message:route}).toBe(true);
      if(route!=="/" && route!=="/missing-r19") await expect(page.locator('[aria-current="page"]').first()).toHaveCount(1);
      if(route==="/contact" && width===320){
        const box=await page.locator("[data-contact-kind]").first().boundingBox();
        expect(box!.y+box!.height).toBeLessThanOrEqual(height);
      }
    }
  });
}
test("R19 H11 to O01 and O08 via same-tab owner page, safe WhatsApp and privacy Back",async({page,context})=>{
  await context.route("https://wa.me/**",route=>route.fulfill({status:200,body:"intercepted; no message sent"}));
  await page.goto("/");
  await page.locator("[data-home-owner-entry]").click();
  await expect(page).toHaveURL(/\/owners$/);
  expect(context.pages()).toHaveLength(1);
  await page.locator('[data-owner-scene="O01"] a[href="#partner"]').click();
  await expect(page).toHaveURL(/\/owners#partner$/);
  await expect(page.locator("#partner")).toBeVisible();
  const whatsapp=page.locator("#partner [data-owner-inquiry]").first();
  const href=new URL((await whatsapp.getAttribute("href"))!);
  expect(href.origin).toBe("https://wa.me");
  expect(href.searchParams.get("text")).toContain("صاحب فيلا");
  const popupPromise=page.waitForEvent("popup");
  await whatsapp.click();
  const popup=await popupPromise;
  await popup.waitForLoadState();
  expect(popup.url()).toBe(href.href);
  await popup.close();
  await page.locator('#partner a[href="/privacy"]').click();
  await expect(page).toHaveURL(/\/privacy$/);
  await page.goBack();
  await expect(page).toHaveURL(/\/owners#partner$/);
  await expect(page.locator("#partner")).toBeInViewport();
});
test("R19 H08 resolves all four detail routes and collection",async({page})=>{
  await page.goto("/");
  for(const key of ["featured","reef","anaqa","hudoo","collection"]){
    const selector=`[data-home-destination="${key}"]`;
    await expect(page.locator(selector)).toHaveCount(1);
    const href=key==="collection"?"/villas":`/villas/preview-${key}`;
    await expect(page.locator(selector)).toHaveAttribute("href",href);
    await page.locator(selector).click();
    await expect(page).toHaveURL(new RegExp(href+"$"));
    await page.goBack();
    await expect(page.locator("[data-home-story=H08]")).toBeVisible();
  }
});
test("R19 menu keyboard, deep link and return",async({page})=>{
  await page.setViewportSize({width:320,height:640});
  await page.goto("/owners");
  const menu=page.locator("header summary");
  await menu.focus();
  await page.keyboard.press("Enter");
  await expect(menu.locator("..")).toHaveAttribute("open","");
  const villa=page.locator('header details a[href="/villas/preview-reef"]');
  await villa.focus();
  await page.keyboard.press("Enter");
  await expect(page).toHaveURL(/preview-reef$/);
  await expect(page.locator("h1")).toBeVisible();
  await page.locator('main a[href="/villas#collection-reef"]').first().click();
  await expect(page).toHaveURL(/#collection-reef$/);
  await page.goBack();
  await expect(page).toHaveURL(/preview-reef$/);
});
