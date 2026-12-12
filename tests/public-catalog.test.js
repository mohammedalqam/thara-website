import assert from "node:assert/strict";
import { existsSync, readFileSync, statSync } from "node:fs";
import test from "node:test";
import { JSDOM } from "jsdom";
import { featuredVilla, villas } from "../src/public-villas.js";

const site = "https://thararealestates.com";
const root = new URL("../", import.meta.url);
const documents = [
  "index.html", "villas.html", "contact.html", "about.html", "faq.html", "terms.html", "privacy.html", "404.html",
  ...villas.map(villa => "villas/" + villa.slug + "/index.html"),
];
const read = path => readFileSync(new URL(path, root), "utf8");
const render = path => new JSDOM(read(path), { url: site + "/" + path }).window.document;

test("public cards, feature and detail pages share the same villa records and capacities", () => {
  const home = render("index.html");
  const catalog = render("villas.html");
  for (const villa of villas) {
    for (const doc of [home, catalog]) {
      const card = doc.querySelector('.public-villa-card[data-villa-slug="' + villa.slug + '"]');
      assert.ok(card, villa.name);
      assert.equal(card.dataset.capacity, String(villa.capacity));
      assert.equal(card.dataset.rooms, String(villa.rooms));
      assert.equal(card.querySelector("h3").textContent, villa.name);
      assert.equal(card.querySelector("h3 a").href, site + "/villas/" + villa.slug + "/");
    }
    const detail = render("villas/" + villa.slug + "/index.html");
    assert.equal(detail.querySelector("h1").textContent, villa.name);
    assert.equal(detail.querySelector(".public-header-contact").getAttribute("href"), "#inquire");
    assert.ok(detail.getElementById("inquire")?.querySelector("[data-villa-inquiry]"));
    assert.equal(detail.querySelector('input[name="guests"]').max, String(villa.capacity));
    assert.equal(detail.querySelector("link[rel=canonical]").href, site + "/villas/" + villa.slug + "/");
  }
  assert.equal(home.querySelector(".featured-info h3").textContent, featuredVilla.name);
  assert.equal(home.querySelector(".featured-actions a").href, site + "/villas/" + featuredVilla.slug + "/");
});

test("homepage sends the catalog's guest filter and exposes a static inquiry path", () => {
  const home = render("index.html");
  const catalog = render("villas.html");
  const form = home.querySelector(".home-explore");
  assert.equal(form.action, site + "/villas.html");
  assert.equal(form.method, "get");
  const options = doc => [...doc.querySelectorAll('select[name="guests"] option')].map(option => option.value);
  assert.deepEqual(options(home), options(catalog));
  assert.equal(home.querySelector(".public-header-contact").hash, "#homeInquiry");
  const whatsapp = new URL(home.querySelector("#contact a").href);
  assert.equal(whatsapp.host, "wa.me");
  assert.ok(whatsapp.searchParams.get("text"));
});

test("public pages have a single main heading and valid static links and assets", () => {
  const cache = new Map(documents.map(path => [path, render(path)]));
  for (const [path, doc] of cache) {
    assert.equal(doc.querySelectorAll("h1").length, 1, path);
    assert.equal(doc.documentElement.lang, "ar", path);
    assert.equal(doc.documentElement.dir, "rtl", path);
    assert.ok(doc.querySelector("meta[name=description]")?.content, path);
    for (const node of doc.querySelectorAll("a[href], img[src], script[src], link[href]")) {
      const href = node.getAttribute("href") || node.getAttribute("src");
      const url = new URL(href, doc.URL);
      if (url.origin !== site || href === "#") continue;
      const local = decodeURIComponent(url.pathname).slice(1);
      const target = new URL(local, root);
      assert.ok(existsSync(target), path + " links to " + href);
      const destination = statSync(target).isDirectory() ? (local.replace(/\/$/,"") + "/index.html").replace(/^\//,"") : local;
      if (url.hash && cache.has(destination)) {
        assert.ok(cache.get(destination).getElementById(decodeURIComponent(url.hash.slice(1))), path + " links to " + href);
      }
    }
  }
});
