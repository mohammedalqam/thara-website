import assert from "node:assert/strict";
import { createServer } from "node:http";
import { mkdtemp, mkdir, readFile, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { extname, join, resolve } from "node:path";
import { after, before, test } from "node:test";
import { chromium, webkit } from "playwright";
import { prepareReviewPreview } from "../scripts/prepare-review-preview.mjs";
import { villas } from "../src/public-villas.js";

const viewportSizes = [[320, 640], [390, 844], [1440, 900]];
const villaPath = slug => `/villas/${slug}/`;
const publicPaths = [
  "/", "/villas.html", ...villas.map(({ slug }) => villaPath(slug)),
  "/about.html", "/contact.html", "/faq.html", "/terms.html", "/privacy.html",
];
const missingPath = "/review/missing/page";
const types = {
  ".html": "text/html; charset=utf-8", ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8", ".txt": "text/plain; charset=utf-8",
  ".woff2": "font/woff2", ".webp": "image/webp", ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg", ".png": "image/png",
};
const screenshotDir = process.env.THARA_REVIEW_SCREENSHOTS;
const engine = process.env.THARA_REVIEW_BROWSER === "webkit" ? webkit : chromium;
let storage, server, site, browser;

before(async () => {
  storage = await mkdtemp(join(tmpdir(), "thara-public-review-"));
  const output = join(storage, "public");
  const files = await prepareReviewPreview(output);
  if (screenshotDir) await mkdir(screenshotDir, { recursive: true });
  server = createServer(async (req, res) => {
    const path = new URL(req.url, "http://localhost").pathname;
    const name = path.slice(1);
    if (!path.endsWith("/") && files.has(name + "/index.html")) {
      res.writeHead(301, { Location: path + "/" }).end();
      return;
    }
    const target = path.endsWith("/") ? name + "index.html" : name;
    const file = files.has(target) ? target : "404.html";
    res.writeHead(file === target && file !== "404.html" ? 200 : 404, {
      "Content-Type": types[extname(file).toLowerCase()],
      "Cache-Control": "no-store",
      "X-Robots-Tag": "noindex, nofollow",
    });
    res.end(await readFile(join(output, file)));
  });
  await new Promise(resolve => server.listen(0, "127.0.0.1", resolve));
  site = "http://127.0.0.1:" + server.address().port;
  const executablePath = engine === chromium ? process.env.THARA_CHROMIUM_PATH : undefined;
  browser = await engine.launch(executablePath ? { executablePath } : {});
});

after(async () => {
  await browser?.close();
  if (server) await new Promise(resolve => server.close(resolve));
  if (storage) await rm(storage, { recursive: true, force: true });
});

async function newPage(t, width = 390, height = 844, options = {}) {
  const context = await browser.newContext({
    viewport: { width, height }, hasTouch: width < 500 || height < 400,
    ...(engine === chromium && { isMobile: width < 500 || height < 400 }),
    ...options,
  });
  const external = [];
  await context.route("**/*", route => {
    if (new URL(route.request().url()).origin === site) return route.continue();
    external.push(route.request().url());
    return route.abort();
  });
  const page = await context.newPage();
  page.setDefaultTimeout(6000);
  const errors = [];
  page.on("pageerror", error => errors.push(error.message));
  t.after(async () => {
    await context.close();
    assert.deepEqual(external, [], "review must not contact external services");
    assert.deepEqual(errors, [], "public code must not throw");
  });
  return page;
}

async function open(page, pathname) {
  const response = await page.goto(site + pathname, { waitUntil: "load" });
  assert.equal(response.status(), pathname === missingPath ? 404 : 200, pathname);
  await page.evaluate(() => document.fonts.ready.then(() => undefined));
}

async function capture(page, name) {
  if (screenshotDir) await page.screenshot({ path: resolve(screenshotDir, name), animations: "disabled" });
}

test("review serves all public routes and only the reviewed browser files", async () => {
  for (const path of publicPaths) {
    const response = await fetch(site + path);
    assert.equal(response.status, 200, path);
    assert.match(await response.text(), /name="robots" content="noindex,nofollow"/);
  }
  const slash = await fetch(site + villaPath(villas[0].slug).slice(0, -1), { redirect: "manual" });
  assert.equal(slash.status, 301);
  assert.equal(slash.headers.get("location"), villaPath(villas[0].slug));
  for (const path of [missingPath, "/src/public-villas.js", "/package.json", "/docs/performance-seo-2027-review.md"]) {
    const response = await fetch(site + path);
    assert.equal(response.status, 404, path);
    assert.match(await response.text(), /الصفحة غير موجودة/);
  }
  assert.equal(await (await fetch(site + "/robots.txt")).text(), "User-agent: *\nDisallow: /\n");
});

for (const [width, height] of viewportSizes) {
  test(`public pages fit ${width}px and expose the routes to contact`, async t => {
    const page = await newPage(t, width, height);
    for (const path of [...publicPaths, missingPath]) {
      await open(page, path);
      assert.equal(await page.evaluate(() => document.documentElement.scrollWidth), width, path);
      assert.equal(await page.locator("html").getAttribute("dir"), "rtl");
      assert.ok(await page.locator("h1").isVisible(), path);
      for (const cover of await page.locator("main img[fetchpriority='high']").all()) {
        await page.waitForFunction(img => img.complete && img.naturalWidth > 0, await cover.elementHandle());
      }
      if (path === "/" && width === 1440) await capture(page, "THARA_Review_Home_1440.png");
      if (path === missingPath && width === 320) await capture(page, "THARA_Review_404_320.png");
    }
    await open(page, "/faq.html#guest-cancellation");
    assert.equal(await page.locator("#guest-cancellation").getAttribute("open"), "");
    await page.locator("#guest-cancellation a").click();
    await page.waitForURL("**/terms.html#cancellation");
    assert.ok(await page.locator("#cancellation h2").isVisible());
  });
}

test("filters and villa inquiry retain the list context and recover from invalid fields", async t => {
  const page = await newPage(t);
  await open(page, "/villas.html?guests=10&rooms=3");
  assert.equal(await page.locator(".public-villa-card:visible").count(), 0);
  await capture(page, "THARA_Review_Catalog_Empty_390.png");
  await page.locator("[data-catalog-relax]").click();
  assert.equal(await page.locator(".public-villa-card:visible").count(), 1);
  await page.locator(".public-villa-card:visible h3 a").click();
  await page.waitForURL("**/al-anaqa/");
  assert.equal(new URL(await page.locator("[data-back-to-villas]").getAttribute("href")).searchParams.get("guests"), "10");
  const form = page.locator("[data-villa-inquiry]");
  await form.locator("[type=submit]").click();
  const arrival = form.locator("[name=arrival]");
  assert.equal(await arrival.getAttribute("aria-invalid"), "true");
  assert.ok(await arrival.evaluate(field => field === document.activeElement));
  if (screenshotDir) {
    await capture(page, "THARA_Review_Villa_Date_Error_390.png");
  }
  await arrival.fill(await arrival.getAttribute("min"));
  await form.locator("[name=guests]").fill("٧");
  await form.locator("[type=submit]").click();
  await page.locator("[data-inquiry-focus]").waitFor();
  const text = await page.locator("[data-inquiry-message]").inputValue();
  const destination = new URL(await page.locator("[data-inquiry-primary]").getAttribute("href"));
  assert.equal(destination.origin, "https://wa.me");
  assert.equal(destination.searchParams.get("text"), text);
  assert.match(text, /عدد الضيوف: 7/);
  await form.locator("[name=guests]").fill("٨");
  assert.equal(await page.locator("[data-inquiry-channels] a").count(), 0);
});

test("gallery recovers from a failed full photo and stays usable after a missing image", async t => {
  const page = await newPage(t);
  await page.route("**/assets/IMG_4596.webp", route => route.abort());
  await page.route(/IMG_4622(?:-preview)?\.webp$/, route => route.abort());
  await open(page, villaPath("al-hudoo"));
  const tile = page.locator("[data-gallery-photo]").first();
  await tile.focus();
  await page.keyboard.press("Enter");
  const gallery = page.locator("[data-public-gallery]");
  await gallery.waitFor();
  const image = gallery.locator("[data-gallery-image]");
  await image.waitFor();
  assert.match(await image.getAttribute("src"), /IMG_4596-preview\.webp$/);
  await page.keyboard.press("ArrowLeft");
  await gallery.locator("[data-gallery-error]").waitFor();
  await page.keyboard.press("ArrowRight");
  await image.waitFor();
  await page.keyboard.press("Escape");
  await gallery.waitFor({ state: "hidden" });
  assert.ok(await tile.evaluate(el => el === document.activeElement));
  assert.ok(await page.locator("[data-villa-heading-action]").isVisible());
});

test("a quick tap closes the gallery immediately after a swipe", { skip: engine !== chromium }, async t => {
  for (const [width, height] of [[320, 568], [667, 250]]) {
    const page = await newPage(t, width, height, { reducedMotion: "reduce" });
    await open(page, villaPath("al-hudoo"));
    const tile = page.locator("[data-gallery-photo]").first();
    if (height < 400) await tile.press("Enter");
    else await tile.tap();
    const gallery = page.locator("[data-public-gallery]");
    const close = gallery.locator("[data-gallery-close]");
    const stage = gallery.locator("[data-gallery-stage]");
    const caption = gallery.locator("[data-gallery-caption]");
    await page.waitForFunction(el => el.textContent.includes("١ من"), await caption.elementHandle());
    if (height < 400) {
      const header = await close.boundingBox();
      const frame = await gallery.boundingBox();
      const next = await gallery.locator("[data-gallery-next]").boundingBox();
      assert.ok(header.y >= frame.y && header.y + header.height < frame.y + frame.height);
      assert.ok(next.y + next.height < frame.y + frame.height);
      await capture(page, "THARA_Handoff_Gallery_Landscape_667.png");
    }
    const session = await page.context().newCDPSession(page);
    const touch = (type, x, y) => session.send("Input.dispatchTouchEvent", {
      type, touchPoints: type === "touchEnd" ? [] : [{ x, y }],
    });
    const photo = await stage.boundingBox();
    const button = await close.boundingBox();
    const photoY = photo.y + photo.height / 2;
    const swipe = async () => {
      await touch("touchStart", photo.x + photo.width * .78, photoY);
      for (let i = 1; i <= 5; i++) {
        await touch("touchMove", photo.x + photo.width * (.78 - i * .1), photoY);
      }
      await touch("touchEnd");
    };
    await swipe();
    await page.waitForFunction(el => el.textContent.includes("٢ من"), await caption.elementHandle());
    if (width === 320) await capture(page, "THARA_Handoff_Gallery_320.png");
    await swipe();
    await touch("touchStart", button.x + button.width / 2, button.y + button.height / 2);
    await touch("touchEnd");
    await gallery.waitFor({ state: "hidden" });
    assert.ok(await tile.evaluate(el => el === document.activeElement));
    await session.detach();
  }
});

test("a denied clipboard leaves the guest draft and direct contact usable", async t => {
  const page = await newPage(t, 320, 640);
  await page.addInitScript(() => {
    Object.defineProperty(navigator, "clipboard", {
      value: { writeText: async () => { throw new DOMException("Review clipboard denied", "NotAllowedError"); } },
    });
  });
  await open(page, villaPath("al-hudoo"));
  const form = page.locator("[data-villa-inquiry]");
  const arrival = form.locator("[name=arrival]");
  await arrival.fill(await arrival.getAttribute("min"));
  await form.locator("[type=submit]").click();
  const message = page.locator("[data-inquiry-message]");
  const beforeCopy = await message.inputValue();
  await page.locator("[data-inquiry-copy]").click();
  await page.waitForFunction(() => {
    const field = document.querySelector("[data-inquiry-message]");
    return field === document.activeElement && field.selectionStart === 0 && field.selectionEnd === field.value.length;
  });
  assert.equal(await message.inputValue(), beforeCopy);
  assert.ok(await page.locator("[data-inquiry-direct]").isVisible());
  assert.match(await page.locator(".villa-inquiry-links a[href^='tel:']").getAttribute("href"), /^tel:\+/);
});

test("a failed WhatsApp tab leaves the draft and phone action available", async t => {
  for (const [width, height] of [[390, 844], [1440, 900]]) {
    const page = await newPage(t, width, height);
    await page.context().route("https://wa.me/**", route => route.abort("internetdisconnected"));
    await open(page, villaPath("al-hudoo"));
    const form = page.locator("[data-villa-inquiry]");
    const arrival = form.locator("[name=arrival]");
    await arrival.fill(await arrival.getAttribute("min"));
    await form.locator("[type=submit]").click();
    const field = page.locator("[data-inquiry-message]");
    const message = await field.inputValue();
    const actions = page.locator("[data-inquiry-handoff]");
    const originalPhone = page.locator(".villa-inquiry-links a[href^='tel:']");
    assert.ok(await actions.isHidden());
    await page.locator("[data-inquiry-primary]").click();
    await actions.waitFor();
    assert.match(await actions.locator("a").getAttribute("href"), /^tel:\+/);
    assert.ok(await originalPhone.isHidden());
    assert.equal(await field.inputValue(), message);
    await actions.scrollIntoViewIfNeeded();
    await capture(page, `THARA_Handoff_WhatsApp_${width}.png`);
    await form.locator("[name=guests]").fill("٨");
    assert.ok(await actions.isHidden());
    assert.ok(await originalPhone.isVisible());
    assert.equal(await page.locator("[data-inquiry-channels] a").count(), 0);
  }
});

test("owner, reduced-motion and no-script alternatives stay available", async t => {
  const page = await newPage(t);
  await open(page, "/contact.html");
  await page.locator("#ownersName").fill("مالك اختبار");
  await page.locator("#ownersLocation").fill("أريحا");
  await page.locator("#ownersForm [type=submit]").click();
  assert.equal(await page.locator("[data-owner-channels] a").count(), 3);
  assert.match(await page.locator("[data-owner-message]").inputValue(), /مالك اختبار/);
  await open(page, "/");
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.waitForFunction(() => document.querySelector("[data-motion-toggle]").getAttribute("aria-pressed") === "true");
  await page.locator("#menuButton").click();
  assert.ok(await page.locator("#mainNav").isVisible());
  await page.keyboard.press("Escape");
  assert.ok(await page.locator("#mainNav").isHidden());

  const plain = await newPage(t, 320, 640, { javaScriptEnabled: false });
  await open(plain, "/");
  assert.ok(await plain.locator("#mainNav").isVisible());
  await plain.locator("details.whatsapp-picker summary").click();
  assert.ok(await plain.locator("details.whatsapp-picker a[href^='https://wa.me/']").first().isVisible());
  await open(plain, villaPath("al-hudoo"));
  assert.ok(await plain.locator("[data-inquiry-direct]").isVisible());
});
