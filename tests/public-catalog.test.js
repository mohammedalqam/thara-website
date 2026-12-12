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

test("FAQ deep links expand their answer and nested 404 links stay rooted", t => {
  const faq = new JSDOM(read("faq.html"), {
    url: site + "/faq.html#guest-cancellation",
    runScripts: "outside-only",
  });
  t.after(() => faq.window.close());
  faq.window.HTMLElement.prototype.scrollIntoView = () => {};
  const answer = faq.window.document.getElementById("guest-cancellation");
  assert.equal(answer.open, false);
  faq.window.eval(read("support.js"));
  assert.equal(answer.open, true);
  assert.equal(answer.querySelector("a").href, site + "/terms.html#cancellation");

  const missing = new JSDOM(read("404.html"), { url: site + "/unavailable/nested/page" });
  t.after(() => missing.window.close());
  const doc = missing.window.document;
  assert.equal(doc.querySelector('meta[name="robots"]').content, "noindex");
  assert.equal(doc.querySelector('link[rel="canonical"]'), null);
  assert.equal(doc.querySelector("main .public-action").href, site + "/villas.html");
  for (const item of doc.querySelectorAll("link[href], script[src], a[href]")) {
    const url = new URL(item.href || item.src);
    if (url.origin === site && !url.hash) assert.ok(!url.pathname.startsWith("/unavailable/"));
  }
});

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
    assert.equal(detail.querySelector('[data-villa-inquiry]').dataset.capacity, String(villa.capacity));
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

test("catalog normalizes shared filters and offers a useful single-filter removal", t => {
  const dom = new JSDOM(read("villas.html"), {
    url: site + "/villas.html?guests=۱۰&rooms=٣&feature=invalid&utm_source=review",
    runScripts: "outside-only",
  });
  t.after(() => dom.window.close());
  const w = dom.window;
  const d = w.document;
  w.matchMedia = () => ({ matches: false });
  w.eval(read("catalog.js"));
  assert.equal(w.location.search, "?guests=10&rooms=3&utm_source=review");
  assert.equal(d.querySelector("[data-villa-count]").textContent, "صفر نتائج");
  assert.equal(d.querySelector("[data-villa-empty]").hidden, false);
  const relax = d.querySelector("[data-catalog-relax]");
  assert.equal(relax.dataset.catalogRemove, "rooms");
  relax.click();
  assert.equal(w.location.search, "?guests=10&utm_source=review");
  assert.equal(d.querySelector("[data-villa-count]").textContent, "فيلا واحدة");
  assert.deepEqual([...d.querySelectorAll(".public-villa-card:not([hidden])")].map(card => card.dataset.villaSlug), ["al-anaqa"]);
  assert.equal(d.querySelector('link[rel="canonical"]').href, site + "/villas.html");
});

test("villa backlink uses its actual catalog referrer and ignores older selections", t => {
  const referrer = site + "/villas.html?guests=7";
  const dom = new JSDOM(read("villas/al-anaqa/index.html"), {
    url: site + "/villas/al-anaqa/",
    referrer,
    runScripts: "outside-only",
  });
  t.after(() => dom.window.close());
  const w = dom.window;
  w.sessionStorage.setItem("thara-catalog-return", JSON.stringify({ source: site + "/villas.html?guests=10", villa: "al-anaqa" }));
  w.eval(read("public-site.js"));
  assert.equal(w.document.querySelector("[data-back-to-villas]").href, referrer);
});

test("villa detail previews match their records and share the canonical URL", async t => {
  for (const villa of villas) {
    const path = "villas/" + villa.slug + "/";
    const dom = new JSDOM(read(path + "index.html"), {
      url: site + "/" + path + "?from=review#inquire",
      runScripts: "outside-only",
    });
    t.after(() => dom.window.close());
    const w = dom.window;
    const d = w.document;
    const gallery = [...d.querySelectorAll("[data-gallery-photo]")];
    const canonical = d.querySelector('link[rel="canonical"]').href;
    assert.equal(d.querySelector('meta[property="og:url"]').content, canonical);
    assert.deepEqual(gallery.map(link => new URL(link.href).pathname), villa.photos.map(image => "/assets/" + image.file));
    assert.deepEqual(gallery.map(link => link.querySelector("img").alt), villa.photos.map(image => image.alt));
    assert.ok([...d.querySelectorAll(".villa-related [data-villa-slug]")].every(card => card.dataset.villaSlug !== villa.slug));
    const share = d.querySelector("[data-villa-share]");
    const input = share.querySelector("input");
    assert.equal(input.value, canonical);
    assert.ok(input.readOnly);
    assert.equal(share.querySelector("button").hidden, true);
    w.eval(read("public-site.js"));
    share.open = true;
    share.querySelector("button").click();
    await Promise.resolve();
    assert.equal(d.activeElement, input);
    assert.equal(input.selectionEnd, canonical.length);
  }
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

test("canonical metadata, sitemap and structured data describe the same public routes", () => {
  const canonicals = new Set(), titles = new Set(), descriptions = new Set();
  for (const path of documents.filter(file => file !== "404.html")) {
    const doc = render(path);
    const canonical = doc.querySelector('link[rel="canonical"]').href;
    const expected = new URL(path.replace(/index\.html$/, ""), site + "/").href;
    assert.equal(canonical, expected);
    assert.equal(doc.querySelector('meta[property="og:url"]').content, canonical);
    assert.equal(doc.querySelector('meta[property="og:title"]').content, doc.title);
    const description = doc.querySelector("meta[name=description]").content;
    assert.equal(doc.querySelector('meta[property="og:description"]').content, description);
    const image = new URL(doc.querySelector('meta[property="og:image"]').content);
    assert.equal(image.origin, site);
    assert.match(image.pathname, /^\/assets\/share-2027\/.+\.jpg$/);
    assert.ok(existsSync(new URL(image.pathname.slice(1), root)));
    assert.equal(doc.querySelector('meta[property="og:image:width"]').content, "1200");
    assert.equal(doc.querySelector('meta[property="og:image:height"]').content, "630");
    assert.ok(doc.querySelector('meta[property="og:image:alt"]').content);
    assert.equal(doc.querySelectorAll('link[rel="preload"][as="font"]').length, 1);
    assert.equal(doc.querySelectorAll("a:not([href])").length, 0);
    assert.equal(doc.querySelectorAll('script[src$="script.js"], script[src$="premium.js"]').length, 0);
    canonicals.add(canonical); titles.add(doc.title); descriptions.add(description);
  }
  assert.equal(titles.size, canonicals.size);
  assert.equal(descriptions.size, canonicals.size);
  const sitemap = new JSDOM(read("sitemap.xml"), { contentType: "application/xml" }).window.document;
  assert.equal(sitemap.querySelectorAll("loc").length, canonicals.size);
  assert.deepEqual(new Set([...sitemap.querySelectorAll("loc")].map(loc => loc.textContent)), canonicals);
  assert.ok(read("robots.txt").includes("Sitemap: " + site + "/sitemap.xml"));
  const schema = path => JSON.parse(render(path).querySelector('script[type="application/ld+json"]').textContent);
  const [organization, website] = schema("index.html")["@graph"];
  assert.equal(organization["@type"], "Organization");
  assert.equal(website.publisher["@id"], organization["@id"]);
  assert.ok(existsSync(new URL(new URL(organization.logo).pathname.slice(1), root)));
  for (const villa of villas) {
    const path = "villas/" + villa.slug + "/";
    const breadcrumbs = schema(path + "index.html");
    assert.equal(breadcrumbs["@type"], "BreadcrumbList");
    assert.deepEqual(breadcrumbs.itemListElement.map(({ position, item }) => [position, item]),
      [[1, site + "/villas.html"], [2, site + "/" + path]]);
  }
});
