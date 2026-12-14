import { chromium } from "@playwright/test";
import fs from "node:fs/promises";
const out = process.env.EVIDENCE_DIR ?? "/workspace/work/r03/evidence";
await fs.mkdir(out, { recursive: true });
const browser = await chromium.launch({
  executablePath: "/usr/bin/chromium",
  args: ["--no-sandbox"],
  ignoreDefaultArgs: ["--disable-back-forward-cache"],
});
const context = await browser.newContext({
  viewport: { width: 1440, height: 900 },
});
const page = await context.newPage();
await page.addInitScript(() => {
  addEventListener("pageshow", (e) => {
    window.__persisted = e.persisted;
  });
});
await page.goto("http://127.0.0.1:3000/motion-lab");
await page.waitForFunction(
  () => window.__THARA_MOTION__?.snapshot().scopes === 4,
);
const before = await page.evaluate(() => window.__THARA_MOTION__.snapshot());
await page.goto("http://127.0.0.1:3000/design-system");
await page.goBack({ waitUntil: "commit" });
await page.waitForFunction(
  () => window.__THARA_MOTION__?.snapshot().scopes === 4,
);
const bfcache = await page.evaluate(() => ({
  persisted: window.__persisted,
  scope: window.__THARA_MOTION__.snapshot(),
  navigation: performance.getEntriesByType("navigation")[0].type,
}));
const cdp = await context.newCDPSession(page);
await cdp.send("Emulation.setCPUThrottlingRate", { rate: 4 });
await page.evaluate(() =>
  scrollTo(
    0,
    document.querySelector("[data-motion-pin]").getBoundingClientRect().top +
      scrollY -
      innerHeight +
      150,
  ),
);
await page.waitForFunction(
  () => document.querySelector("[data-motion-pin]").dataset.pin === "active",
);
const start = await page
  .locator("[data-motion-pin]")
  .evaluate((el) => Number(el.dataset.scrollStart));
const range = 900 * 0.75;
const positions = [];
for (const p of [0, 0.45, 1]) {
  await page.evaluate((y) => scrollTo(0, y), start + range * p);
  await page.waitForTimeout(400);
  positions.push(
    await page.locator("[data-pin-media]").evaluate((el) => ({
      clip: getComputedStyle(el).clipPath,
      transform: getComputedStyle(el).transform,
      progress: el.closest("[data-motion-pin]").dataset.progress,
    })),
  );
}
let tracing;
const traceDone = new Promise((resolve) =>
  cdp.once("Tracing.tracingComplete", (r) => resolve(r.stream)),
);
await cdp.send("Tracing.start", {
  categories: "devtools.timeline,blink.user_timing,v8",
  transferMode: "ReturnAsStream",
});
await page.evaluate(() => {
  window.__frames = [];
  window.__long = [];
  const begin = performance.now();
  window.__frameStart = begin;
  window.__observer = new PerformanceObserver((l) => {
    for (const e of l.getEntries())
      if (e.startTime >= begin)
        window.__long.push({ start: e.startTime, duration: e.duration });
  });
  window.__observer.observe({ type: "longtask", buffered: true });
  let prev = performance.now();
  function draw(t) {
    window.__frames.push(t - prev);
    prev = t;
    window.__frameProbe = requestAnimationFrame(draw);
  }
  window.__frameProbe = requestAnimationFrame(draw);
});
for (let i = 0; i < 60; i++) {
  await page.evaluate(
    (y) => scrollTo(0, y),
    start + range * (i < 30 ? i / 30 : (60 - i) / 30),
  );
  await page.waitForTimeout(85);
}
const timing = await page.evaluate(() => {
  cancelAnimationFrame(window.__frameProbe);
  window.__observer.disconnect();
  return {
    frameIntervals: window.__frames,
    longTasks: window.__long,
    elapsed: performance.now() - window.__frameStart,
  };
});
await cdp.send("Tracing.end");
tracing = await traceDone;
let trace = "";
for (;;) {
  const chunk = await cdp.send("IO.read", { handle: tracing });
  trace += chunk.data;
  if (chunk.eof) break;
}
await cdp.send("IO.close", { handle: tracing });
await fs.writeFile(out + "/motion-trace.json", trace);
const frames = timing.frameIntervals.filter((x) => x > 0).sort((a, b) => a - b);
const summary = {
  before,
  bfcache,
  positions,
  cpuSlowdown: 4,
  traceSeconds: timing.elapsed / 1000,
  frameP95Ms: frames[Math.floor(frames.length * 0.95)],
  longTasks: timing.longTasks,
  note: "Linux Chromium simulation. Frame probe exists only during the measured trace, not in application runtime.",
};
await fs.writeFile(
  out + "/motion-audit.json",
  JSON.stringify(summary, null, 2),
);
console.log(JSON.stringify(summary, null, 2));
await cdp.send("Emulation.setCPUThrottlingRate", { rate: 1 });
for (const width of [1440, 768, 390, 320]) {
  await page.setViewportSize({ width, height: width < 600 ? 844 : 900 });
  await page.goto("http://127.0.0.1:3000/motion-lab");
  await page.evaluate(() => document.fonts.ready);
  await page.screenshot({ path: out + `/R03-${width}.png`, fullPage: true });
}
await context.close();
await browser.close();
