import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";
import test from "node:test";
import { JSDOM } from "jsdom";
import { contacts } from "../src/public-villas.js";

const root = new URL("../", import.meta.url);
const read = path => readFileSync(new URL(path, root), "utf8");
const publicHtml = readdirSync(root).filter(path => path.endsWith(".html"));
for (const villa of readdirSync(new URL("villas/", root), { withFileTypes: true })) {
  if (villa.isDirectory()) publicHtml.push(`villas/${villa.name}/index.html`);
}

test("all public entry points and the fallback show the development page", () => {
  for (const path of publicHtml) {
    assert.equal(read(path), read("index.html"), path);
    const doc = new JSDOM(read(path)).window.document;
    assert.equal(doc.documentElement.lang, "ar", path);
    assert.equal(doc.documentElement.dir, "rtl", path);
    assert.equal(doc.querySelectorAll("h1").length, 1, path);
    assert.equal(doc.querySelector("h1").textContent, "الموقع قيد التطوير", path);
    assert.equal(doc.querySelectorAll("main").length, 1, path);
    assert.equal(doc.querySelector("nav, form, [data-gallery-photo]"), null, path);
    assert.equal(doc.querySelector('link[rel="canonical"]').href, "https://thararealestates.com/", path);
  }
  assert.ok(publicHtml.includes("404.html"));
});

test("WhatsApp works without JavaScript and uses the existing bookings number", () => {
  const doc = new JSDOM(read("index.html")).window.document;
  const links = [...doc.querySelectorAll("a[href]")];
  assert.equal(links.length, 1);
  const url = new URL(links[0].href);
  assert.equal(url.origin, "https://wa.me");
  assert.equal(url.pathname, `/${contacts.bookings.number}`);
  assert.equal(url.searchParams.get("text"), "مرحبًا ثرا، بدي أستفسر عن الفلل والتوفر في أريحا.");
  assert.equal(links[0].textContent.trim(), "تواصل معنا عبر واتساب");
  assert.equal(links[0].rel, "noopener noreferrer");
  assert.equal(doc.querySelector("script, iframe, img, link[rel=stylesheet]"), null);
});

test("the domain and sitemap keep the single public destination", () => {
  assert.equal(read("CNAME").trim(), "thararealestates.com");
  const sitemap = new JSDOM(read("sitemap.xml"), { contentType: "text/xml" }).window.document;
  assert.deepEqual([...sitemap.querySelectorAll("loc")].map(node => node.textContent), ["https://thararealestates.com/"]);
});
