import { chromium } from "@playwright/test";
import fs from "node:fs/promises";
const out = process.env.EVIDENCE_DIR ?? "/workspace/work/r05/evidence";
const b = await chromium.launch({
  executablePath: process.env.CHROMIUM_PATH ?? "/usr/bin/chromium",
  args: ["--no-sandbox"],
});
const p = await b.newPage({
  viewport: { width: 390, height: 844 },
  hasTouch: true,
  isMobile: true,
});
const cdp = await p.context().newCDPSession(p);
await cdp.send("Emulation.setCPUThrottlingRate", { rate: 4 });
await p.goto(
  (process.env.PREVIEW_BASE_URL ?? "http://127.0.0.1:3000") + "/opening",
);
await p.waitForFunction(() => document.querySelector("video")?.readyState >= 2);
await p.evaluate(() => document.fonts.ready);
await p.locator("#about").scrollIntoViewIfNeeded();
await p.waitForTimeout(600);
await cdp.send("Tracing.start", {
  categories: "devtools.timeline,blink.user_timing,v8",
  transferMode: "ReturnAsStream",
});
await p.evaluate(() => {
  window.__r05Trace = { start: performance.now(), tasks: [], frames: [] };
  const data = window.__r05Trace;
  new PerformanceObserver((l) => {
    for (const e of l.getEntries())
      if (e.startTime >= data.start)
        data.tasks.push({ t: e.startTime - data.start, d: e.duration });
  }).observe({ type: "longtask", buffered: true });
  let prev = performance.now();
  const until = prev + 6500;
  const frame = (now) => {
    data.frames.push(now - prev);
    prev = now;
    if (now < until) requestAnimationFrame(frame);
  };
  requestAnimationFrame(frame);
});
for (let i = 0; i < 10; i++) {
  await p.mouse.wheel(0, i < 6 ? 200 : -220);
  await p.waitForTimeout(360);
}
await p.waitForTimeout(3000);
const summary = await p.evaluate(() => ({
  ...window.__r05Trace,
  scope: window.__THARA_MOTION__?.snapshot(),
  videoPaused: document.querySelector("video").paused,
  detail: {
    state: document.querySelector("[data-story-detail-visual]").dataset
      .storyMotion,
    runs: document.querySelector("[data-story-detail-visual]").dataset
      .storyRuns,
  },
}));
const done = new Promise((resolve) =>
  cdp.once("Tracing.tracingComplete", resolve),
);
await cdp.send("Tracing.end");
const { stream } = await done;
let trace = "";
while (true) {
  const part = await cdp.send("IO.read", { handle: stream });
  trace += part.data;
  if (part.eof) break;
}
await cdp.send("IO.close", { handle: stream });
await fs.writeFile(out + "/story-motion.trace.json", trace);
const frames = summary.frames.filter((x) => x > 0).sort((a, b) => a - b);
summary.p95FrameMs = frames[Math.floor(frames.length * 0.95)];
summary.environment =
  "Linux Chromium390x844 touch emulation, CPU4, native wheel scroll, intrusive CDP trace plus temporary RAF probe; not device or field INP";
delete summary.frames;
await fs.writeFile(
  out + "/story-motion-summary.json",
  JSON.stringify(summary, null, 2),
);
await b.close();
console.log(summary);
