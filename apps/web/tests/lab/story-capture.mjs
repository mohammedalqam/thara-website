import { chromium } from "@playwright/test";
import fs from "node:fs/promises";
import { execFileSync } from "node:child_process";
const out = process.env.EVIDENCE_DIR ?? "/workspace/work/r05/evidence";
const base = process.env.PREVIEW_BASE_URL ?? "http://127.0.0.1:3000";
await fs.mkdir(out, { recursive: true });
const browser = await chromium.launch({
  executablePath: process.env.CHROMIUM_PATH ?? "/usr/bin/chromium",
  args: ["--no-sandbox"],
});
const manifest = [];
async function loadAll(p) {
  for (const s of [
    '[data-asset-slot="H03-place-wide"]',
    "[data-story-detail]",
  ]) {
    await p.locator(s).scrollIntoViewIfNeeded();
    await p.waitForTimeout(600);
  }
  await p.waitForFunction(() =>
    [...document.querySelectorAll('[data-home-story="H03"] img')].every(
      (i) => i.complete && i.naturalWidth > 0,
    ),
  );
}
async function section(p, id, path) {
  const box = await p.locator(id).boundingBox();
  const y = box.y + (await p.evaluate(() => scrollY));
  await p.screenshot({
    path,
    fullPage: true,
    clip: {
      x: 0,
      y: Math.max(0, y),
      width: await p.evaluate(() => innerWidth),
      height: box.height,
    },
  });
}
for (const [width, height] of [
  [1440, 900],
  [768, 1024],
  [390, 844],
  [320, 700],
]) {
  const c = await browser.newContext({
    viewport: { width, height },
    deviceScaleFactor: 2,
    hasTouch: width < 900,
    isMobile: width < 900,
  });
  const p = await c.newPage();
  await p.goto(base + "/opening");
  await p.evaluate(() => document.fonts.ready);
  await p.waitForFunction(
    () => document.querySelector("video")?.readyState >= 2,
  );
  await loadAll(p);
  await p.evaluate(() => scrollTo(0, 0));
  await p.waitForTimeout(1000);
  await p.screenshot({ path: `${out}/R05-${width}-full.png`, fullPage: true });
  const journeyEnd = await p
    .locator("#place")
    .evaluate((e) => e.getBoundingClientRect().bottom + scrollY);
  await p.screenshot({
    path: `${out}/R05-${width}-journey.png`,
    fullPage: true,
    clip: { x: 0, y: 0, width, height: journeyEnd },
  });
  await section(p, "#about", `${out}/R05-${width}-H02.png`);
  await section(p, "#place", `${out}/R05-${width}-H03.png`);
  manifest.push(
    await p.evaluate(() => ({
      width: innerWidth,
      entries: [
        performance.getEntriesByType("navigation")[0],
        ...performance.getEntriesByType("resource"),
      ].map((e) => ({
        name: e.name,
        encoded: e.encodedBodySize,
        transfer: e.transferSize,
        start: e.startTime,
        kind:
          e.entryType === "navigation"
            ? "html"
            : e.name.endsWith(".woff2")
              ? "font"
              : e.name.endsWith(".js")
                ? "js"
                : e.name.endsWith(".css")
                  ? "css"
                  : e.name.includes("/place-")
                    ? "place-image"
                    : e.name.endsWith(".webp")
                      ? "poster"
                      : "other",
      })),
    })),
  );
  await p.evaluate(() => (document.documentElement.style.fontSize = "200%"));
  await p.screenshot({
    path: `${out}/R05-${width}-text200.png`,
    fullPage: true,
  });
  await c.close();
  console.log("PNG", width);
}
await fs.writeFile(
  out + "/story-resource-budgets.json",
  JSON.stringify(manifest, null, 2),
);
for (const [width, height] of [
  [1440, 900],
  [390, 844],
])
  for (const mode of ["normal", "reduced"]) {
    const c = await browser.newContext({
      viewport: { width, height },
      hasTouch: width < 900,
      isMobile: width < 900,
      reducedMotion: mode === "reduced" ? "reduce" : "no-preference",
      recordVideo: { dir: out, size: { width, height } },
    });
    const p = await c.newPage();
    await p.goto(base + "/opening");
    await p.evaluate(() => document.fonts.ready);
    await p.waitForTimeout(2000);
    // Native wheel input, no application scroll replacement or animation timeline driver.
    const scrollTo = async (selector) => {
      const target = await p
        .locator(selector)
        .evaluate((e) => e.getBoundingClientRect().top + scrollY - 110);
      for (let i = 0; i < 12; i++) {
        const y = await p.evaluate(() => scrollY);
        const delta = Math.max(-280, Math.min(280, target - y));
        if (Math.abs(delta) < 10) break;
        await p.mouse.wheel(0, delta);
        await p.waitForTimeout(180);
      }
    };
    for (const selector of [
      "#about",
      '[data-asset-slot="H03-place-wide"]',
      "[data-story-detail]",
    ]) {
      await scrollTo(selector);
      await p.waitForTimeout(selector === "#about" ? 1800 : 1400);
    }
    for (let i = 0; i < 12; i++) {
      if ((await p.evaluate(() => scrollY)) < 5) break;
      await p.mouse.wheel(0, -300);
      await p.waitForTimeout(160);
    }
    await p.waitForTimeout(1000);
    await p.getByRole("button", { name: "فتح قائمة ثرا" }).click();
    await p.waitForTimeout(800);
    await p.keyboard.press("Escape");
    await p.waitForTimeout(600);
    const recording = p.video();
    await c.close();
    const name = `R05-${width}-${mode}.webm`;
    await recording.saveAs(out + "/" + name);
    execFileSync("ffmpeg", [
      "-loglevel",
      "error",
      "-y",
      "-i",
      out + "/" + name,
      "-c:v",
      "libx264",
      "-preset",
      "fast",
      "-crf",
      "21",
      "-pix_fmt",
      "yuv420p",
      "-movflags",
      "+faststart",
      "-an",
      out + "/" + name.replace(".webm", ".mp4"),
    ]);
    console.log("MP4", width, mode);
  }
for (const [mode, options] of [
  ["noJS", { javaScriptEnabled: false }],
  ["forced", { forcedColors: "active", reducedMotion: "reduce" }],
  ["fallback", { reducedMotion: "reduce" }],
]) {
  const c = await browser.newContext({
    viewport: { width: 390, height: 844 },
    deviceScaleFactor: 2,
    ...options,
  });
  const p = await c.newPage();
  if (mode === "fallback") await p.route("**/*.woff2", (r) => r.abort());
  await p.goto(base + "/opening");
  await loadAll(p);
  await section(p, "#about", `${out}/R05-390-${mode}-H02.png`);
  await section(p, "#place", `${out}/R05-390-${mode}-H03.png`);
  await c.close();
}
await browser.close();
