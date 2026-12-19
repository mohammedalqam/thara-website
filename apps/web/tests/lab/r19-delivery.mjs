import { chromium } from "@playwright/test";
import { mkdir, writeFile } from "node:fs/promises";
import { join } from "node:path";
const root=process.env.RUNNER_TEMP+"/thara-r19-evidence";
await mkdir(root,{recursive:true});
const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH,args:["--no-sandbox"]});
const routes={"/":"home","/villas":"collection","/villas/preview-featured":"featured","/villas/preview-reef":"reef","/villas/preview-anaqa":"anaqa","/villas/preview-hudoo":"hudoo","/owners":"owners","/about":"about","/contact":"contact","/privacy":"privacy","/terms":"terms","/missing-r19":"404"};
const base="http://127.0.0.1:3000";
const results=[];
for(const [width,height] of [[1440,900],[768,1024],[390,844],[320,640]]){
  const context=await browser.newContext({viewport:{width,height},reducedMotion:"reduce"});
  await context.route("https://wa.me/**",r=>r.fulfill({status:200,body:"No message sent"}));
  const page=await context.newPage();
  for(const [path,name] of Object.entries(routes)){
    const response=await page.goto(base+path,{waitUntil:"networkidle"});
    await page.evaluate(()=>document.fonts.ready);
    await page.screenshot({path:join(root,`${name}-${width}.png`),animations:"disabled"});
    // Approach native lazy images rather than forcing requests unrelated to the actual page.
    for(const image of await page.locator("main img[loading=lazy]").all()){
      if(await image.isVisible()) await image.scrollIntoViewIfNeeded().catch(()=>{});
    }
    await page.evaluate(()=>window.scrollTo(0,0));
    await page.waitForTimeout(100);
    await page.screenshot({path:join(root,`${name}-${width}-full.png`),fullPage:true,animations:"disabled"});
    results.push({path,width,status:response?.status(),overflow:await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth+1)});
  }
  await context.close();
}
for(const [width,height,kind] of [[1440,900,"desktop"],[390,844,"mobile"]]){
 const context=await browser.newContext({viewport:{width,height},recordVideo:{dir:root,size:{width,height}},isMobile:kind==="mobile",hasTouch:kind==="mobile"});
 await context.route("https://wa.me/**",r=>r.fulfill({status:200,body:"No message sent"}));
 const page=await context.newPage();
 const video=page.video();
 await page.goto(base+"/");
 await page.waitForTimeout(1200);
 if(kind==="mobile"){await page.locator(".opening-menu-trigger").click();await page.locator('.opening-menu-links a[href="/villas"]').click();}
 else await page.locator('header a[href="/villas"]').click();
 await page.waitForTimeout(1000);
 await page.locator('#collection-featured a[href="/villas/preview-featured"]').first().click();
 await page.waitForTimeout(1100);
 await page.goBack();
 await page.waitForTimeout(600);
 await page.goto(base+"/");
 await page.locator("[data-home-owner-entry]").click();
 await page.waitForTimeout(900);
 await page.locator('[data-owner-scene="O01"] a[href="#partner"]').click();
 await page.waitForTimeout(900);
 const inquiry=page.locator('#partner [data-owner-inquiry]').first();
 const [popup]=await Promise.all([page.waitForEvent("popup"), inquiry.click()]);
 await popup.waitForLoadState();
 if(!popup.url().startsWith("https://wa.me/")) throw Error("Invalid inquiry destination");
 await popup.close();
 await page.waitForTimeout(500);
 await page.locator('#partner a[href="/privacy"]').click();
 await page.waitForTimeout(700);
 await page.goBack();
 await page.waitForTimeout(900);
 for(const key of ["reef","anaqa","hudoo"]){
   await page.goto(base+"/villas#collection-"+key);
   await page.locator(`#collection-${key} [data-collection-photo-link="${key}"]`).click();
   await page.waitForURL(base+"/villas/preview-"+key);
   await page.waitForTimeout(650);
   await page.goBack();
   await page.waitForURL(base+"/villas#collection-"+key);
   await page.waitForTimeout(400);
 }
 await context.close();
 await video.saveAs(join(root,kind+"-navigation.webm"));
}
// Record the explicitly reduced, failed-image fallback without any real message.
const reduced=await browser.newContext({viewport:{width:390,height:844},reducedMotion:"reduce",recordVideo:{dir:root,size:{width:390,height:844}}});
await reduced.route("**/preview-media/**",r=>r.abort());
const fallback=await reduced.newPage();
const fallbackVideo=fallback.video();
await fallback.goto(base+"/villas");
await fallback.locator('#collection-reef [data-collection-photo-link="reef"]').click();
await fallback.waitForURL(base+"/villas/preview-reef");
await fallback.waitForTimeout(800);
await fallback.goBack();
await fallback.waitForURL(base+"/villas");
await fallback.waitForTimeout(800);
await reduced.close();
await fallbackVideo.saveAs(join(root,"reduced-image-failure.webm"));
await browser.close();
await writeFile(join(root,"visual-routes.json"),JSON.stringify(results,null,2));
