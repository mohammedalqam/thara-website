import { chromium, firefox } from "@playwright/test";
import fs from "node:fs/promises";
const out = process.env.EVIDENCE_DIR ?? "/workspace/work/r04/evidence";
await fs.mkdir(out, { recursive: true });
const base = process.env.PREVIEW_BASE_URL ?? "http://127.0.0.1:3000";
const b = await chromium.launch({
  executablePath: "/usr/bin/chromium",
  args: ["--no-sandbox"],
  ignoreDefaultArgs: ["--disable-back-forward-cache"],
});
const c = await b.newContext({ viewport: { width: 1440, height: 900 } });
const p = await c.newPage();
const cdp = await c.newCDPSession(p);
await cdp.send("Performance.enable");
await p.addInitScript(() => {
  window.__h01 = { raf: 0, pageshow: [], errors: [] };
  const raf = window.requestAnimationFrame;
  window.requestAnimationFrame = (fn) =>
    raf.call(window, (t) => {
      window.__h01.raf++;
      fn(t);
    });
  window.addEventListener("pageshow", (e) =>
    window.__h01.pageshow.push({ persisted: e.persisted }),
  );
  window.addEventListener("error", (e) => window.__h01.errors.push(e.message));
});
await p.goto(base + "/opening");
await p.waitForFunction(() => document.querySelector("video")?.readyState >= 2);
await p.waitForTimeout(1100);
const initial = await p.evaluate(() => ({
  duration: document.querySelector("video").duration,
  muted: document.querySelector("video").muted,
  loop: document.querySelector("video").loop,
  ready: document.querySelector("video").readyState,
  reveal: document.querySelector("#opening").dataset.revealDuration,
}));
await p.getByRole("button", { name: "إيقاف الفيديو", exact: true }).click();
await p.goto(base + "/design-system");
await p.goBack({ waitUntil: "commit" });
await p.waitForTimeout(400);
const bfcache = await p.evaluate(() => ({
  events: window.__h01.pageshow,
  paused: document.querySelector("video").paused,
}));
await p.locator('.opening-actions a[href="#booking"]').click();
await p.waitForTimeout(1000);
const a = await p.evaluate(() => window.__h01.raf);
await p.waitForTimeout(600);
const idle = await p.evaluate(
  (a) => ({
    nativeRafDelta: window.__h01.raf - a,
    scope: window.__THARA_MOTION__?.snapshot(),
    paused: document.querySelector("video").paused,
  }),
  a,
);
let cleanup = [];
for (let i = 0; i < 20; i++) {
  if (i === 0) await p.goto(base + "/opening");
  else {
    await p.locator('a[href="/opening"]').click();
    await p.waitForURL("**/opening");
  }
  await p.waitForFunction(() =>
    window.__THARA_MOTION__?.snapshot().ids.includes("H01-S01"),
  );
  await p.locator('a[href="/design-system"]').click();
  await p.waitForURL("**/design-system");
  await p.waitForTimeout(50);
  await cdp.send("HeapProfiler.collectGarbage");
  const d = await cdp.send("Memory.getDOMCounters");
  cleanup.push({
    cycle: i + 1,
    ...d,
    scope: await p.evaluate(() => window.__THARA_MOTION__?.snapshot()),
  });
}
await fs.writeFile(
  out + "/opening-lifecycle.json",
  JSON.stringify({ initial, bfcache, idle, cleanup }, null, 2),
);
await c.close();
let coverage = [];
for (const [width, height] of [
  [1440, 900],
  [768, 1024],
  [390, 844],
  [320, 700],
  [900, 900],
  [1024, 768],
]) {
  const context = await b.newContext({
    viewport: { width, height },
    reducedMotion: "reduce",
  });
  const page = await context.newPage();
  await page.goto(base + "/opening");
  await page.evaluate(() => document.fonts.ready);
  coverage.push(
    await page.evaluate(() => {
      const fg = [241, 233, 217],
        shadow = [29, 33, 29];
      const lin = (s) => {
        s /= 255;
        return s <= 0.04045 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
      };
      const lum = (a) =>
        a.reduce((n, s, i) => n + lin(s) * [0.2126, 0.7152, 0.0722][i], 0);
      const contrast = (alpha) =>
        (lum(fg) + 0.05) /
        (lum(shadow.map((s) => s * alpha + 255 * (1 - alpha))) + 0.05);
      function shade(x, y) {
        if (innerWidth >= 900) {
          const t = (innerWidth - x) / innerWidth;
          return t <= 0.49
            ? 0.92 - (0.02 * t) / 0.49
            : t <= 0.7
              ? 0.9 - (0.6 * (t - 0.49)) / 0.21
              : 0.3 * (1 - (t - 0.7) / 0.3);
        }
        const t =
          1 -
          y / document.querySelector(".opening").getBoundingClientRect().height;
        const full = innerWidth < 600 ? 0.62 : 0.46;
        const end = innerWidth < 600 ? 0.84 : 0.72;
        return t <= full
          ? 0.97 - (0.07 * t) / full
          : t <= end
            ? 0.9 * (1 - (t - full) / (end - full))
            : 0;
      }
      const results = [];
      for (const selector of [
        ".opening-copy h1",
        ".opening-kicker",
        ".opening-intro",
        ".opening-actions .text-link",
        ".opening-edition",
      ]) {
        const el = document.querySelector(selector);
        if (!el || getComputedStyle(el).display === "none") continue;
        const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
        let node;
        while ((node = walker.nextNode())) {
          if (!node.textContent.trim()) continue;
          const range = document.createRange();
          range.selectNodeContents(node);
          for (const r of range.getClientRects()) {
            let alpha = Math.min(shade(r.left, r.top), shade(r.right, r.top));
            if (selector === ".opening-kicker" && innerWidth < 600)
              alpha = 1 - (1 - alpha) * 0.1;
            results.push({
              selector,
              text: node.textContent,
              rect: { x: r.x, y: r.y, w: r.width, h: r.height },
              minimumWhiteSourceContrast: contrast(alpha),
            });
          }
        }
      }
      return {
        width: innerWidth,
        height: innerHeight,
        results,
        solidControlsMinimum: contrast(0.92),
        method:
          "Conservative glyph-range bounding rectangles; maximum white source at every pixel, sRGB alpha composite. Finite bounds apply to all 360 encoded frames, including unavailable/future frames only when same layout/crops/overlay retained.",
      };
    }),
  );
  await context.close();
}
await fs.writeFile(
  out + "/opening-contrast.json",
  JSON.stringify(coverage, null, 2),
);
await b.close();
try {
  const ff = await firefox.launch({
    executablePath:
      "/workspace/work/r02/pw-browsers/firefox-1586/firefox/firefox",
  });
  let states = [];
  for (const [width, height] of [
    [1440, 900],
    [768, 1024],
    [390, 844],
    [320, 700],
  ]) {
    const context = await ff.newContext({ viewport: { width, height } });
    const page = await context.newPage();
    await page.goto(base + "/opening");
    await page.waitForTimeout(1300);
    states.push(
      await page.evaluate(() => ({
        width: innerWidth,
        overflow: document.documentElement.scrollWidth > innerWidth,
        canH264: document
          .querySelector("video")
          .canPlayType('video/mp4; codecs="avc1.4D401F"'),
        ready: document.querySelector("video").readyState,
        paused: document.querySelector("video").paused,
        error: document.querySelector("video").error?.code ?? null,
        scope: window.__THARA_MOTION__?.snapshot(),
      })),
    );
    await page.getByRole("button", { name: "فتح قائمة ثرا" }).click();
    await page.keyboard.press("Escape");
    states.at(-1).restoredFocus = await page
      .getByRole("button", { name: "فتح قائمة ثرا" })
      .evaluate((e) => e === document.activeElement);
    await context.close();
  }
  await fs.writeFile(
    out + "/opening-firefox.json",
    JSON.stringify({ version: ff.version(), states }, null, 2),
  );
  await ff.close();
} catch (e) {
  await fs.writeFile(
    out + "/opening-firefox.json",
    JSON.stringify({ blocked: String(e) }),
  );
}
console.log("Opening lifecycle, coverage and Firefox evidence written.");
