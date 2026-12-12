import { copyFile, mkdir, readFile, writeFile } from "node:fs/promises";
import { dirname, resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { JSDOM } from "jsdom";
import { villas } from "../src/public-villas.js";

const root = new URL("../", import.meta.url);
const origin = "https://thararealestates.com";
const documents = [
  "index.html", "villas.html", "about.html", "contact.html",
  "faq.html", "terms.html", "privacy.html", "404.html",
  ...villas.map(({ slug }) => `villas/${slug}/index.html`),
];
const downloadableAsset = /^assets\/[\w./-]+\.(?:woff2|webp|jpe?g|png)$/i;
const entryFile = /^(?:[\w-]+\.css|(?:public-site|catalog|inquiry|owners|support)\.js)$/;
const fontLicenses = ["OFL-Noto-Naskh-Arabic.txt", "OFL-Noto-Sans-Arabic.txt"]
  .map(name => `assets/home-2027/${name}`);

// A review copy contains the rendered pages and browser assets. Its search
// instructions are separate from the public repository's generated metadata.
export async function prepareReviewPreview(destination) {
  const output = resolve(destination);
  await mkdir(output);
  const files = new Set(["robots.txt", ...documents, ...fontLicenses, "assets/logo.jpeg"]);
  function include(reference, location) {
    const url = new URL(reference, location);
    if (url.origin !== origin) return;
    const name = url.pathname.slice(1);
    if ((downloadableAsset.test(name) || entryFile.test(name)) && !name.split("/").includes("..")) {
      files.add(name);
    }
  }
  async function put(name, content) {
    const dest = resolve(output, name);
    await mkdir(dirname(dest), { recursive: true });
    if (content === undefined) await copyFile(new URL(name, root), dest);
    else await writeFile(dest, content);
  }
  for (const name of documents) {
    const html = await readFile(new URL(name, root), "utf8");
    const { window } = new JSDOM(html, { url: `${origin}/${name}` });
    try {
      for (const node of window.document.querySelectorAll(
        "link[href], script[src], img[src], [data-gallery-photo][href], meta[property='og:image']",
      )) {
        include(node.href || node.src || node.content, window.location.href);
      }
      for (const node of window.document.querySelectorAll("[srcset]")) {
        for (const source of node.getAttribute("srcset").split(",")) {
          include(source.trim().split(/\s+/)[0], window.location.href);
        }
      }
    } finally {
      window.close();
    }
    const withRobots = html.replace(/<meta name="robots" content="[^"]*"\s*\/?>\s*/i, "");
    await put(name, withRobots.replace(/<head>/i, '$&\n  <meta name="robots" content="noindex,nofollow" />'));
  }
  for (const name of [...files].filter(name => name.endsWith(".css"))) {
    const css = await readFile(new URL(name, root), "utf8");
    for (const match of css.matchAll(/url\(\s*["']?([^"'\s)]+)["']?\s*\)/g)) {
      include(match[1], `${origin}/${name}`);
    }
  }
  for (const name of files) {
    if (name === "robots.txt") await put(name, "User-agent: *\nDisallow: /\n");
    else if (!documents.includes(name)) await put(name);
  }
  return files;
}

if (process.argv[1] && pathToFileURL(resolve(process.argv[1])).href === import.meta.url) {
  const [destination] = process.argv.slice(2);
  if (!destination) throw new Error("Usage: node scripts/prepare-review-preview.mjs <new-directory>");
  const files = await prepareReviewPreview(destination);
  console.log(`Prepared ${files.size} public files for review.`);
}
