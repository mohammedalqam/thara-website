import { mkdir, readFile, writeFile } from "node:fs/promises";
import { dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { villas } from "../src/public-villas.js";

const root = new URL("../", import.meta.url);
const site = "https://thararealestates.com";
const html = await readFile(new URL("index.html", root), "utf8");
if (!html.includes('data-site-status="development"')) {
  throw new Error("Expected the development page in index.html. Update this builder when the new website is ready.");
}

// Every previously published URL shows the same page, including unknown URLs
// through GitHub Pages' 404.html. No JavaScript redirect is needed.
const routes = [
  "404.html", "about.html", "contact.html", "faq.html", "privacy.html", "terms.html", "villas.html",
  ...villas.map(villa => `villas/${villa.slug}/index.html`),
];

for (const route of routes) {
  const target = new URL(route, root);
  await mkdir(dirname(fileURLToPath(target)), { recursive: true });
  await writeFile(target, html);
}
await writeFile(new URL("robots.txt", root), `User-agent: *\nAllow: /\nSitemap: ${site}/sitemap.xml\n`);
await writeFile(new URL("sitemap.xml", root), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n  <url><loc>${site}/</loc></url>\n</urlset>\n`);
console.log(`Development page ready at / and ${routes.length} existing/fallback routes.`);
