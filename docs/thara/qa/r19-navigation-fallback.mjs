import { createRequire } from "node:module";
import { writeFile, mkdir } from "node:fs/promises";
import { join } from "node:path";
const require = createRequire(join(process.cwd(), "package.json"));
const { chromium, webkit } = require("@playwright/test");
const engine=process.argv[2];
const browser=await (engine==="webkit"?webkit:chromium).launch(engine==="chromium"?{executablePath:process.env.CHROMIUM_PATH,args:["--no-sandbox"]}:{});
const root=process.env.RUNNER_TEMP+"/thara-r19-evidence";
await mkdir(root,{recursive:true});
const base="http://127.0.0.1:3000";
const checks=[];
let failed=false;
async function check(name,fn){
 try {await fn();checks.push({name,status:"PASS"});console.log("PASS",name);}
 catch(e){failed=true;checks.push({name,status:"FAIL",error:String(e)});console.error("FAIL",name,String(e));}
}
const keys=["featured","reef","anaqa","hudoo"];
const c=await browser.newContext({viewport:{width:1440,height:900},reducedMotion:"reduce"});
await c.route("https://wa.me/**",r=>r.fulfill({status:200,body:"No message sent"}));
const p=await c.newPage();
await check("Twenty repeated collection to details and browser Back",async()=>{
 for(let i=0;i<20;i++){
  await p.goto(base+"/villas");
  const key=keys[i%keys.length];
  const card=p.locator(`#collection-${key}`);
  // Both the editorial image and the discovery CTA are independent valid links.
  const link=i%8<4?card.locator(`[data-collection-photo-link="${key}"]`):card.locator(`a.button[href="/villas/preview-${key}"]`);
  if(await link.count()!==1)throw Error("ambiguous targeted link "+key);
  if(await link.getAttribute("href")!=="/villas/preview-"+key)throw Error("incorrect destination");
  await link.click({timeout:5000});
  await p.waitForURL(base+"/villas/preview-"+key,{timeout:5000});
  await p.goBack();
  await p.waitForURL(base+"/villas",{timeout:5000});
 }
});
await check("Native link under image failure, reduced motion, direct deep link and new tab",async()=>{
 await p.route("**/preview-media/**",r=>r.abort());
 await p.goto(base+"/villas");
 const link=p.locator('#collection-featured [data-collection-photo-link="featured"]');
 if(await link.count()!==1)throw Error("ambiguous photo link");
 const [popup]=await Promise.all([c.waitForEvent("page",{timeout:5000}),link.click({modifiers:["Control"],timeout:5000})]);
 await popup.waitForURL(base+"/villas/preview-featured",{timeout:5000});
 await popup.close();
 await link.click({timeout:5000});
 await p.waitForURL(base+"/villas/preview-featured",{timeout:5000});
 await p.goto(base+"/villas#collection-reef");
 if(!p.url().endsWith("#collection-reef"))throw Error(p.url());
 const reef=p.locator('#collection-reef a.button[href="/villas/preview-reef"]');
 if(await reef.count()!==1)throw Error("missing discovery CTA");
 await reef.click({timeout:5000});
 await p.waitForURL(base+"/villas/preview-reef",{timeout:5000});
 await p.goBack();
 await p.waitForURL(base+"/villas#collection-reef",{timeout:5000});
 await p.unroute("**/preview-media/**");
});
await check("Slow image never gates native route and Back",async()=>{
 const slow=async r=>{await new Promise(resolve=>setTimeout(resolve,3000));await r.continue().catch(()=>{});};
 await p.route("**/preview-media/**",slow);
 await p.goto(base+"/villas",{waitUntil:"domcontentloaded"});
 const photo=p.locator('#collection-anaqa [data-collection-photo-link="anaqa"]');
 // URL commits without waiting for slow destination images.
 await photo.click({timeout:5000,noWaitAfter:true});
 await p.waitForURL(base+"/villas/preview-anaqa",{waitUntil:"commit",timeout:5000});
 await p.goBack({waitUntil:"commit"});
 await p.waitForURL(base+"/villas",{waitUntil:"commit",timeout:5000});
 await p.unroute("**/preview-media/**",slow);
});
await check("Phone native menu keyboard Escape and focus",async()=>{
 await p.setViewportSize({width:320,height:640});
 await p.goto(base+"/owners");
 const summary=p.locator("header summary");
 await summary.focus();
 await p.keyboard.press("Enter");
 if(await p.locator("header details").getAttribute("open")===null)throw Error("closed");
 await p.keyboard.press("Escape");
 if(await p.locator("header details").getAttribute("open")!==null)throw Error("not closed");
 if(!(await summary.evaluate(e=>e===document.activeElement)))throw Error("focus");
});
await c.close();
await browser.close();
await writeFile(join(root,`fallback-${engine}.json`),JSON.stringify(checks,null,2));
if(failed)process.exitCode=1;
