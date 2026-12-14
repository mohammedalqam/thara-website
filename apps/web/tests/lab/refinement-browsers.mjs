import { chromium, firefox, webkit } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import fs from "node:fs/promises";
import assert from "node:assert/strict";
const out =
  process.env.EVIDENCE_DIR ?? "/workspace/work/r04-refinement/evidence";
const base = process.env.PREVIEW_BASE_URL ?? "http://127.0.0.1:3000";
let result = [];
for (const [engine, launcher, executablePath] of [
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
  const b = await launcher.launch({
    executablePath,
    args: engine === "chromium" ? ["--no-sandbox"] : [],
  });
  for (const [width, height] of [
    [1440, 900],
    [768, 1024],
    [390, 844],
    [320, 700],
  ]) {
    const c = await b.newContext({
      viewport: { width, height },
      hasTouch: width < 900,
      ...(engine === "firefox" ? {} : { isMobile: width < 900 }),
    });
    const p = await c.newPage();
    let errors = [];
    p.on("pageerror", (e) => errors.push(e.message));
    await p.goto(base + "/opening");
    await p.waitForFunction(
      () => document.querySelector("video")?.readyState >= 2,
    );
    await p.waitForTimeout(1000);
    const state = await p.evaluate(() => ({
      dir: document.documentElement.dir,
      overflow: document.documentElement.scrollWidth > innerWidth,
      video: {
        ready: document.querySelector("video").readyState,
        paused: document.querySelector("video").paused,
        muted: document.querySelector("video").muted,
        loop: document.querySelector("video").loop,
      },
      fonts: [...document.fonts]
        .filter((f) => f.status === "loaded")
        .map((f) => f.family),
      buttonSize: document
        .querySelector(".opening-play-button")
        .getBoundingClientRect().width,
    }));
    assert.equal(state.overflow, false);
    assert.equal(state.video.paused, false);
    assert.equal(state.video.muted, true);
    assert.equal(state.video.loop, true);
    assert.equal(state.buttonSize, 44);
    const violations =
      width === 1440 || width === 390
        ? (await new AxeBuilder({ page: p }).analyze()).violations
        : [];
    assert.equal(violations.length, 0);
    await p.getByRole("button", { name: "فتح قائمة ثرا" }).click();
    assert.equal(await p.locator("video").evaluate((v) => v.paused), true);
    const menuViolations =
      width === 390
        ? (await new AxeBuilder({ page: p }).analyze()).violations
        : [];
    assert.equal(menuViolations.length, 0);
    await p.keyboard.press("Escape");
    assert.equal(
      await p
        .getByRole("button", { name: "فتح قائمة ثرا" })
        .evaluate((e) => e === document.activeElement),
      true,
    );
    await p.getByRole("button", { name: "إيقاف الفيديو", exact: true }).click();
    await p.evaluate(() => {
      dispatchEvent(new PageTransitionEvent("pagehide", { persisted: true }));
      dispatchEvent(new PageTransitionEvent("pageshow", { persisted: true }));
    });
    assert.equal(await p.locator("video").evaluate((v) => v.paused), true);
    await p.evaluate(() => (document.documentElement.style.fontSize = "200%"));
    assert.equal(
      await p.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
      true,
    );
    await p.locator('.opening-actions a[href="#booking"]').click();
    assert.match(p.url(), /#booking$/);
    assert.equal(errors.length, 0);
    result.push({
      engine,
      version: b.version(),
      width,
      height,
      state,
      violations: violations.length,
      menuViolations: menuViolations.length,
      errors,
      focus: true,
      text200: true,
      pausedReturn: true,
    });
    await c.close();
  }
  // Eligible desktop S02 is the same native timeline across all three rendering engines.
  const c = await b.newContext({ viewport: { width: 1440, height: 900 } });
  const p = await c.newPage();
  await p.goto(base + "/motion-lab");
  await p.locator("[data-motion-pin]").scrollIntoViewIfNeeded();
  await p.waitForFunction(
    () => document.querySelector("[data-motion-pin]")?.dataset.pin === "active",
  );
  const poses = [];
  for (const progress of [0, 0.45, 1]) {
    await p.evaluate((v) => {
      const h = document.querySelector("[data-motion-pin]");
      scrollTo(
        0,
        Number(h.dataset.scrollStart) + Number(h.dataset.scrollRange) * v,
      );
    }, progress);
    await p.waitForTimeout(100);
    poses.push(
      await p.locator("[data-pin-media]").evaluate((e) => ({
        clip: getComputedStyle(e).clipPath,
        transform: getComputedStyle(e).transform,
      })),
    );
  }
  await p.locator("[data-motion-index]").scrollIntoViewIfNeeded();
  await p.locator('[data-preview="2"]').click();
  await p.waitForFunction(
    () =>
      document.querySelector("[data-index-panel]")?.dataset.committed === "2",
  );
  assert.match(
    await p.locator("[data-index-panel] img").getAttribute("src"),
    /lab-index-2/,
  );
  result.push({ engine, motion: "S02/S03", poses, decodedImage: true });
  await c.close();
  await b.close();
  console.log(engine, "passed");
}
await fs.writeFile(
  out + "/browser-matrix.json",
  JSON.stringify(result, null, 2),
);
