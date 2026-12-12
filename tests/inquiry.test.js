import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import { JSDOM } from "jsdom";
import { contacts, villas } from "../src/public-villas.js";

const read = path => readFileSync(new URL("../" + path, import.meta.url), "utf8");

function inquiry(t, path = "index.html", initial = "2026-12-11T21:59:00Z") {
  const dom = new JSDOM(read(path), { url: "https://thara.test/" + path, runScripts: "outside-only" });
  const w = dom.window;
  const NativeDate = w.Date;
  let now = initial;
  w.Date = class extends NativeDate {
    constructor(...args) { super(...(args.length ? args : [now])); }
    static now() { return new NativeDate(now).valueOf(); }
  };
  w.HTMLElement.prototype.scrollIntoView = () => {};
  t.after(() => w.close());

  const form = w.document.querySelector("[data-guest-inquiry]");
  const preview = w.document.querySelector("[data-inquiry-result]");
  const links = [...preview.querySelector("template").content.querySelectorAll("a")];
  w.eval(read("public-site.js"));
  w.eval(read("inquiry.js"));
  return {
    w, form, preview, links,
    setTime(value) { now = value; },
    input(name, value) {
      const field = form.elements[name];
      field.value = value;
      field.dispatchEvent(new w.Event("input", { bubbles: true }));
    },
    submit() { form.dispatchEvent(new w.Event("submit", { bubbles: true, cancelable: true })); },
  };
}

test("public conversion events include only the action and a catalog slug", t => {
  const p = inquiry(t);
  const events = [];
  const doc = p.w.document;
  doc.addEventListener("thara:engagement", event => events.push(JSON.parse(JSON.stringify(event.detail))));
  doc.addEventListener("click", event => event.preventDefault());
  doc.addEventListener("submit", event => event.preventDefault());
  const action = selector => doc.querySelector(selector).click();
  action(".main-nav a[href='villas.html']");
  action(".public-villa-card[data-villa-slug='al-hudoo'] h3 a");
  p.submit();
  assert.equal(p.preview.querySelector("[data-inquiry-channels] a"), null);
  p.input("arrival", "2026-12-12");
  p.input("villa", "al-hudoo");
  p.input("guestName", "اسم وهمي");
  p.input("notes", "ملاحظة خاصة");
  p.input("guests", "٣");
  p.submit();
  p.submit();
  action("[data-inquiry-primary]");
  assert.deepEqual(events, [
    { action: "catalog_open" },
    { action: "villa_open", villa: "al-hudoo" },
    { action: "inquiry_draft", villa: "al-hudoo" },
    { action: "whatsapp_open", villa: "al-hudoo" },
  ]);
});

test("detail inquiry checks Jerusalem midnight and invalidates yesterday's prepared links", t => {
  const p = inquiry(t, "villas/al-hudoo/index.html");
  const { arrival, departure } = p.form.elements;
  assert.equal(arrival.min, "2026-12-11");
  p.input("arrival", "2026-12-10");
  p.submit();
  assert.equal(p.preview.hidden, true);
  assert.equal(p.w.document.activeElement, arrival);
  assert.equal(arrival.getAttribute("aria-invalid"), "true");
  assert.equal(arrival.getAttribute("aria-describedby"), "inquiryError");
  assert.equal(departure.hasAttribute("aria-describedby"), false);

  p.input("arrival", "2026-12-11");
  p.input("departure", "2026-12-11");
  p.submit();
  assert.equal(departure.min, "2026-12-12");
  assert.equal(p.w.document.activeElement, departure);
  assert.equal(p.preview.hidden, true);
  p.input("departure", "2026-12-12");
  p.submit();
  assert.equal(p.preview.hidden, false);
  assert.equal(p.w.document.activeElement, p.preview.querySelector("h3"));
  assert.ok(p.preview.querySelector("textarea").value.includes("\u20662026-12-11\u2069"));

  p.setTime("2026-12-11T22:00:00Z");
  const click = new p.w.MouseEvent("click", { bubbles: true, cancelable: true });
  p.links[0].dispatchEvent(click);
  assert.equal(click.defaultPrevented, true);
  assert.equal(arrival.min, "2026-12-12");
  assert.equal(arrival.value, "2026-12-11");
  assert.equal(p.w.document.activeElement, arrival);
  assert.ok(p.links.every(link => !link.hasAttribute("href")));
});

test("returning from WhatsApp preserves a fresh draft and retires an expired one", t => {
  const p = inquiry(t, "villas/al-hudoo/index.html");
  const doc = p.w.document;
  const handoff = p.preview.querySelector("[data-inquiry-handoff]");
  doc.addEventListener("click", event => event.preventDefault());
  Object.defineProperty(doc, "hidden", { configurable: true, value: false });
  p.input("arrival", "2026-12-11");
  p.submit();
  const message = p.preview.querySelector("textarea").value;
  const link = p.links[0].href;
  assert.equal(handoff.hidden, true);
  p.links[0].click();
  assert.equal(handoff.hidden, false);
  assert.equal(handoff.querySelector("a").href, "tel:+" + contacts.bookings.number);

  doc.dispatchEvent(new p.w.Event("visibilitychange"));
  assert.equal(p.preview.querySelector("textarea").value, message);
  assert.equal(p.links[0].href, link);
  assert.equal(p.w.localStorage.length, 0);
  assert.equal(p.w.sessionStorage.length, 0);

  p.setTime("2026-12-11T22:00:00Z");
  doc.dispatchEvent(new p.w.Event("visibilitychange"));
  assert.equal(p.preview.hidden, true);
  assert.equal(handoff.hidden, true);
  assert.equal(p.form.elements.arrival.getAttribute("aria-invalid"), "true");
  assert.ok(p.links.every(destination => !destination.hasAttribute("href")));
});

test("selected villas enforce catalog limits on the homepage and detail forms", t => {
  const home = inquiry(t);
  home.input("arrival", "2026-12-12");
  for (const villa of villas) {
    const detail = inquiry(t, "villas/" + villa.slug + "/index.html");
    detail.input("arrival", "2026-12-12");
    home.input("villa", villa.slug);
    for (const p of [home, detail]) {
      p.input("guests", String(villa.capacity + 1));
      p.submit();
      assert.equal(p.preview.hidden, true);
      assert.equal(p.w.document.activeElement, p.form.elements.guests);
      assert.ok(p.links.every(link => !link.hasAttribute("href")));

      const arabic = new Intl.NumberFormat("ar-PS-u-nu-arabext").format(villa.capacity);
      p.input("guests", arabic);
      p.submit();
      assert.equal(p.preview.hidden, false);
      const url = new URL(p.links[0].href);
      assert.equal(url.hostname, "wa.me");
      assert.equal(url.pathname, "/" + contacts.bookings.number);
      assert.ok(url.searchParams.get("text").includes(villa.name));
      assert.ok(url.searchParams.get("text").includes("عدد الضيوف: " + villa.capacity));
      assert.equal(p.preview.querySelector("textarea").value, url.searchParams.get("text"));
      p.input("guests", "2.5");
      p.submit();
      assert.equal(p.preview.hidden, true);
    }
  }

  home.input("villa", "");
  home.input("guests", "١٢");
  home.submit();
  assert.equal(home.preview.hidden, false);
  assert.ok(home.preview.querySelector("textarea").value.includes("عدد الضيوف: 12"));
});

test("draft copy works with permission and remains selectable when permission is denied", async t => {
  const p = inquiry(t);
  p.input("arrival", "2026-12-12");
  p.input("guests", "٤");
  p.input("notes", "مسبح & جلسة + موعد 15:00");
  p.submit();
  const field = p.preview.querySelector("textarea");
  const status = p.preview.querySelector("[data-inquiry-copy-status]");
  const copy = p.preview.querySelector("[data-inquiry-copy]");
  const saved = [];
  Object.defineProperty(p.w.navigator, "clipboard", { configurable: true, value: {
    async writeText(text) { saved.push(text); },
  } });
  copy.click();
  await new Promise(resolve => setImmediate(resolve));
  assert.deepEqual(saved, [field.value]);
  assert.match(status.textContent, /تم نسخ/);
  Object.defineProperty(p.w.navigator, "clipboard", { configurable: true, value: {
    async writeText() { throw new Error("Denied"); },
  } });
  copy.click();
  await new Promise(resolve => setImmediate(resolve));
  assert.equal(p.w.document.activeElement, field);
  assert.equal(field.selectionEnd, field.value.length);
  assert.match(status.textContent, /محدّدة/);
  p.preview.querySelector("[data-inquiry-edit]").click();
  assert.equal(p.w.document.activeElement, p.form.elements.villa);
  assert.equal(p.form.elements.notes.value, "مسبح & جلسة + موعد 15:00");
});
