import { chromium } from "@playwright/test";
import fs from "node:fs/promises";
const out =
  process.env.EVIDENCE_DIR ?? "/workspace/work/r04-refinement/evidence";
const b = await chromium.launch({
  executablePath: "/usr/bin/chromium",
  args: ["--no-sandbox"],
});
let all = [];
for (const [width, height] of [
  [1440, 900],
  [768, 1024],
  [390, 844],
  [320, 700],
  [900, 900],
  [1024, 768],
]) {
  const c = await b.newContext({
    viewport: { width, height },
    reducedMotion: "reduce",
  });
  const p = await c.newPage();
  await p.goto("http://127.0.0.1:3000/opening");
  await p.evaluate(() => document.fonts.ready);
  const regions = await p.evaluate(() => {
    const result = [];
    for (const selector of [
      ".opening-copy h1",
      ".opening-intro",
      ".opening-actions .text-link",
      ".opening-actions .button",
      ".opening-nav a",
      ".opening-booking-link",
    ]) {
      for (const el of document.querySelectorAll(selector)) {
        if (!el.getClientRects().length) continue;
        const style = getComputedStyle(el),
          canvas = document.createElement("canvas");
        canvas.width = canvas.height = 1;
        const ctx = canvas.getContext("2d");
        ctx.fillStyle = style.color;
        ctx.fillRect(0, 0, 1, 1);
        const color = [...ctx.getImageData(0, 0, 1, 1).data].slice(0, 3);
        const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
        let n;
        while ((n = walker.nextNode())) {
          if (!n.textContent.trim()) continue;
          const r = document.createRange();
          r.selectNodeContents(n);
          for (const box of r.getClientRects())
            result.push({
              selector,
              text: n.textContent,
              foreground: color,
              minimum: parseFloat(style.fontSize) >= 24 ? 3 : 4.5,
              rect: { x: box.x, y: box.y, w: box.width, h: box.height },
            });
        }
      }
    }
    return result;
  });
  await p.addStyleTag({
    content:
      ".opening{background:white!important}.opening-poster,.opening-film{visibility:hidden!important}.opening-copy,.opening-header,.opening-copy *,.opening-header *, .opening-playback *{color:transparent!important}",
  });
  await p.screenshot({ path: `${out}/contrast-white-${width}.png` });
  const selectors = [...new Set(regions.map((r) => r.selector))];
  for (let i = 0; i < selectors.length; i++) {
    const selector = selectors[i];
    const color = await p.addStyleTag({
      content: `${selector},${selector} *{color:rgb(255,0,255)!important}`,
    });
    await p.screenshot({ path: `${out}/contrast-mask-${width}-${i}.png` });
    await color.evaluate((e) => e.remove());
  }
  all.push({ width, height, selectors, regions });
  await c.close();
}
await b.close();
await fs.writeFile(
  out + "/contrast-regions.json",
  JSON.stringify(all, null, 2),
);
