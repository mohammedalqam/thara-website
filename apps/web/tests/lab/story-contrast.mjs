import { chromium } from "@playwright/test";
import fs from "node:fs/promises";
import assert from "node:assert/strict";
const out = process.env.EVIDENCE_DIR ?? "/workspace/work/r05/evidence";
const b = await chromium.launch({
  executablePath: process.env.CHROMIUM_PATH ?? "/usr/bin/chromium",
  args: ["--no-sandbox"],
});
const rows = [];
const luminance = (c) => {
  const s = c
    .map((v) => v / 255)
    .map((v) => (v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4));
  return s[0] * 0.2126 + s[1] * 0.7152 + s[2] * 0.0722;
};
for (const width of [1440, 768, 390, 320]) {
  const p = await b.newPage({
    viewport: { width, height: 900 },
    reducedMotion: "reduce",
  });
  await p.goto(
    (process.env.PREVIEW_BASE_URL ?? "http://127.0.0.1:3000") + "/opening",
  );
  await p.evaluate(() => document.fonts.ready);
  const colors = await p.evaluate(() =>
    [
      ...document.querySelectorAll(
        "#about p,#about h2,#about a,#place p,#place h2,#place figcaption,#place figcaption span",
      ),
    ].map((e) => {
      let node = e,
        bg;
      while (node) {
        const value = getComputedStyle(node).backgroundColor;
        if (value !== "rgba(0, 0, 0, 0)" && value !== "transparent") {
          bg = value;
          break;
        }
        node = node.parentElement;
      }
      return {
        text: e.textContent.trim(),
        color: getComputedStyle(e).color,
        background: bg,
        opacity: getComputedStyle(e).opacity,
      };
    }),
  );
  for (const c of colors) {
    const first = c.color
        .match(/[\d.]+/g)
        .slice(0, 3)
        .map(Number),
      second = c.background
        .match(/[\d.]+/g)
        .slice(0, 3)
        .map(Number);
    const a = luminance(first),
      b = luminance(second),
      ratio = (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05);
    assert.ok(ratio >= 4.5);
    assert.equal(c.opacity, "1");
    rows.push({ width, ...c, ratio, minimum: 4.5, pass: true });
  }
  await p.close();
}
await b.close();
await fs.writeFile(
  out + "/story-contrast.json",
  JSON.stringify(
    {
      method:
        "Computed foreground and actual opaque ancestor background; all H02/H03 text outside images on flat stone, no scrim or opacity. All text tested against4.5 even large headings.",
      rows,
    },
    null,
    2,
  ),
);
console.log(
  "contrast regions",
  rows.length,
  "minimum",
  Math.min(...rows.map((r) => r.ratio)),
);
