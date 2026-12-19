import { createRequire } from "node:module";
import { mkdir, writeFile, rename } from "node:fs/promises";
import path from "node:path";
const { chromium, webkit }=createRequire(path.resolve("package.json"))("@playwright/test");
const base=process.env.PREVIEW_BASE_URL??"http://127.0.0.1:3000";
const dir=process.env.R20_EVIDENCE_DIR;
if(!dir)throw Error("R20_EVIDENCE_DIR required");
await mkdir(dir,{recursive:true});
const reports=[];
const routes=["/","/villas","/villas/preview-featured","/villas/preview-reef","/villas/preview-anaqa","/villas/preview-hudoo","/owners","/about","/contact","/privacy","/terms","/missing-r20"];
const expect=(condition,message)=>{if(!condition)throw Error(message)};
async function goto(page,route){const response=await page.goto(base+route,{waitUntil:"domcontentloaded"});await page.evaluate(()=>document.fonts.ready);return response?.status();}
async function record(browser,engine,name,fn,{reducedMotion="no-preference"}={}){
 const ctx=await browser.newContext({viewport:{width:390,height:844},isMobile:true,hasTouch:true,deviceScaleFactor:1,reducedMotion,recordVideo:{dir:path.join(dir,"journey-raw")}});
 // External destinations are intercepted in browser; never contact WA. Other external requests rejected.
 const wa=[];
 await ctx.route("**/*",r=>{const u=r.request().url();if(u.startsWith(base))return r.continue();if(u.startsWith("https://wa.me/")){wa.push(u);return r.fulfill({status:200,contentType:"text/plain",body:"Intercepted WhatsApp destination. No message sent."});}return r.abort();});
 const page=await ctx.newPage();const video=page.video();
 const report={engine,name,reducedMotion,result:"PASS",details:{}};
 try{await fn(page,ctx,report.details,wa);}catch(e){report.result="FAIL";report.error=String(e);}finally{await ctx.close();if(video)await rename(await video.path(),path.join(dir,`${engine}-${name}.webm`));}
 reports.push(report);console.log("R20 JOURNEY",JSON.stringify(report));
}
const engines={chromium:await chromium.launch({args:["--no-sandbox"]}),webkit:await webkit.launch()};
try{
 for(const [engine,b] of Object.entries(engines)){
  // Independent touch / normal-motion scroll, rotate and exercise all five gallery variants.
  await record(b,engine,"normal-home-scroll",async(page,ctx,result)=>{
   await goto(page,"/");
   await page.waitForTimeout(600);
   const media=page.locator("video").first();
   result.video=await media.evaluate(e=>({muted:e.muted,playsInline:e.playsInline,paused:e.paused}));
   const title=page.locator("h1");expect(await title.isVisible(),"H01 missing");
   const sections=await page.locator("main section").all();
   for(const section of sections){
    await section.scrollIntoViewIfNeeded();await page.waitForTimeout(250);
   }
   for(const section of sections.slice().reverse()){
    await section.scrollIntoViewIfNeeded();await page.waitForTimeout(100);
   }
   await page.locator(".opening-menu-trigger").tap();expect(await page.locator("dialog[open]").count()===1,"opening menu absent");
   await page.setViewportSize({width:844,height:390});
   await page.getByRole("button",{name:"إغلاق القائمة"}).tap();
   expect(await page.locator(".opening-menu-trigger").evaluate(e=>document.activeElement===e),"opening menu focus not returned");
   result.sections=sections.length;
  });
  await record(b,engine,"all-gallery-touch-rotate",async(page,ctx,result)=>{
   result.galleries=[];
   for(const route of routes.filter(x=>x==="/"||x.startsWith("/villas/preview-"))){
    await page.setViewportSize({width:390,height:844});await goto(page,route);
    const next=page.getByRole("button",{name:"الصورة التالية"}).first(), gallery=page.locator("[data-gallery-index]").first();
    expect(await gallery.count()===1,route+" gallery absent");
    await next.scrollIntoViewIfNeeded();
    const prior=await gallery.getAttribute("data-gallery-index");
    await next.tap();await page.waitForTimeout(700);
    expect(await gallery.getAttribute("data-gallery-index")!==prior,route+" next touch failed");
    const zoom=page.getByRole("link",{name:"عرض الصورة بحجم أكبر"}).first();
    await zoom.tap();await page.waitForTimeout(300);
    const dialog=page.locator("dialog[open]").first();await dialog.waitFor({state:"visible",timeout:10000});
    await page.setViewportSize({width:844,height:390});await page.waitForTimeout(200);
    const close=dialog.getByRole("button",{name:"إغلاق عرض الصورة"});expect(await close.isVisible(),route+" close unavailable");
    await close.tap();await dialog.waitFor({state:"hidden",timeout:10000});await page.waitForFunction(e=>document.activeElement===e,await zoom.elementHandle());
    expect(await zoom.evaluate(e=>document.activeElement===e),route+" gallery focus not returned");
    result.galleries.push(route);
   }
  });
  await record(b,engine,"inquiry-offline-rotation",async(page,ctx,result,wa)=>{
   for(const route of ["/","/villas/preview-featured"]){
    await page.setViewportSize({width:390,height:844});
    await goto(page,route+(route==="/"?"#booking":"#inquiry"));
    const radio=page.locator('input[name="inquiry-topic"]').nth(1);
    await page.getByText("تفاصيل الفيلا",{exact:true}).first().tap();const before=await radio.isChecked();
    await ctx.setOffline(true);await page.setViewportSize({width:844,height:390});
    expect(before&&await radio.isChecked(),"choice lost on rotation/offline");
    const message=await page.locator("[data-inquiry-message]").innerText();
    expect(message.trim().length>0,"message empty offline");
    await ctx.setOffline(false);
    const link=page.locator("[data-inquiry-open]:visible");
    const href=await link.getAttribute("href");expect(href?.startsWith("https://wa.me/"),"incorrect WhatsApp link");
    const [pop]=await Promise.all([page.waitForEvent("popup"),link.tap()]);
    await pop.waitForLoadState();expect(pop.url()===href,"wrong external handoff");await pop.close();
    result[route]={message,href,choiceRetained:true};
   }
   expect(wa.length===2,"WhatsApp interception count "+wa.length);
  },{reducedMotion:"reduce"});
  await record(b,engine,"history-after-fragments",async(page,ctx,result)=>{
   result.fragments=[];
   for(const selector of ["#about a",'.opening-actions a[href="#booking"]','.opening-actions a[href="#preview-collection"]']){
    await goto(page,"/opening");
    const link=page.locator(selector);
    const hash=await link.getAttribute("href");
    await link.tap();
    await page.waitForURL("**/"+ "opening"+hash);
    const anchorUrl=page.url();
    await page.locator('footer a[href="/contact"]').tap();
    await page.locator("#support-main").waitFor({state:"visible"});
    await page.goBack({waitUntil:"domcontentloaded"});
    await page.waitForURL(anchorUrl);
    await page.locator("#place-title").waitFor({state:"visible"});
    expect(await page.locator("h1").innerText().then(t=>t.replace(/\s+/g," ").trim())==="هنا، يتّسع الوقت.","wrong restored DOM");
    result.fragments.push(hash);
   }
  },{reducedMotion:"reduce"});
  await record(b,engine,"reduced-media-failure",async(page,ctx,result)=>{
   await page.route("**/*.{mp4,webp}",r=>r.abort());
   await goto(page,"/");
   const video=page.locator("video").first();await page.waitForTimeout(300);
   expect(await page.locator("h1").isVisible(),"title hidden on failure");
   const cta=page.locator(".opening-actions a[href='#booking']");expect(await cta.isVisible(),"inquiry hidden on failure");
   await cta.tap();await page.waitForURL("**/#booking",{timeout:10000});
   expect(page.url().endsWith("#booking"),"native fallback anchor failed");
   await page.waitForFunction(()=>{const e=document.querySelector("#booking");return e&&e.getBoundingClientRect().top>=0&&e.getBoundingClientRect().top<innerHeight;});
   result.videoPaused=await video.evaluate(e=>e.paused);expect(result.videoPaused,"video played during reduced failure");
  },{reducedMotion:"reduce"});
 }
 for(const [engine,b] of Object.entries(engines)){
  const ctx=await b.newContext({javaScriptEnabled:false,viewport:{width:320,height:568},reducedMotion:"reduce"});
  const page=await ctx.newPage();
  const result={engine,name:"no-js-navigation-reflow",result:"PASS",details:{widths:[]}};
  try{
   for(const width of [320,360,390,430,768,1440,1920]){
    await page.setViewportSize({width,height:width<768?568:900});await page.goto(base+"/",{waitUntil:"load"});
    const nav=page.locator(".opening-fallback-nav");
    expect(await nav.isVisible(),"no-JS navigation missing");
    const g=await page.evaluate(()=>{const n=document.querySelector(".opening-fallback-nav"), h=document.querySelector("#opening");return {width:innerWidth,scroll:document.documentElement.scrollWidth,navScroll:n.scrollWidth,navClient:n.clientWidth,navBottom:n.getBoundingClientRect().bottom,openingTop:h.getBoundingClientRect().top,links:[...n.querySelectorAll("a")].map(a=>a.getAttribute("href"))};});
    expect(g.scroll<=g.width&&g.navScroll<=g.navClient&&g.navBottom<=g.openingTop+1&&JSON.stringify(g.links)===JSON.stringify(["#booking","/villas","/owners","/about","/contact","/villas/preview-featured","/villas/preview-reef","/villas/preview-anaqa","/villas/preview-hudoo","/privacy","/terms"]),"no-JS reflow "+JSON.stringify(g));
    result.details.widths.push(g);
    if(width===320||width===390)await page.screenshot({path:path.join(dir,engine+"-no-js-"+width+".png"),fullPage:true});
   }
  }catch(e){result.result="FAIL";result.error=String(e);}
  finally{await ctx.close();}
  reports.push(result);console.log("R20 JOURNEY",JSON.stringify(result));
 }
 // Actual CSS safe-area override support is feature-detected, not claimed as device test.
 await record(engines.chromium,"chromium","safe-area-long-title",async(page,ctx,result)=>{
  const cdp=await ctx.newCDPSession(page);
  try{await cdp.send("Emulation.setSafeAreaInsetsOverride",{insets:{top:30,left:24,bottom:20,right:24}});result.safeArea="CDP override supported";}catch(e){result.safeArea="NOT RUN: CDP override unsupported";result.reason=String(e);}
  for(const route of ["/","/villas/preview-featured","/owners","/contact"]){
   await page.setViewportSize({width:320,height:568});
   await goto(page,route);
   await page.locator("h1").evaluate(e=>{e.append(document.createTextNode(" — عنوان عربي طويل لاختبار إعادة التدفق دون قطع المحتوى"));});
   const g=await page.evaluate(()=>({scroll:document.documentElement.scrollWidth,client:document.documentElement.clientWidth,heading:document.querySelector("h1").getBoundingClientRect().toJSON()}));
   expect(g.scroll<=g.client+1,route+" long title overflow");
   await page.screenshot({path:path.join(dir,"long-title-"+(route==="/"?"home":route.split("/").at(-1))+".png")});
  }
 });
}finally{await Promise.all(Object.values(engines).map(b=>b.close()));}
await writeFile(path.join(dir,"journeys.json"),JSON.stringify(reports,null,2));
if(reports.some(r=>r.result==="FAIL"))process.exitCode=1;
