import { chromium, firefox, webkit, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import fs from "node:fs/promises";
import assert from "node:assert/strict";
const out = process.env.EVIDENCE_DIR ?? "/workspace/work/r05/evidence";
const base = process.env.PREVIEW_BASE_URL ?? "http://127.0.0.1:3000";
await fs.mkdir(out, { recursive: true });
const results = [];
for (const [engine, launcher, path] of [
  ["chromium", chromium, process.env.CHROMIUM_PATH ?? "/usr/bin/chromium"],
  [
    "firefox",
    firefox,
    process.env.FIREFOX_PATH ??
      "/workspace/work/r02/pw-browsers/firefox-1586/firefox/firefox",
  ],
  [
    "webkit",
    webkit,
    process.env.WEBKIT_PATH ?? "/workspace/work/r04-refinement/webkit-run.sh",
  ],
]) {
  const browser = await launcher.launch({
    executablePath: path,
    args: engine === "chromium" ? ["--no-sandbox"] : [],
  });
  for (const [width, height] of [
    [1440, 900],
    [768, 1024],
    [390, 844],
    [320, 700],
  ]) {
    const c = await browser.newContext({
      viewport: { width, height },
      hasTouch: width < 900,
      ...(engine === "firefox" ? {} : { isMobile: width < 900 }),
    });
    const p = await c.newPage();
    const errors = [];
    p.on("pageerror", (e) => errors.push(e.message));
    await p.goto(base + "/opening");
    await p.evaluate(() => document.fonts.ready);
    await p.waitForFunction(
      () => document.querySelector("video")?.readyState >= 2,
    );
    assert.equal(await p.locator("video").evaluate((v) => v.paused), false);
    await p.locator("[data-story-rule]").scrollIntoViewIfNeeded();
    await p.waitForTimeout(500);
    await p.locator("[data-story-detail]").scrollIntoViewIfNeeded();
    await p.waitForFunction(() =>
      [...document.querySelectorAll('[data-home-story="H03"] img')].every(
        (i) => i.complete && i.naturalWidth > 0,
      ),
    );
    await p.waitForTimeout(550);
    const standard = await p.evaluate(() => ({
      dir: document.documentElement.dir,
      overflow: document.documentElement.scrollWidth > innerWidth,
      fonts: [...document.fonts]
        .filter((f) => f.status === "loaded")
        .map((f) => f.family),
      heading: document.querySelector("#manifesto-title").textContent,
      images: [...document.querySelectorAll('[data-home-story="H03"] img')].map(
        (i) => ({ src: i.currentSrc, alt: i.alt, width: i.naturalWidth }),
      ),
      motion: [
        ...document.querySelectorAll(
          "[data-story-rule],[data-story-detail-visual]",
        ),
      ].map((e) => ({
        state: e.dataset.storyMotion,
        runs: e.dataset.storyRuns,
        transform: getComputedStyle(e).transform,
      })),
    }));
    assert.equal(standard.overflow, false);
    assert.match(standard.heading, /المكان ليس/);
    const violations =
      width === 390 || width === 1440
        ? (await new AxeBuilder({ page: p }).analyze()).violations
        : [];
    assert.equal(violations.length, 0);
    if (width === 390 || width === 1440)
      await p.screenshot({
        path: `${out}/R05-${engine}-${width}-viewport.png`,
      });
    await p.evaluate(() => (document.documentElement.style.fontSize = "200%"));
    assert.equal(
      await p.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
      true,
    );
    await p.evaluate(() =>
      document.documentElement.style.removeProperty("font-size"),
    );
    await p.locator("#about a").click();
    await p.waitForURL("**/opening#place");
    await p.locator('a[href="/design-system"]').click();
    await p.waitForURL("**/design-system");
    await p.locator("#main").waitFor();
    await p.goBack({ waitUntil: "commit" });
    await p.locator("#place-title").waitFor();
    assert.match(p.url(), /opening#place$/);
    assert.equal(errors.length, 0);
    results.push({
      engine,
      version: browser.version(),
      width,
      height,
      standard,
      axeViolations: violations.length,
      text200: true,
      anchorAndHistory: true,
      errors,
    });
    await c.close();
  }
  const c = await browser.newContext({
    javaScriptEnabled: false,
    viewport: { width: 390, height: 844 },
  });
  const p = await c.newPage();
  await p.goto(base + "/opening");
  // Follow the reading order: a direct jump past a lazy image need not load it.
  await p
    .locator('[data-asset-slot="H03-place-wide"]')
    .scrollIntoViewIfNeeded();
  await expect
    .poll(
      () =>
        p
          .locator('[data-home-story="H03"] picture img')
          .evaluate((i) => i.naturalWidth),
      { timeout: 10000 },
    )
    .toBeGreaterThan(0);
  await p.locator("[data-story-detail]").scrollIntoViewIfNeeded();
  assert.equal(
    await p
      .locator(".opening-header")
      .evaluate((e) => getComputedStyle(e).position),
    "absolute",
  );
  results.push({ engine, noJS: true, realPhotos: true });
  await c.close();
  await browser.close();
  console.log(engine, "passed");
}
await fs.writeFile(
  out + "/story-browser-matrix.json",
  JSON.stringify(results, null, 2),
);
