import { createRequire } from "node:module";
import { mkdir, writeFile } from "node:fs/promises";
import { join } from "node:path";
const require=createRequire(join(process.cwd(),"package.json"));
const {chromium}=require("@playwright/test");
const dir=join(process.env.RUNNER_TEMP,"thara-r19-evidence","comparison");
await mkdir(dir,{recursive:true});
const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH,args:["--no-sandbox"]});
const result=[];
for(const [width,height] of [[1440,900],[768,1024],[390,844],[320,640]]){
 const c=await browser.newContext({viewport:{width,height},reducedMotion:"reduce"});
 for(const [label,port,route] of [["PR35",3001,"/opening"],["R19",3000,"/"]]){
  const page=await c.newPage();
  const response=await page.goto("http://127.0.0.1:"+port+route,{waitUntil:"networkidle"});
  if(response.status()!==200) throw Error(label+" HTTP "+response.status());
  await page.evaluate(()=>document.fonts.ready);
  await page.screenshot({path:join(dir,`${label}-${width}-opening.png`),animations:"disabled"});
  for (const scene of ["H08","H09","H11","H13","H14"]){
   const section=page.locator(`[data-home-story="${scene}"]`);
   if(await section.count()===0){result.push({label,width,scene,absent:true});continue;}
   await section.scrollIntoViewIfNeeded();
   for(const img of await section.locator("img").all()){
    // The native/reduced H08 rendering intentionally hides the interactive stage.
    // Only the art presented in this viewport can be scrolled or compared.
    if(!await img.isVisible()) continue;
    await img.scrollIntoViewIfNeeded();
    await img.evaluate(async i=>{if(i.decode)await i.decode();});
   }
   await section.screenshot({path:join(dir,`${label}-${width}-${scene}.png`),animations:"disabled"});
   result.push({label,width,scene,sourceImages:await section.locator("img").evaluateAll(imgs=>imgs.map(i=>({src:i.getAttribute("src"),srcset:i.getAttribute("srcset"),sizes:i.getAttribute("sizes")}))),images:await section.locator("img").evaluateAll(imgs=>imgs.filter(i=>i.getClientRects().length>0).map(i=>({src:new URL(i.currentSrc||i.src).pathname,width:i.naturalWidth,height:i.naturalHeight,fit:getComputedStyle(i).objectFit,position:getComputedStyle(i).objectPosition})))});
  }
  for(const img of await page.locator("main img[loading=lazy]").all()) if(await img.isVisible())await img.scrollIntoViewIfNeeded();
  await page.evaluate(()=>window.scrollTo({top:0,behavior:"instant"}));
  await page.screenshot({path:join(dir,`${label}-${width}-full.jpg`),type:"jpeg",quality:85,fullPage:true,animations:"disabled"});
  await page.close();
 }
 await c.close();
}
await browser.close();
await writeFile(join(dir,"composition.json"),JSON.stringify(result,null,2));
for(const row of result.filter(r=>r.label==="PR35"&&!r.absent)){
 const next=result.find(r=>r.label==="R19"&&r.width===row.width&&r.scene===row.scene);
 if(!next||next.absent)throw Error("Qualified scene disappeared: "+JSON.stringify(row));
 if(JSON.stringify(row.sourceImages)!==JSON.stringify(next.sourceImages))throw Error("Qualified scene source images changed: "+JSON.stringify({row,next}));
 if(JSON.stringify(row.images)!==JSON.stringify(next.images))throw Error("Qualified scene visible image presentation changed: "+JSON.stringify({row,next}));
}
