import test from "node:test";
import assert from "node:assert/strict";
import { readFile, readdir, stat } from "node:fs/promises";
import { villas } from "../src/content/villas.ts";

const tokens = await readFile(
  new URL("../src/styles/tokens.css", import.meta.url),
  "utf8",
);
const colors = Object.fromEntries(
  [...tokens.matchAll(/--(color-[\w-]+):\s*(#[\da-f]{6})/gi)].map((match) => [
    match[1],
    match[2],
  ]),
);
function luminance(hex) {
  const channels = hex
    .slice(1)
    .match(/../g)
    .map((channel) => parseInt(channel, 16) / 255)
    .map((s) => (s <= 0.04045 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4));
  return channels[0] * 0.2126 + channels[1] * 0.7152 + channels[2] * 0.0722;
}
function contrast(a, b) {
  const x = luminance(colors[`color-${a}`]);
  const y = luminance(colors[`color-${b}`]);
  return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05);
}

test("approved content cannot silently become four bookable villas or publish historical facts", () => {
  assert.equal(villas.length, 4);
  assert.deepEqual(
    villas.filter((v) => v.intent === "booking").map((v) => v.key),
    ["featured"],
  );
  for (const villa of villas) {
    assert.equal(villa.engineId, null);
    assert.equal(villa.approvedSlug, null);
    assert.equal(villa.facts, null);
    assert.equal(villa.publication, "preview-only");
    assert.equal(villa.media.length, 0);
  }
});
test("every functional solid text and boundary pairing meets its actual contrast threshold", () => {
  for (const [a, b] of [
    ["shadow", "stone"],
    ["olive", "stone"],
    ["muted", "stone"],
    ["clay-deep", "stone"],
    ["dark-muted", "shadow"],
    ["stone", "action-hover"],
    ["olive", "range"],
    ["disabled-text", "disabled-bg"],
    ["success", "paper"],
    ["error", "paper"],
    ["warning", "paper"],
    ["info", "paper"],
  ])
    assert.ok(contrast(a, b) >= 4.5, `${a}/${b}: ${contrast(a, b)}`);
  assert.ok(contrast("border", "paper") >= 3);
  assert.ok(contrast("border", "shadow") >= 3);
  assert.ok(contrast("sand", "stone") < 3); // Decorative only: prevent accidental interpretation as a functional pair.
});
test("fonts stay local and their measured combined WOFF2 transfer budget stays under 180,000 bytes", async () => {
  const root = new URL("../public/fonts/", import.meta.url);
  const names = (await readdir(root)).filter((x) => x.endsWith(".woff2"));
  assert.equal(names.length, 3);
  const sizes = await Promise.all(names.map((n) => stat(new URL(n, root))));
  assert.ok(sizes.reduce((sum, s) => sum + s.size, 0) <= 180000);
  const css = await readFile(
    new URL("../src/styles/fonts.css", import.meta.url),
    "utf8",
  );
  assert.equal((css.match(/font-display: swap/g) || []).length, 3);
  assert.ok(!css.includes("https://"));
});
test("presentation shares a single token source and has no legacy 3D imports or active integration", async () => {
  async function files(dir) {
    const entries = await readdir(dir, { withFileTypes: true });
    const all = await Promise.all(
      entries.map((e) =>
        e.isDirectory()
          ? files(new URL(e.name + "/", dir))
          : new URL(e.name, dir),
      ),
    );
    return all.flat();
  }
  const sources = await files(new URL("../src/", import.meta.url));
  let imports = 0;
  for (const source of sources) {
    const text = await readFile(source, "utf8");
    imports += (text.match(/import ["']@\/styles\/tokens.css["']/g) || [])
      .length;
    assert.ok(
      !/from ["'](?:three|@react-three|gsap)/.test(text),
      source.pathname,
    );
    if (!source.pathname.endsWith("tokens.css"))
      assert.ok(
        !/#[\da-fA-F]{6}\b/.test(text) ||
          source.pathname.endsWith("layout.tsx") ||
          source.pathname.endsWith("design-system/page.tsx"),
        source.pathname,
      );
    assert.ok(
      !/\bfetch\s*\(/.test(text),
      `No operational transport allowed: ${source.pathname}`,
    );
    assert.ok(
      !/letter-spacing\s*:/.test(text),
      `Arabic spacing: ${source.pathname}`,
    );
  }
  assert.equal(imports, 1);
});
