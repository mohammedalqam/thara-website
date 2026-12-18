import { chromium } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import { mkdir, writeFile } from "node:fs/promises";
import { join } from "node:path";

const dest = process.env.RUNNER_TEMP + "/thara-r17-evidence";
const base = "http://127.0.0.1:3000";
const routes = { P01: "/about", P02: "/contact", P05: "/privacy", P06: "/terms", P08: "/missing-r17-test" };
await mkdir(dest, { recursive: true });
const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH, args: ["--no-sandbox"] });
const metrics = [];
async function context(options) {
  const ctx = await browser.newContext(options);
  await ctx.route("**/*", r => {
    const url = r.request().url();
    return url.startsWith(base + "/") || url.startsWith("data:") ? r.continue() : r.abort();
  });
  return ctx;
}
try {
  for (const [id, route] of Object.entries(routes)) {
    for (const [width, height] of [[1440,900],[768,1024],[390,844],[320,640]]) {
      const ctx = await context({ viewport: { width, height }, reducedMotion: "reduce", deviceScaleFactor: 1 });
      const page = await ctx.newPage();
      const response = await page.goto(base + route);
      if (response.status() !== (id === "P08" ? 404 : 200)) throw Error("Unexpected status: " + route);
      await page.evaluate(() => document.fonts.ready);
      await page.waitForLoadState("networkidle");
      const initial = await page.evaluate(() => {
        const r = performance.getEntriesByType("resource"), n = performance.getEntriesByType("navigation")[0];
        const sum = items => items.reduce((s,x) => s+x.transferSize,0);
        return { initialTransfer: sum(r)+(n?.transferSize??0), initialImages: sum(r.filter(x=>x.initiatorType==="img"||/\.webp($|\?)/.test(x.name))), initialJS: sum(r.filter(x=>x.initiatorType==="script"||/\.js($|\?)/.test(x.name))) };
      });
      for (const image of await page.locator("main img:visible").all()) { await image.scrollIntoViewIfNeeded(); await image.evaluate(el=>el.decode()); }
      await page.evaluate(() => window.scrollTo(0,0));
      await page.screenshot({ path: join(dest, id+"-"+width+"-opening.png"), animations: "disabled" });
      await page.screenshot({ path: join(dest, id+"-"+width+"-full.jpg"), type:"jpeg", quality:88, fullPage:true, animations: "disabled" });
      const geometry = await page.evaluate(() => ({
        width: innerWidth, documentWidth: document.documentElement.scrollWidth,
        height: document.documentElement.scrollHeight,
        heading: document.querySelector("h1").innerText,
        brokenImages: [...document.querySelectorAll("main img")].filter(i=>!i.complete||!i.naturalWidth).length,
        robots: document.querySelector('meta[name="robots"]')?.content
      }));
      const result = {id,route,status:response.status(),...geometry,...initial};
      if (geometry.documentWidth > width+1 || geometry.brokenImages || !geometry.robots?.includes("noindex")) throw Error("Geometry / protection failure: "+JSON.stringify(result));
      if (initial.initialImages > (id==="P01"?120000:0) || initial.initialJS > 160000 || initial.initialTransfer > 550000) throw Error("Initial budget failure: "+JSON.stringify(result));
      if (width===390 || width===1440) {
        const axe = await new AxeBuilder({page}).include("main").withTags(["wcag2a","wcag2aa","wcag21aa"]).analyze();
        result.axe = axe.violations.map(v=>({id:v.id,impact:v.impact,targets:v.nodes.map(n=>n.target)}));
        if (result.axe.length) throw Error("Axe main violations: "+JSON.stringify(result));
      }
      if (width===1440 && (id==="P05"||id==="P06")) await page.pdf({path:join(dest,id+"-draft-print.pdf"),format:"A4",printBackground:false,margin:{top:"12mm",bottom:"12mm",left:"12mm",right:"12mm"}});
      console.log("R17 lab "+JSON.stringify(result)); metrics.push(result);
      await ctx.close();
    }
  }
  for (const [width,height,reducedMotion] of [[1440,900,"no-preference"],[390,844,"reduce"]]){
    const ctx=await context({viewport:{width,height},reducedMotion,recordVideo:{dir:dest,size:{width,height}}});
    const page=await ctx.newPage(); await page.goto(base+"/about"); await page.evaluate(()=>document.fonts.ready);
    await page.waitForTimeout(850);
    for(const id of ["P01-intro","P01-purpose","P01-close"]){await page.locator('[data-support-scene="'+id+'"]').scrollIntoViewIfNeeded();await page.waitForTimeout(500);}
    const video=page.video(); await ctx.close(); await video.saveAs(join(dest,"P01-"+width+"-"+reducedMotion+".webm")); await video.delete();
  }
  await writeFile(join(dest,"metrics.json"), JSON.stringify({commit:process.env.GITHUB_SHA,metrics},null,2));
} finally { await browser.close(); }
