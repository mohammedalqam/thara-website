import { chromium, firefox, webkit, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import fs from "node:fs/promises";
import assert from "node:assert/strict";
const out = process.env.EVIDENCE_DIR ?? "/workspace/work/r06/evidence",
  base = process.env.PREVIEW_BASE_URL ?? "http://127.0.0.1:3002";
await fs.mkdir(out, { recursive: true });
const results = [];
for (const [name, launcher, path] of [
  ["chromium", chromium, "/usr/bin/chromium"],
  [
    "firefox",
    firefox,
    "/workspace/work/r02/pw-browsers/firefox-1586/firefox/firefox",
  ],
  ["webkit", webkit, "/workspace/work/r04-refinement/webkit-run.sh"],
]) {
  const b = await launcher.launch({
    executablePath: path,
    args: name === "chromium" ? ["--no-sandbox"] : [],
  });
  try {
    for (const [width, height] of [
      [1440, 900],
      [768, 1024],
      [390, 844],
      [320, 700],
    ]) {
      const c = await b.newContext({
        viewport: { width, height },
        hasTouch: width < 900,
        ...(name === "firefox" ? {} : { isMobile: width < 900 }),
      });
      const p = await c.newPage();
      const errors = [];
      p.on("pageerror", (e) => errors.push(e.message));
      await p.goto(base + "/opening");
      await p.waitForFunction(() =>
        window.__THARA_MOTION__?.snapshot().ids.includes("H04-S02"),
      );
      await p.evaluate(() => document.fonts.ready);
      await p.evaluate(() =>
        scrollTo(
          0,
          document
            .querySelector("[data-featured-stage]")
            .getBoundingClientRect().top +
            scrollY -
            innerHeight * 0.8,
        ),
      );
      await p.waitForFunction(
        () =>
          document.querySelector("[data-featured-stage]").dataset.mediaReady ===
          "true",
        null,
        { timeout: 10000 },
      );
      const states = [];
      if (width === 1440) {
        await p.waitForFunction(
          () =>
            document.querySelector("[data-featured-stage]").dataset.pin ===
            "active",
        );
        for (const progress of [0, 0.45, 1, 0.45, 0]) {
          const data = await p
            .locator("[data-featured-stage]")
            .evaluate((e) => ({
              start: Number(e.dataset.scrollStart),
              range: Number(e.dataset.scrollRange),
            }));
          await p.evaluate(
            ({ start, range, progress }) =>
              scrollTo(0, start + range * progress),
            { ...data, progress },
          );
          await p.waitForFunction(
            (pr) =>
              Math.abs(
                Number(
                  document.querySelector("[data-featured-stage]").dataset
                    .progress,
                ) - pr,
              ) < 0.005,
            progress,
          );
          const state = await p
            .locator("[data-featured-stage]")
            .evaluate((e) => ({
              p: Number(e.dataset.progress),
              clip: getComputedStyle(e.querySelector("[data-featured-media]"))
                .clipPath,
              scale: new DOMMatrix(
                getComputedStyle(e.querySelector("img")).transform,
              ).a,
              top: e
                .querySelector("[data-featured-sticky]")
                .getBoundingClientRect().top,
              header: document
                .querySelector(".opening-header")
                .getBoundingClientRect().height,
              range: Number(e.dataset.scrollRange),
            }));
          assert(Math.abs(state.top - state.header - 16) < 1);
          assert.equal(state.range, 675);
          assert(
            Math.abs(
              state.scale -
                (progress === 0 ? 1.06 : progress === 1 ? 1 : 1.035),
            ) < 0.001,
          );
          states.push(state);
        }
      } else {
        assert.equal(
          await p
            .locator("[data-featured-stage]")
            .getAttribute("data-pin-eligible"),
          "false",
        );
      }
      await p.locator("#featured-facts").scrollIntoViewIfNeeded();
      for (const image of await p.locator("#featured-facts img").all()) {
        await image.scrollIntoViewIfNeeded();
        await p.waitForFunction(
          (i) => i.complete && i.naturalWidth > 0,
          await image.elementHandle(),
          { timeout: 10000 },
        );
        await image.evaluate((i) => i.decode());
      }
      const state = await p.evaluate(() => ({
        dir: document.documentElement.dir,
        overflow: document.documentElement.scrollWidth > innerWidth,
        fonts: [...document.fonts]
          .filter((f) => f.status === "loaded")
          .map((f) => f.family),
        facts: document.querySelector("#featured-facts").dataset.contentStatus,
        scope: window.__THARA_MOTION__?.snapshot(),
      }));
      assert.equal(state.overflow, false);
      assert.equal(state.dir, "rtl");
      assert.equal(state.facts, "preview-fixture");
      const axe =
        width === 1440 || width === 390
          ? (
              await new AxeBuilder({ page: p })
                .include("#featured")
                .include("#featured-facts")
                .analyze()
            ).violations
          : [];
      assert.deepEqual(axe, []);
      assert.deepEqual(errors, []);
      results.push({
        engine: name,
        version: b.version(),
        width,
        height,
        states,
        ...state,
        axe: width === 1440 || width === 390 ? "Pass" : "Not run",
        errors,
      });
      await c.close();
    }
    const c = await b.newContext({
      javaScriptEnabled: false,
      viewport: { width: 390, height: 844 },
    });
    const p = await c.newPage();
    await p.goto(base + "/opening#featured");
    await p.locator("[data-featured-media] img").scrollIntoViewIfNeeded();
    await expect
      .poll(
        () =>
          p
            .locator("[data-featured-media] img")
            .evaluate((i) => i.naturalWidth),
        { timeout: 10000 },
      )
      .toBeGreaterThan(0);
    assert.equal(
      await p
        .locator("[data-featured-media]")
        .evaluate((e) => getComputedStyle(e).clipPath),
      "none",
    );
    results.push({
      engine: name,
      width: 390,
      noJS: true,
      completeImage: true,
      clip: "none",
    });
    await c.close();
  } finally {
    await b.close();
    await fs.writeFile(
      out + "/featured-browser-matrix.json",
      JSON.stringify(results, null, 2),
    );
  }
  console.log(name, "passed");
}
const b = await chromium.launch({
  executablePath: "/usr/bin/chromium",
  args: ["--no-sandbox"],
});
const geometry = [];
for (const width of [320, 390, 599, 600, 768, 899, 900, 1199, 1200, 1440, 1920])
  for (const font of [16, 32]) {
    const p = await b.newPage({ viewport: { width, height: 900 } });
    await p.goto(base + "/opening");
    await p.waitForFunction(() =>
      window.__THARA_MOTION__?.snapshot().ids.includes("H04-S02"),
    );
    await p.evaluate(
      (font) => (document.documentElement.style.fontSize = font + "px"),
      font,
    );
    await p.evaluate(() => document.fonts.ready);
    await p.locator("#featured-facts").scrollIntoViewIfNeeded();
    const result = await p.evaluate(() => {
      const bad = [];
      for (const e of document.querySelectorAll(
        "#featured h2,#featured p,#featured a,#featured-facts h2,#featured-facts p,#featured-facts dt,#featured-facts dd,#featured-facts bdi",
      )) {
        const r = e.getBoundingClientRect();
        if (e.tagName === "BDI" && !e.textContent.trim().includes(" ")) {
          const word = document.createRange();
          word.selectNodeContents(e);
          if (word.getClientRects().length > 1)
            bad.push({
              tag: "BDI",
              text: e.textContent,
              problem: "word split across lines",
            });
        }
        if (
          r.left < -0.5 ||
          r.right > innerWidth + 0.5 ||
          e.scrollWidth > e.clientWidth + 2
        )
          bad.push({
            tag: e.tagName,
            text: e.textContent,
            left: r.left,
            right: r.right,
            scroll: e.scrollWidth,
            client: e.clientWidth,
          });
      }
      return {
        overflow: document.documentElement.scrollWidth - innerWidth,
        bad,
        eligible: document.querySelector("[data-featured-stage]").dataset
          .pinEligible,
      };
    });
    geometry.push({ width, font, ...result });
    await p.close();
  }
await b.close();
await fs.writeFile(
  out + "/featured-geometry.json",
  JSON.stringify(geometry, null, 2),
);
assert(geometry.every((x) => x.overflow === 0 && x.bad.length === 0));
console.log("geometry", geometry.length, "passed");
