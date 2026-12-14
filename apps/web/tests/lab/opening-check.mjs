import { chromium } from "@playwright/test";
import fs from "node:fs/promises";
const out = process.env.EVIDENCE_DIR ?? "/workspace/work/r04/evidence";
await fs.mkdir(out, { recursive: true });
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
]) {
  const c = await b.newContext({
    viewport: { width, height },
    deviceScaleFactor: 2,
    reducedMotion: "reduce",
  });
  const p = await c.newPage();
  await p.goto("http://127.0.0.1:3000/opening");
  await p.evaluate(() => document.fonts.ready);
  await p.screenshot({ path: `${out}/R04-${width}.png` });
  all.push(
    await p.evaluate(() => ({
      width: innerWidth,
      height: innerHeight,
      scrollWidth: document.documentElement.scrollWidth,
      rects: Object.fromEntries(
        [
          ".opening",
          ".opening-kicker",
          ".opening-copy h1",
          ".opening-intro",
          ".opening-actions",
          ".opening-playback",
          ".opening-bottom",
        ].map((s) => {
          const r = document.querySelector(s).getBoundingClientRect();
          return [s, { x: r.x, y: r.y, width: r.width, height: r.height }];
        }),
      ),
    })),
  );
  await c.close();
}
await fs.writeFile(`${out}/geometry.json`, JSON.stringify(all, null, 2));
await b.close();
console.log(all);
