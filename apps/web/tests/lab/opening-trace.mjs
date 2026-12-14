import { chromium } from "@playwright/test";
import fs from "node:fs/promises";
const out = process.env.EVIDENCE_DIR ?? "/workspace/work/r04/evidence";
const b = await chromium.launch({
  executablePath: "/usr/bin/chromium",
  args: ["--no-sandbox"],
});
const p = await b.newPage({
  viewport: { width: 390, height: 844 },
  isMobile: true,
  hasTouch: true,
});
const cdp = await p.context().newCDPSession(p);
await cdp.send("Emulation.setCPUThrottlingRate", { rate: 4 });
await cdp.send("Tracing.start", {
  categories: "devtools.timeline,blink.user_timing,v8",
  transferMode: "ReturnAsStream",
});
await p.addInitScript(() => {
  window.__filmTrace = { tasks: [], frames: [], marks: [] };
  new PerformanceObserver((list) => {
    for (const e of list.getEntries())
      window.__filmTrace.tasks.push({ t: e.startTime, d: e.duration });
  }).observe({ type: "longtask", buffered: true });
  document.addEventListener(
    "playing",
    () => {
      const t = performance.now();
      performance.mark("H01:first-playing");
      window.__filmTrace.marks.push(t);
    },
    { capture: true },
  );
});
await p.goto("http://127.0.0.1:3000/opening");
await p.waitForFunction(() => document.querySelector("video")?.readyState >= 2);
await p.evaluate(() => {
  let prev = performance.now();
  const until = prev + 15200;
  function frame(now) {
    window.__filmTrace.frames.push(now - prev);
    prev = now;
    if (now < until) requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
});
await p.waitForTimeout(15400);
const result = await p.evaluate(() => ({
  version: navigator.userAgent,
  ...window.__filmTrace,
  duration: document.querySelector("video").duration,
  scope: window.__THARA_MOTION__?.snapshot(),
  reveal: document.querySelector("#opening").dataset.revealDuration,
}));
const ended = new Promise((resolve) =>
  cdp.once("Tracing.tracingComplete", resolve),
);
await cdp.send("Tracing.end");
const { stream } = await ended;
let trace = "";
while (true) {
  const part = await cdp.send("IO.read", { handle: stream });
  trace += part.data;
  if (part.eof) break;
}
await cdp.send("IO.close", { handle: stream });
await fs.writeFile(out + "/opening-mobile-cpu4.trace.json", trace);
const frames = result.frames.filter((x) => x > 0).sort((a, b) => a - b);
result.frameP95 = frames[Math.floor(frames.length * 0.95)];
result.motionLongTasks = result.tasks.filter((x) => x.t >= result.marks[0]);
result.environment =
  "Linux Chromium, CPU×4, 390×844 touch emulation, 24fps encoded movie; RAF probe measures browser scheduling, not a 60fps video claim or real device";
await fs.writeFile(
  out + "/opening-mobile-trace-summary.json",
  JSON.stringify(result, null, 2),
);
await b.close();
console.log({ p95: result.frameP95, motionLongTasks: result.motionLongTasks });
