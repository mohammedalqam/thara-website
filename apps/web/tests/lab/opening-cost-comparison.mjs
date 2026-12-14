import { chromium } from "@playwright/test";
import fs from "node:fs/promises";
const out = process.env.EVIDENCE_DIR ?? "/workspace/work/r04/evidence";
const browser = await chromium.launch({
  executablePath: "/usr/bin/chromium",
  args: ["--no-sandbox"],
});
const result = [];
for (const mode of ["film", "poster"]) {
  const c = await browser.newContext({
    viewport: { width: 390, height: 844 },
    isMobile: true,
    hasTouch: true,
    reducedMotion: mode === "poster" ? "reduce" : "no-preference",
  });
  const p = await c.newPage();
  const cdp = await c.newCDPSession(p);
  await cdp.send("Emulation.setCPUThrottlingRate", { rate: 4 });
  await p.goto("http://127.0.0.1:3000/opening");
  if (mode === "film")
    await p.waitForFunction(
      () => document.querySelector("video")?.readyState >= 2,
    );
  else await p.evaluate(() => document.fonts.ready);
  await p.evaluate(() => {
    window.__cost = { start: performance.now(), tasks: [] };
    window.__costObserver = new PerformanceObserver((l) => {
      for (const e of l.getEntries())
        if (e.startTime >= window.__cost.start)
          window.__cost.tasks.push({
            t: e.startTime - window.__cost.start,
            d: e.duration,
          });
    });
    window.__costObserver.observe({ type: "longtask", buffered: true });
  });
  await p.waitForTimeout(15200);
  result.push({
    mode,
    ...(await p.evaluate(() => ({
      duration: performance.now() - window.__cost.start,
      tasks: window.__cost.tasks,
      scope: window.__THARA_MOTION__?.snapshot(),
      ready: document.querySelector("video").readyState,
      paused: document.querySelector("video").paused,
    }))),
  });
  await c.close();
}
await browser.close();
await fs.writeFile(
  out + "/opening-cost-comparison.json",
  JSON.stringify(
    {
      environment:
        "390x844 touch, Linux Chromium, CPU4; no continuous RAF probe or CDP tracing; compare native longtask observer after readiness, 15.2s each",
      result,
    },
    null,
    2,
  ),
);
console.log(result);
