import { chromium } from "@playwright/test";
import fs from "node:fs/promises";
import path from "node:path";
const out = process.env.EVIDENCE_DIR ?? "/workspace/work/r04/evidence";
const base = process.env.PREVIEW_BASE_URL ?? "http://127.0.0.1:3000";
await fs.mkdir(out, { recursive: true });
const browser = await chromium.launch({
  executablePath: process.env.CHROMIUM_PATH ?? "/usr/bin/chromium",
  args: ["--no-sandbox"],
});
const runs = [];
for (const profile of ["mobile", "desktop"]) {
  const context = await browser.newContext({
    viewport:
      profile === "mobile"
        ? { width: 390, height: 844 }
        : { width: 1440, height: 900 },
  });
  const page = await context.newPage();
  const cdp = await context.newCDPSession(page);
  await cdp.send("Network.enable");
  await cdp.send("Network.setCacheDisabled", { cacheDisabled: false });
  await cdp.send("Network.emulateNetworkConditions", {
    offline: false,
    latency: profile === "mobile" ? 150 : 40,
    downloadThroughput: ((profile === "mobile" ? 1.6 : 10) * 1000 * 1000) / 8,
    uploadThroughput: (750 * 1000) / 8,
  });
  await cdp.send("Emulation.setCPUThrottlingRate", {
    rate: profile === "mobile" ? 4 : 1,
  });
  await page.addInitScript(() => {
    window.__r02 = { lcp: 0, cls: 0, longTasks: [] };
    new PerformanceObserver((list) => {
      for (const e of list.getEntries()) window.__r02.lcp = e.startTime;
    }).observe({ type: "largest-contentful-paint", buffered: true });
    new PerformanceObserver((list) => {
      for (const e of list.getEntries())
        if (!e.hadRecentInput) window.__r02.cls += e.value;
    }).observe({ type: "layout-shift", buffered: true });
    new PerformanceObserver((list) => {
      for (const e of list.getEntries())
        window.__r02.longTasks.push({
          start: e.startTime,
          duration: e.duration,
        });
    }).observe({ type: "longtask", buffered: true });
  });
  for (let iteration = 1; iteration <= 3; iteration++)
    for (const cache of ["cold", "warm"]) {
      if (cache === "cold") await cdp.send("Network.clearBrowserCache");
      await page.goto(base + "/opening", { waitUntil: "networkidle" });
      await page.evaluate(() => document.fonts.ready);
      await page.waitForTimeout(1200);
      const measurement = await page.evaluate(() => {
        const navigation = performance.getEntriesByType("navigation")[0];
        const resources = performance.getEntriesByType("resource");
        const entries = [navigation, ...resources].map((e) => ({
          name: e.name,
          encoded: e.encodedBodySize,
          decoded: e.decodedBodySize,
          transfer: e.transferSize,
          duration: e.duration,
          kind:
            e.entryType === "navigation"
              ? "html"
              : e.name.endsWith(".woff2")
                ? "font"
                : /\.js(?:\?|$)/.test(e.name)
                  ? "js"
                  : /\.css(?:\?|$)/.test(e.name)
                    ? "css"
                    : "other",
        }));
        return {
          ...window.__r02,
          domContentLoaded: navigation.domContentLoadedEventEnd,
          entries,
        };
      });
      runs.push({ profile, iteration, cache, ...measurement });
      console.log(
        profile,
        iteration,
        cache,
        Math.round(measurement.lcp),
        measurement.cls.toFixed(5),
      );
    }
  await context.close();
}
await browser.close();
await fs.writeFile(
  path.join(out, "opening-cold-warm.json"),
  JSON.stringify(
    {
      environment:
        "Chromium on Linux; localhost production build; CDP network/CPU simulation, not field data",
      profiles: {
        mobile: {
          viewport: "390x844",
          latency: 150,
          downloadMbps: 1.6,
          cpuSlowdown: 4,
        },
        desktop: {
          viewport: "1440x900",
          latency: 40,
          downloadMbps: 10,
          cpuSlowdown: 1,
        },
      },
      runs,
    },
    null,
    2,
  ),
);
