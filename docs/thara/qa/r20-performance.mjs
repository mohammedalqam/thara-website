import { createRequire } from "node:module";
import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
const { chromium } = createRequire(path.resolve("package.json"))("@playwright/test");
const output=process.env.R20_EVIDENCE_DIR;
const base=process.env.PREVIEW_BASE_URL??"http://127.0.0.1:3000";
if(!output)throw Error("R20_EVIDENCE_DIR required");
await mkdir(output,{recursive:true});
const routes=["/","/villas","/villas/preview-featured","/villas/preview-reef","/villas/preview-anaqa","/villas/preview-hudoo","/owners","/about","/contact","/privacy","/terms","/missing-r20"];
const profiles=[{name:"mobile390-slow",width:390,height:844,ms:150,mbps:1.6,cpu:4,touch:true},{name:"desktop1440",width:1440,height:900,ms:40,mbps:10,cpu:1,touch:false}];
const browser=await chromium.launch({args:["--no-sandbox"]});
const data=[];
async function measure(route,profile){
 const ctx=await browser.newContext({viewport:{width:profile.width,height:profile.height},hasTouch:profile.touch,isMobile:profile.touch,deviceScaleFactor:1,reducedMotion:"reduce"});
 const page=await ctx.newPage();const cdp=await ctx.newCDPSession(page);
 await cdp.send("Network.enable");
 await cdp.send("Network.setCacheDisabled",{cacheDisabled:false});
 await cdp.send("Network.emulateNetworkConditions",{offline:false,latency:profile.ms,downloadThroughput:profile.mbps*1e6/8,uploadThroughput:750e3/8});
 await cdp.send("Emulation.setCPUThrottlingRate",{rate:profile.cpu});
 await page.addInitScript(()=>{
  window.__r20={lcp:0,cls:0,longTasks:[],lcpElement:null};
  for(const type of ["largest-contentful-paint","layout-shift","longtask"]){
   try{new PerformanceObserver(list=>{for(const e of list.getEntries()){
    if(type==="largest-contentful-paint"){window.__r20.lcp=e.startTime;window.__r20.lcpElement=e.element?.tagName??null;}
    if(type==="layout-shift"&&!e.hadRecentInput)window.__r20.cls+=e.value;
    if(type==="longtask")window.__r20.longTasks.push({start:e.startTime,duration:e.duration});
   }}).observe({type,buffered:true});}catch{}
  }
 });
 try{
  for(let iteration=1;iteration<=3;iteration++)for(const cache of ["cold","warm"]){
   if(cache==="cold")await cdp.send("Network.clearBrowserCache");
   const trace=iteration===1&&cache==="cold"&&route==="/";
   if(trace)await ctx.tracing.start({screenshots:true,snapshots:true,sources:false});
   const response=await page.goto(base+route,{waitUntil:"load",timeout:60000});
   await page.evaluate(()=>document.fonts.ready);
   await page.waitForTimeout(700);
   const result=await page.evaluate(()=>{
    const nav=performance.getEntriesByType("navigation")[0];
    const resources=[nav,...performance.getEntriesByType("resource")].filter(Boolean).map(e=>({name:e.name,type:e.initiatorType??e.entryType,encoded:e.encodedBodySize,transfer:e.transferSize,duration:e.duration,responseEnd:e.responseEnd}));
    return {...window.__r20,resources,domContentLoaded:nav?.domContentLoadedEventEnd,navigationDuration:nav?.duration,paint:performance.getEntriesByType("paint").map(e=>({name:e.name,start:e.startTime})),rtl:document.documentElement.dir,scrollWidth:document.documentElement.scrollWidth,viewport:innerWidth};
   });
   const row={profile:profile.name,route,iteration,cache,status:response?.status(),...result};data.push(row);
   console.log("R20 PERF",JSON.stringify({profile:profile.name,route,iteration,cache,lcp:Math.round(result.lcp),cls:result.cls,transfer:result.resources.reduce((a,e)=>a+e.transfer,0)}));
   if(trace)await ctx.tracing.stop({path:path.join(output,"trace-"+profile.name+".zip")});
  }
 }catch(e){data.push({profile:profile.name,route,error:String(e)});console.log("R20 PERF ERROR",profile.name,route,String(e));}
 finally{await ctx.close();}
}
try{
 // Two profiles, serial measurements within each profile. Avoid overlapping CPU-throttled mobile samples.
 for(const profile of profiles) for(const route of routes) await measure(route,profile);
}finally{await browser.close();}
const errors=data.filter(x=>x.error);
await writeFile(path.join(output,"performance-m12.json"),JSON.stringify({environment:"Chromium Linux, localhost production build, reduced motion, CDP simulated network/CPU, not field metrics or physical mobile. 3 cold/warm per page per profile; cache cleared for cold. Browser resource timings, not compressed delivery guarantee.",profiles,rows:data},null,2));
console.log("R20 PERF SUMMARY",JSON.stringify({rows:data.length,errors:errors.length,over2500:data.filter(x=>x.lcp>2500).length,overCls:data.filter(x=>x.cls>.1).length}));
if(errors.length)process.exitCode=1;
