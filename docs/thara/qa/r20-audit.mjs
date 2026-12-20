import { createRequire } from "node:module";
import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
const require = createRequire(path.resolve("package.json"));
const { chromium, webkit } = require("@playwright/test");
const mode = process.env.R20_MODE ?? "baseline";
const base = process.env.PREVIEW_BASE_URL ?? "http://127.0.0.1:3000";
const dir = process.env.R20_EVIDENCE_DIR;
if (!dir) throw Error("R20_EVIDENCE_DIR is required");
const routes = [
  ["home","/"],["opening","/opening"],["collection","/villas"],["featured","/villas/preview-featured"],
  ["reef","/villas/preview-reef"],["anaqa","/villas/preview-anaqa"],["hudoo","/villas/preview-hudoo"],
  ["owners","/owners"],["about","/about"],["contact","/contact"],["privacy","/privacy"],
  ["terms","/terms"],["404","/missing-r20"],
];
const mainSizes = [[320,568],[360,800],[390,844],[430,932],[768,1024],[1440,900],[1920,1080]];
const profiles = [
  ...mainSizes.map(([w,h])=>({name:`${w}`,w,h,capture:true})),
  ...[599,600,899,900,1024,1199,1200].map(w=>({name:`boundary-${w}`,w,h:820})),
  ...[[568,320],[844,390]].map(([w,h])=>({name:`landscape-${w}`,w,h})),
  ...[320,390,768].map(w=>({name:`text200-${w}`,w,h:w===768?1024:844,scale:true})),
  {name:"keyboard-height",w:390,h:400},
];
await mkdir(dir,{recursive:true});
function px(n){return Math.round(n*10)/10;}
const all = [];
const issueRows = [];
const interactions = [];
function check(row, issue, info){row.issues.push({issue,info});}
async function visual(page, filename, fullPage=false){
  await page.screenshot({path:path.join(dir,filename+".jpg"),type:"jpeg",quality:80,fullPage,animations:"disabled",timeout:15000});
}
async function scan(page){
  return await page.evaluate(()=>{
    const root=document.documentElement;
    const w=root.clientWidth;
    const visible=e=>{
      const s=getComputedStyle(e),r=e.getBoundingClientRect();
      return s.display!=="none"&&s.visibility!=="hidden"&&Number(s.opacity)!==0&&r.width>1&&r.height>1&&!e.closest("[hidden], [aria-hidden='true'], dialog:not([open]), details:not([open]) > :not(summary)");
    };
    const describe=e=>({tag:e.tagName,cls:typeof e.className==="string"?e.className.slice(0,90):"",text:(e.innerText??e.textContent??"").trim().slice(0,70)});
    const outside=[...document.querySelectorAll("main *, header *, footer *")].filter(e=>visible(e)&&e instanceof HTMLElement && !["SCRIPT","STYLE"].includes(e.tagName)).filter(e=>{const r=e.getBoundingClientRect();return r.left<-2||r.right>w+2;}).slice(0,20).map(e=>({...describe(e),left:Math.round(e.getBoundingClientRect().left),right:Math.round(e.getBoundingClientRect().right)}));
    const small=[...document.querySelectorAll("main p,main span,main small,main figcaption,main label,main a,main button,footer a,header a,header summary")].filter(e=>visible(e)&&e.textContent.trim().length>1&&+parseFloat(getComputedStyle(e).fontSize)<13&&!e.querySelector("p,span,small,a,button")).slice(0,40).map(e=>({...describe(e),font:getComputedStyle(e).fontSize}));
    const skip=[...document.querySelectorAll(".skip-link")].map(e=>{
      const r=e.getBoundingClientRect(),s=getComputedStyle(e),intersect=r.bottom>0&&r.top<innerHeight&&r.right>0&&r.left<innerWidth;
      const x=Math.max(0,Math.min(innerWidth-1,(r.left+r.right)/2)),y=Math.max(0,Math.min(innerHeight-1,(r.top+r.bottom)/2));
      return {active:document.activeElement===e,focusVisible:e.matches(":focus-visible"),intersect,hit:!!document.elementFromPoint(x,y)&&e.contains(document.elementFromPoint(x,y)),top:Math.round(r.top),bottom:Math.round(r.bottom),visibility:s.visibility,clip:s.clipPath};
    });
    const header=document.querySelector("[data-site-header]");const hr=header?.getBoundingClientRect();
    const h1=document.querySelector("h1"),h1Rect=h1?.getBoundingClientRect();
    const touch=[...document.querySelectorAll("button:not([disabled]), summary, a.button, a.text-link,header a,footer a")].filter(e=>visible(e)&&!e.classList.contains("skip-link")).filter(e=>{const r=e.getBoundingClientRect();return r.height<43||r.width<43;}).slice(0,40).map(e=>({...describe(e),width:Math.round(e.getBoundingClientRect().width),height:Math.round(e.getBoundingClientRect().height)}));
    return {viewport:w,scrollWidth:root.scrollWidth,bodyWidth:document.body.scrollWidth,dir:root.dir,lang:root.lang,
      title:document.title,header:header?{position:getComputedStyle(header).position,height:Math.round(hr.height),scroll:header.scrollWidth,client:header.clientWidth}:null,
      heading:h1?{text:h1.innerText,top:Math.round(h1Rect.top),bottom:Math.round(h1Rect.bottom)}:null,skip,outside,small,touch};
  });
}
async function scaleText(page){
  // Explicit text-only 200% proxy; does not claim browser accessibility text settings.
  await page.evaluate(()=>{
    const els=[...document.querySelectorAll("body,body *")].filter(e=>e instanceof HTMLElement&&!["SCRIPT","STYLE","NOSCRIPT","SVG","PATH"].includes(e.tagName));
    const values=els.map(e=>{const s=getComputedStyle(e);return [e,parseFloat(s.fontSize),s.lineHeight==="normal"?null:parseFloat(s.lineHeight)];});
    for(const [e,size,lh] of values)if(Number.isFinite(size)){e.style.setProperty("font-size",size*2+"px","important");if(Number.isFinite(lh))e.style.setProperty("line-height",lh*2+"px","important");}
  });
}
async function ready(page,route){
  const resp=await page.goto(base+route,{waitUntil:"domcontentloaded",timeout:25000});
  await page.evaluate(()=>document.fonts.ready);
  await page.waitForTimeout(120);
  return resp?.status();
}
async function runProfile(browser,engine,p){
  const ctx=await browser.newContext({viewport:{width:p.w,height:p.h},deviceScaleFactor:1,hasTouch:p.w<900,isMobile:p.w<900,reducedMotion:"reduce"});
  await ctx.route("**/*",r=>r.request().url().startsWith(base)?r.continue():r.abort());
  const page=await ctx.newPage();
  for(const [key,route] of routes){
    const row={engine,profile:p.name,key,route,w:p.w,h:p.h,issues:[]};
    try{
      row.status=await ready(page,route);if(p.scale)await scaleText(page);
      await page.waitForTimeout(80);
      Object.assign(row,await scan(page));
      if(row.scrollWidth>row.viewport+1||row.bodyWidth>row.viewport+1)check(row,"horizontal-overflow",{scroll:row.scrollWidth,body:row.bodyWidth,viewport:row.viewport});
      if(row.dir!=="rtl"||row.lang!=="ar")check(row,"rtl-language",row.dir);
      if(row.status!==(key==="404"?404:200))check(row,"http-status",row.status);
      if(row.skip.some(s=>s.hit&&!s.active))check(row,"unfocused-skip-visible",row.skip);
      if(row.header?.height===0) check(row,"header-not-rendered-at-audit",row.header);
      if(row.header?.position==="fixed"&&row.heading&&row.heading.top>=0&&row.heading.top<row.header.height)check(row,"fixed-header-heading-overlap",{heading:row.heading,header:row.header});
      if(row.header?.scroll>row.header?.client+1)check(row,"header-overflow",row.header);
      if((p.capture||p.scale)&&engine==="chromium"){
        await visual(page,`${mode}-${key}-${p.name}`);
        if([320,390].includes(p.w)&&p.capture){
          // Eager-load existing images for faithful full-page evidence without changing content.
          await page.evaluate(()=>{for(const i of document.images) if(i.loading==="lazy")i.loading="eager";});
          await page.waitForTimeout(240);
          await visual(page,`${mode}-${key}-${p.name}-full`,true);
        }
      }
      // Real keyboard Tab then Enter on skip and capture actual destination + visibility.
      if((p.w===320||p.w===390)&&!p.scale&&p.capture){
        await page.keyboard.press("Tab");
        const first=await page.evaluate(()=>({html:document.activeElement?.outerHTML.slice(0,220),skip:document.activeElement?.classList.contains("skip-link"),visible:document.activeElement?.matches(":focus-visible")}));
        row.firstTab=first;
        if(!first.skip)check(row,"first-tab-not-skip",first);
        else{
          await page.keyboard.press("Enter");
          await page.waitForTimeout(180);
          row.skipAfter=await scan(page);
          if(row.skipAfter.skip.some(s=>s.hit&&!s.active))check(row,"skip-visible-after-activation",row.skipAfter.skip);
          await page.evaluate(()=>{document.activeElement?.blur();window.scrollTo(0,Math.floor(document.documentElement.scrollHeight/3));});
          await page.waitForTimeout(100);
          row.skipScrolled=(await scan(page)).skip;
          if(row.skipScrolled.some(s=>s.hit&&!s.active))check(row,"unfocused-skip-visible-after-scroll",row.skipScrolled);
        }
      }
      if(row.issues.length)issueRows.push({engine,profile:p.name,key,issues:row.issues});
    }catch(e){check(row,"audit-error",String(e));issueRows.push({engine,profile:p.name,key,issues:row.issues});}
    all.push(row);
  }
  await ctx.close();
}
const engines={chromium:await chromium.launch({args:["--no-sandbox"]}),webkit:await webkit.launch()};
try{
  // Serial profiles per engine avoid screenshot/viewport race; run engines in parallel.
  await Promise.all(Object.entries(engines).map(async([engine,b])=>{
    for(const p of (engine==="webkit"?profiles.filter(p=>p.capture||p.name==="landscape-844"||p.name==="text200-320"):profiles)){await runProfile(b,engine,p);console.log("R20 profile",engine,p.name,"done",all.length);}
  }));
  for(const [engine,browser] of Object.entries(engines)){
    for(const key of ["home","featured","reef","anaqa","hudoo","collection","owners","contact","privacy"]){
      const route=routes.find(x=>x[0]===key)[1];
      const ctx=await browser.newContext({viewport:{width:320,height:568},deviceScaleFactor:1,isMobile:true,hasTouch:true,reducedMotion:"reduce",recordVideoDir:path.join(dir,"video-"+engine)});
      await ctx.route("**/*",r=>r.request().url().startsWith(base)?r.continue():r.abort());
      const page=await ctx.newPage();const result={engine,key,checks:[]};
      try{
        await ready(page,route);
        const trigger=page.locator(".opening-menu-trigger, [data-site-header] summary").first();
        if(await trigger.isVisible()){
          for(let i=0;i<10;i++){
            await trigger.click();
            if(!await page.locator("dialog[open],details[open]").first().isVisible())throw Error("menu did not open");
            await page.keyboard.press("Escape");await page.waitForTimeout(80);
            if(!await trigger.evaluate(e=>document.activeElement===e))throw Error("menu Escape did not restore focus");
          }
          result.checks.push("10 menu cycles, Escape/focus");
          await trigger.click();
          await page.setViewportSize({width:568,height:320});await page.waitForTimeout(150);
          const dialog=page.locator("dialog[open],details[open] nav").first();
          result.menuLandscape=await dialog.evaluate(e=>({client:e.clientHeight,scroll:e.scrollHeight,rect:e.getBoundingClientRect().toJSON(),overflow:getComputedStyle(e).overflowY}));
          await visual(page,`${mode}-${engine}-${key}-menu-landscape`);
          await page.keyboard.press("Escape");await page.setViewportSize({width:320,height:568});
        }
        if(key==="home"||key==="featured"){
          const frame=page.locator("[data-gallery-frame]").first();
          if(await frame.count()){
            await frame.scrollIntoViewIfNeeded();
            const next=page.getByRole("button",{name:"الصورة التالية"}).first();
            for(let i=0;i<20;i++)await next.click({timeout:3500});
            await page.waitForTimeout(700);
            result.gallery=await frame.evaluate(e=>e.closest("[data-gallery-index]")?.getAttribute("data-gallery-index"));
            const zoom=page.getByRole("link",{name:"عرض الصورة بحجم أكبر"}).first();
            if(await zoom.count()){
              await zoom.click();await page.waitForTimeout(200);
              const dlg=page.locator("dialog[open]").first();await dlg.waitFor({state:"visible",timeout:10000});
              await page.setViewportSize({width:568,height:320});await page.waitForTimeout(120);
              await visual(page,`${mode}-${engine}-${key}-gallery-landscape`);
              await page.keyboard.press("Escape");await dlg.waitFor({state:"hidden",timeout:10000});
              await page.waitForFunction(e=>document.activeElement===e,await zoom.elementHandle());
              result.checks.push("20 gallery choices and rotated dialog/Escape/focus");
            }
          }
        }
        if(key==="home"){
          await page.setViewportSize({width:320,height:568});await ready(page,"/#booking");await page.waitForTimeout(200);
          result.booking=await page.evaluate(()=>{const e=document.querySelector("#booking"),h=document.querySelector("[data-site-header]");return {targetTop:e?.getBoundingClientRect().top,headerBottom:h?.getBoundingClientRect().bottom,hash:location.hash};});
        }
        result.status="PASS";
      }catch(e){result.status="FAIL";result.error=String(e);}
      interactions.push(result);console.log("R20 INTERACTION",JSON.stringify(result));
      await ctx.close();
    }
  }
}finally{await Promise.all(Object.values(engines).map(b=>b.close()));}
await writeFile(path.join(dir,"matrix.json"),JSON.stringify(all,null,2));
await writeFile(path.join(dir,"issues.json"),JSON.stringify(issueRows,null,2));
await writeFile(path.join(dir,"interactions.json"),JSON.stringify(interactions,null,2));
const byIssue={};for(const x of issueRows)for(const i of x.issues)byIssue[i.issue]=(byIssue[i.issue]??0)+1;
console.log("R20 SUMMARY",JSON.stringify({mode,rows:all.length,issueRows:issueRows.length,byIssue,interactions,smallRows:all.filter(r=>r.small?.length).length,touchRows:all.filter(r=>r.touch?.length).length}));
for(const x of issueRows.slice(0,80)) console.log("R20 ISSUE",JSON.stringify(x));
if(mode==="candidate"&&(issueRows.length||interactions.some(r=>r.status==="FAIL")))process.exitCode=1;
