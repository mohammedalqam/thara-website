import { chromium } from "@playwright/test";
import fs from "node:fs/promises";
import { execFileSync } from "node:child_process";
const out = process.env.EVIDENCE_DIR ?? "/workspace/work/r04/evidence";
await fs.mkdir(out, { recursive: true });
const b = await chromium.launch({
  executablePath: "/usr/bin/chromium",
  args: ["--no-sandbox"],
});
const resourceBudgets = [];
for (const [width, height] of [
  [1440, 900],
  [768, 1024],
  [390, 844],
  [320, 700],
]) {
  const c = await b.newContext({
    viewport: { width, height },
    deviceScaleFactor: 2,
    reducedMotion: "no-preference",
  });
  const p = await c.newPage();
  await p.goto("http://127.0.0.1:3000/opening");
  await p.evaluate(() => document.fonts.ready);
  await p.waitForFunction(
    () => document.querySelector("video")?.readyState >= 2,
  );
  await p.waitForTimeout(1000);
  await p.screenshot({ path: `${out}/R04-${width}.png` });
  resourceBudgets.push(
    await p.evaluate(() => ({
      width: innerWidth,
      entries: [
        performance.getEntriesByType("navigation")[0],
        ...performance.getEntriesByType("resource"),
      ].map((e) => ({
        name: e.name,
        encoded: e.encodedBodySize,
        transfer: e.transferSize,
        kind:
          e.entryType === "navigation"
            ? "html"
            : e.name.endsWith(".woff2")
              ? "font"
              : e.name.endsWith(".js")
                ? "js"
                : e.name.endsWith(".css")
                  ? "css"
                  : e.name.endsWith(".webp")
                    ? "poster"
                    : "other",
      })),
    })),
  );

  await c.close();
  console.log("PNG", width);
}
await fs.writeFile(
  out + "/resource-budgets.json",
  JSON.stringify(resourceBudgets, null, 2),
);
for (const [width, height] of [
  [1440, 900],
  [390, 844],
  [320, 700],
])
  for (const state of ["normal", "reduced", "autoplay-failure"]) {
    const c = await b.newContext({
      viewport: { width, height },
      reducedMotion: state === "reduced" ? "reduce" : "no-preference",
      recordVideo: { dir: out, size: { width, height } },
    });
    const p = await c.newPage();
    if (state === "autoplay-failure")
      await p.addInitScript(() => {
        HTMLMediaElement.prototype.play = function () {
          return Promise.reject(
            new DOMException("autoplay fixture", "NotAllowedError"),
          );
        };
      });
    await p.goto("http://127.0.0.1:3000/opening", { waitUntil: "commit" });
    await p.waitForTimeout(4500);
    const recording = p.video();
    await c.close();
    const target = `${out}/R04-${width}-first3-${state}.webm`;
    await recording.saveAs(target);
    execFileSync("ffmpeg", [
      "-loglevel",
      "error",
      "-y",
      "-i",
      target,
      "-t",
      "3.3",
      "-c:v",
      "libx264",
      "-preset",
      "fast",
      "-crf",
      "20",
      "-pix_fmt",
      "yuv420p",
      "-movflags",
      "+faststart",
      "-an",
      target.replace(".webm", ".mp4"),
    ]);
    const duration = Number(
      JSON.parse(
        execFileSync(
          "ffprobe",
          [
            "-v",
            "error",
            "-show_entries",
            "format=duration",
            "-of",
            "json",
            target.replace(".webm", ".mp4"),
          ],
          { encoding: "utf8" },
        ),
      ).format.duration,
    );
    if (duration < 3)
      throw new Error(
        `Capture shorter than three seconds: ${width}/${state}/${duration}`,
      );
    console.log("first3", width, state);
  }
for (const [width, height] of [
  [1440, 900],
  [390, 844],
]) {
  const c = await b.newContext({
    viewport: { width, height },
    recordVideo: { dir: out, size: { width, height } },
  });
  const p = await c.newPage();
  await p.goto("http://127.0.0.1:3000/opening", { waitUntil: "commit" });
  await p.waitForTimeout(16200);
  await p.getByRole("button", { name: "إيقاف الفيديو", exact: true }).click();
  await p.waitForTimeout(600);
  await p.getByRole("button", { name: "فتح قائمة ثرا" }).click();
  await p.waitForTimeout(600);
  await p.keyboard.press("Escape");
  await p.getByRole("button", { name: "تشغيل الفيديو", exact: true }).click();
  await p.waitForTimeout(700);
  await p.locator('.opening-actions a[href="#booking"]').click();
  await p.waitForTimeout(700);
  const recording = p.video();
  await c.close();
  const target = `${out}/R04-${width}-demo.webm`;
  await recording.saveAs(target);
  execFileSync("ffmpeg", [
    "-loglevel",
    "error",
    "-y",
    "-i",
    target,
    "-c:v",
    "libx264",
    "-preset",
    "fast",
    "-crf",
    "20",
    "-pix_fmt",
    "yuv420p",
    "-movflags",
    "+faststart",
    "-an",
    target.replace(".webm", ".mp4"),
  ]);
  console.log("demo", width);
}
await b.close();
