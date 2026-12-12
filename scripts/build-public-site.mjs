import { mkdir, readFile, writeFile } from "node:fs/promises";
import { dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { contacts, featuredVilla, villas } from "../src/public-villas.js";

const site = "https://thararealestates.com";
const root = new URL("../", import.meta.url);
const asset = "assets/";
const primaryPhoto = "IMG_4601.webp";
const homeMedia = JSON.parse(await readFile(new URL("src/home-media.json", root), "utf8"));
const mobileNavSetup = `<script>document.documentElement.classList.add("public-js")</script>`;
const ar = new Intl.NumberFormat("ar-PS-u-nu-arab");
const navigation = [
  { key: "home", path: "", label: "الرئيسية" },
  { key: "villas", path: "villas.html", label: "الفلل" },
  { key: "owners", path: "contact.html", label: "خدمات الملاك" },
  { key: "about", path: "about.html", label: "من نحن" },
];

function escape(value) {
  return String(value).replace(/[&<>"']/g, char => (
    { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[char]
  ));
}

const detailsPath = villa => "villas/" + villa.slug + "/";
const whatsapp = (number, message) => "https://wa.me/" + number + "?text=" + encodeURIComponent(message);
const homepage = level => level ? "../../index.html" : "index.html";
const prefixFor = level => level ? "../../" : "";

function header(active, level, inquiryHref = `${homepage(level)}#homeInquiry`) {
  const prefix = prefixFor(level);
  const links = active === "home" ? [
    navigation[1],
    { path: "#homeInquiry", label: "طريقة الاستفسار" },
    navigation[2],
  ] : navigation;
  if (active === "home") inquiryHref = "#homeInquiry";
  return `<header class="site-header public-header" id="siteHeader">
    <a href="${homepage(level)}" class="brand public-wordmark">
      <span class="brand-title" dir="ltr">THARA</span>
      <span class="public-wordmark-caption" dir="ltr">REAL ESTATES</span>
      <span class="public-sr">الصفحة الرئيسية</span>
    </a>
    <button class="menu-button" id="menuButton" type="button" aria-label="القائمة الرئيسية" aria-expanded="false" aria-controls="mainNav"><span></span><span></span><span></span></button>
    <nav class="main-nav" id="mainNav" aria-label="القائمة الرئيسية">
      ${links.map(({key,path,label}) => `<a href="${path ? prefix + path : homepage(level)}"${active === key ? ' class="active-page" aria-current="page"' : ""}>${label}</a>`).join("\n      ")}
    </nav>
    <a class="public-header-contact" href="${inquiryHref}">استفسر عن التوفر <span aria-hidden="true">↖</span></a>
  </header>`;
}

function footer(level) {
  const prefix = prefixFor(level);
  return `<footer class="site-footer public-footer">
    <div class="public-wrap public-footer-grid">
      <div class="public-footer-brand">
        <a href="${homepage(level)}" class="public-wordmark"><span class="brand-title" dir="ltr">THARA</span><span class="public-wordmark-caption" dir="ltr">REAL ESTATES</span></a>
        <p>فلل بمسابح خاصة في أريحا.</p>
      </div>
      <div class="footer-column"><h2>استكشف</h2>
        <a href="${prefix}villas.html">الفلل</a>
        <a href="${prefix}contact.html">خدمات الملاك</a>
        <a href="${prefix}about.html">من نحن</a>
      </div>
      <div class="footer-column"><h2>معلومات الحجز</h2>
        <a href="${prefix}faq.html">الأسئلة الشائعة</a>
        <a href="${prefix}terms.html">الشروط والأحكام</a>
        <a href="${prefix}privacy.html">الخصوصية</a>
      </div>
      <div class="footer-column"><h2>تواصل معنا</h2>
        <a href="https://wa.me/${contacts.bookings.number}" rel="noopener noreferrer">فريق الحجوزات على واتساب</a>
        <a href="${contacts.instagram}" rel="noopener noreferrer">إنستغرام</a>
      </div>
    </div>
  </footer>`;
}

function head({ title, description, path, photo = primaryPhoto, index = true }) {
  const page = site + "/" + path;
  return `<meta name="theme-color" content="#f3efe6" />
  <meta name="description" content="${escape(description)}" />
  ${index ? `<link rel="canonical" href="${page}" />` : '<meta name="robots" content="noindex" />'}
  <meta property="og:locale" content="ar_PS" />
  <meta property="og:type" content="website" />
  <meta property="og:site_name" content="ثرا" />
  <meta property="og:title" content="${escape(title)}" />
  <meta property="og:description" content="${escape(description)}" />
  <meta property="og:image" content="${site}/assets/${photo}" />
  <meta property="og:url" content="${page}" />
  <meta name="twitter:card" content="summary_large_image" />`;
}

function photo(image, level = 0, options = {}) {
  const { eager = false, emptyAlt = false } = options;
  return `<img src="${prefixFor(level) + asset + image.file}" alt="${emptyAlt ? "" : escape(image.alt)}" width="${image.width}" height="${image.height}" ${eager ? 'fetchpriority="high"' : 'loading="lazy" decoding="async"'} />`;
}

const homePhoto = name => {
  const [width, height] = homeMedia.images[name].size;
  return { file: `home-2027/${name}.webp`, alt: "", width, height };
};
const guestCounts = Array.from({ length: Math.max(...villas.map(villa => villa.capacity)) }, (_, index) => index + 1);

function homeHeroMedia() {
  const wide = homePhoto("hero-wide");
  const wideSmall = homePhoto("hero-wide-small");
  const mobile = homePhoto("hero-mobile");
  const mobileSmall = homePhoto("hero-mobile-small");
  return `<figure class="home-hero-figure">
        <picture>
          <source media="(max-width: 704px)" srcset="${asset + mobileSmall.file} ${mobileSmall.width}w, ${asset + mobile.file} ${mobile.width}w" sizes="calc(100vw - 2.3rem)" width="${mobile.width}" height="${mobile.height}" />
          <img src="${asset + wide.file}" srcset="${asset + wideSmall.file} ${wideSmall.width}w, ${asset + wide.file} ${wide.width}w"
            sizes="(max-width: 1023px) 51vw, (max-width: 1440px) 53vw, 765px"
            alt="${escape(homeMedia.heroAlt)}" width="${wide.width}" height="${wide.height}" fetchpriority="high" />
        </picture>${homeMedia.preview ? '\n        <figcaption>صور تجريبية للمعاينة</figcaption>' : ""}
      </figure>`;
}

function homeExplore() {
  return `<form class="home-explore home-wrap" action="villas.html" method="get">
      <p class="home-explore-title">اختار فيلا على مقاس جمعتك</p>
      <label for="homeExploreGuests">عدد الضيوف</label>
      <select name="guests" id="homeExploreGuests">
        <option value="">أي عدد</option>
        ${guestCounts.map(count => `<option value="${count}">${ar.format(count)}</option>`).join("\n        ")}
      </select>
      <button class="home-button" type="submit">اعرض الفلل <span aria-hidden="true">←</span></button>
    </form>`;
}

function homeGallery(photos, className) {
  return photos.map(image => `<button class="home-photo-button ${className(image)}gallery-viewer" type="button" data-full="${asset + image.file}" aria-label="كبّر الصورة · ${escape(image.alt)}">${photo(image)}</button>`).join("\n        ");
}

function villaCard(villa, { eager = false, home = false } = {}) {
  const feature = home ? villa.features.find(item => ["طاولة بلياردو", "جلسات"].includes(item)) ?? villa.features[0] : villa.features[0];
  const image = home ? homePhoto(villa.slug) : villa.photos[0];
  return `<article class="public-villa-card" data-villa-slug="${villa.slug}" data-rooms="${villa.rooms}" data-capacity="${villa.capacity}" data-features="${escape(villa.features.join("|"))}">
    <a class="public-card-image" href="${detailsPath(villa)}" tabindex="-1" aria-hidden="true" data-track="villa_open">
      ${photo(image, 0, { emptyAlt: true, eager })}
    </a>
    <div class="public-card-content">
      <p class="public-kicker">${home ? "" : "أريحا · "}${escape(feature)}</p>
      <h3><a href="${detailsPath(villa)}" data-track="villa_open">${escape(villa.name)}</a></h3>
      <p class="public-card-facts">${ar.format(villa.rooms)} غرف نوم <span aria-hidden="true">·</span> حتى ${ar.format(villa.capacity)} ضيوف</p>${home ? "" : `
      <a class="public-text-link" href="${detailsPath(villa)}" data-track="villa_open" aria-label="تفاصيل ${escape(villa.name)}">تفاصيل الفيلا <span aria-hidden="true">↖</span></a>`}
    </div>
  </article>`;
}

function shell({ title, description, path, photo, active, body, inquiryHref, level = 0, index = true }) {
  const prefix = prefixFor(level);
  return `<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
  <meta charset="utf-8" />
  ${mobileNavSetup}
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>${escape(title)}</title>
  ${head({ title, description, path, photo, index })}
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Cairo:wght@400;600;700;800&amp;display=swap" rel="stylesheet" />
  <link rel="stylesheet" href="${prefix}style.css" />
  <link rel="stylesheet" href="${prefix}public-site.css" />
  <script src="${prefix}script.js" defer></script>
  <script src="${prefix}public-site.js" defer></script>
</head>
<body class="public-site public-standalone">
  <a class="skip-link public-skip" href="#mainContent">انتقل إلى المحتوى</a>
  ${header(active, level, inquiryHref)}
  <main class="public-main" id="mainContent" tabindex="-1">
    ${body}
  </main>
  ${footer(level)}
</body>
</html>
`;
}

function catalog() {
  const features = ["مواقف سيارات", "منطقة شواء", "طاولة بلياردو"];
  const options = values => values.map(value => `<option value="${escape(value)}">${escape(value)}</option>`).join("");
  return shell({
    title: "فلل للإيجار في أريحا بمسابح خاصة | ثرا", path: "villas.html", active: "villas",
    description: "قارن بين فلل الأناقة والهدوء والريف في أريحا حسب عدد الضيوف والغرف والمرافق. استفسر من ثرا عن سعر تاريخك.",
    body: `<section class="public-band">
      <div class="public-wrap">
        <h1>اختر فيلتك في أريحا</h1>
        <p>قارن بين الفلل حسب السعة والغرف والمرافق، واسأل فريق ثرا عن سعر تاريخك.</p>
      </div>
    </section>
    <section class="public-wrap public-catalog" aria-labelledby="catalogTitle">
      <h2 class="public-sr" id="catalogTitle">قائمة الفلل</h2>
      <form class="public-filters" data-villa-filters>
        <label>عدد الضيوف<select name="guests"><option value="">الكل</option>${options(guestCounts)}</select></label>
        <label>غرف النوم<select name="rooms"><option value="">الكل</option>${options([...new Set(villas.map(v => v.rooms))].sort((a,b) => a-b))}</select></label>
        <label>المرافق<select name="feature"><option value="">الكل</option>${options(features)}</select></label>
        <button class="public-btn public-btn-outline" type="reset">مسح الفلاتر</button>
      </form>
      <p class="public-result-count" data-villa-count role="status">عدد الفلل المعروضة ${ar.format(villas.length)}</p>
      <div class="public-card-grid">${villas.map((villa, index) => villaCard(villa, { eager: index === 0 })).join("\n")}</div>
      <div class="public-empty" data-villa-empty hidden>
        <p>ما لقينا فيلا تطابق الاختيارات.</p><button type="button" data-villa-clear class="public-btn public-btn-outline">اعرض كل الفلل</button>
      </div>
    </section>`,
  });
}

function detail(villa) {
  const path = detailsPath(villa);
  const generalMessage = "مرحبًا ثرا، بدي أستفسر عن توفر " + villa.name + " في أريحا.";
  const primaryLink = whatsapp(contacts.bookings.number, generalMessage);
  const alternateLink = whatsapp(contacts.alternate.number, generalMessage);
  const rules = `<ul class="public-inline-notes">
    <li>السعة حتى ${ar.format(villa.capacity)} ضيوف.</li>
    <li>الفريق يؤكد السعر والتوفر وأوقات الدخول والخروج قبل دفع العربون.</li>
    <li><a href="../../terms.html">راجع شروط الحجز والإلغاء</a></li>
  </ul>`;
  return shell({
    title: villa.name + " للإيجار في أريحا | ثرا", description: villa.description, path,
    photo: villa.photos[0].file, active: "villas", level: 2, inquiryHref: "#inquire",
    body: `<article class="public-wrap public-detail" data-villa-slug="${villa.slug}">
      <nav class="public-breadcrumb" aria-label="مسار الصفحة"><a href="../../villas.html" data-back-to-villas>كل الفلل</a><span aria-hidden="true">/</span><span aria-current="page">${escape(villa.name)}</span></nav>
      <div class="public-detail-title">
        <div><p class="public-kicker">أريحا · ${escape(villa.features[0])}</p><h1>${escape(villa.name)}</h1><p>${ar.format(villa.rooms)} غرف نوم · حتى ${ar.format(villa.capacity)} ضيوف</p></div>
        <a href="#inquire" class="public-btn">استفسر عن التوفر <span aria-hidden="true">↙</span></a>
      </div>
      <div class="public-gallery" aria-label="صور من كتالوج ثرا">
        ${villa.photos.map((image,index) => `<a href="../../assets/${image.file}" data-gallery-photo class="public-gallery-tile" aria-label="افتح الصورة ${ar.format(index + 1)} · ${escape(image.alt)}">${photo(image,2,{ eager: index === 0 })}</a>`).join("\n        ")}
      </div>
      <p class="public-photo-note">صور من كتالوج ثرا. اطلب من الفريق تأكيد صور الفيلا ومواصفاتها عند الاستفسار.</p>
      <div class="public-detail-columns">
        <div>
          <section class="public-detail-section" aria-labelledby="villaOverview"><h2 id="villaOverview">عن الفيلا</h2><p>${escape(villa.description)}</p></section>
          <section class="public-detail-section" aria-labelledby="villaFeatures"><h2 id="villaFeatures">المرافق</h2><ul class="public-amenities">${villa.features.map(value => `<li>${escape(value)}</li>`).join("")}</ul></section>
          <section class="public-detail-section" aria-labelledby="villaRules"><h2 id="villaRules">قبل الحجز</h2>${rules}</section>
        </div>
        <section class="public-inquiry" id="inquire" aria-labelledby="villaInquiryTitle">
          <h2 id="villaInquiryTitle">اسأل عن سعر تاريخك</h2>
          <p>حدّد التاريخ وعدد الضيوف وجهّز رسالة للفريق.</p>
          <form data-villa-inquiry data-villa-name="${escape(villa.name)}" data-primary-number="${contacts.bookings.number}" data-alt-number="${contacts.alternate.number}" hidden>
            <div class="public-form-dates">
              <label>تاريخ الزيارة<input type="date" name="arrival" required aria-describedby="inquiryError" /></label>
              <label>تاريخ المغادرة <span>اختياري</span><input type="date" name="departure" aria-describedby="inquiryError" /></label>
            </div>
            <label>عدد الضيوف<input type="number" name="guests" min="1" max="${villa.capacity}" inputmode="numeric" required value="2" aria-describedby="inquiryError" /></label>
            <p class="public-form-error" id="inquiryError" data-inquiry-error role="alert" hidden></p>
            <button class="public-btn" type="submit">جهّز رسالة واتساب</button>
          </form>
          <div class="public-inquiry-result" data-inquiry-result hidden>
            <a class="public-btn" data-inquiry-primary data-track="whatsapp_open" href="${primaryLink}" target="_blank" rel="noopener noreferrer">افتح واتساب للاستفسار <span aria-hidden="true">↖</span></a>
            <button type="button" class="public-btn public-btn-outline" data-inquiry-copy>انسخ الرسالة</button>
            <label data-inquiry-copy-fallback hidden>نص الرسالة<textarea rows="5" readonly></textarea></label>
            <p data-inquiry-copy-status role="status"></p>
          </div>
          <div class="public-inquiry-options">
            <a data-inquiry-direct data-track="whatsapp_open" href="${primaryLink}" target="_blank" rel="noopener noreferrer">تواصل مباشرة مع الحجوزات</a>
            <a data-inquiry-alternate data-track="whatsapp_open" href="${alternateLink}" target="_blank" rel="noopener noreferrer">جهة تواصل بديلة</a>
          </div>
        </section>
      </div>
      <dialog class="public-lightbox" aria-label="معرض صور الكتالوج" data-public-gallery>
        <button class="public-btn public-btn-outline" type="button" data-gallery-close autofocus>إغلاق</button>
        <figure><img data-gallery-image alt="" /><figcaption data-gallery-caption></figcaption></figure>
        <div class="public-gallery-controls"><button type="button" data-gallery-prev class="public-btn public-btn-outline">السابق</button><button type="button" data-gallery-next class="public-btn public-btn-outline">التالي</button></div>
      </dialog>
    </article>`,
  });
}

function notFound() {
  return shell({
    title: "الصفحة غير موجودة | ثرا", description: "ارجع إلى الرئيسية أو تصفّح فلل ثرا في أريحا.",
    path: "404.html", index: false,
    body: `<section class="public-band public-not-found"><div class="public-wrap">
      <h1>الصفحة غير موجودة</h1><p>إذا كنت تدور على فيلا، بتلاقي القائمة وروابطها الحالية هون.</p>
      <div class="public-actions"><a class="public-btn" href="/villas.html">شوف الفلل</a><a class="public-btn public-btn-outline" href="/">الرئيسية</a></div>
    </div></section>`,
  }).replace(/(href|src)="(?=(?:index\.html|villas\.html|contact\.html|about\.html|faq\.html|terms\.html|privacy\.html|style\.css|public-site\.(?:css|js)|script\.js))/g, '$1="/');
}

function replaceSection(html, regex, replacement, name) {
  if (!regex.test(html)) throw new Error("Cannot find " + name);
  return html.replace(regex, () => replacement);
}

async function updateExisting(page) {
  const path = new URL(page.file, root);
  let html = await readFile(path, "utf8");
  if (page.active !== "home" && !html.includes(mobileNavSetup)) {
    html = html.replace(/<head>\s*<meta charset="UTF-8"\s*\/?\s*>/i, opening => opening + `\n    ${mobileNavSetup}`);
  }
  html = replaceSection(html, /<header\b[^>]*>[\s\S]*?<\/header>/i, header(page.active, 0), page.file + " header");
  html = replaceSection(html, /<footer\b[^>]*>[\s\S]*?<\/footer>/i, footer(0), page.file + " footer");
  const seo = `<!-- public:seo -->\n  ${head(page)}\n  <!-- /public:seo -->`;
  if (html.includes("<!-- public:seo -->")) {
    html = replaceSection(html, /<!-- public:seo -->[\s\S]*?<!-- \/public:seo -->/, seo, page.file + " metadata");
  } else {
    html = html.replace(/\s*<(?:meta\s+(?:name="(?:description|theme-color|twitter:[^"]+)"|property="og:[^"]+")|link\s+rel="canonical")[^>]*>/gi, "");
    html = html.replace(/<\/head>/i, `  ${seo}\n  <link rel="stylesheet" href="public-site.css" />\n  <script src="public-site.js" defer></script>\n</head>`);
  }
  html = replaceSection(html, /<title>[\s\S]*?<\/title>/i, "<title>" + escape(page.title) + "</title>", page.file + " title");
  html = html.replace(/<body class="(?!public-site\b)/, '<body class="public-site ');
  if (page.active === "home") {
    const v = featuredVilla;
    html = replaceSection(html, /<!-- public:home-hero-media -->[\s\S]*?<!-- \/public:home-hero-media -->/,
      `<!-- public:home-hero-media -->${homeHeroMedia()}<!-- /public:home-hero-media -->`, "home hero media");
    html = replaceSection(html, /<!-- public:home-explore -->[\s\S]*?<!-- \/public:home-explore -->/,
      `<!-- public:home-explore -->${homeExplore()}<!-- /public:home-explore -->`, "home catalog entry");
    const inquiryLink = whatsapp(contacts.bookings.number, "مرحبًا ثرا، بدي أستفسر عن فلل أريحا.");
    html = replaceSection(html, /<!-- public:home-whatsapp -->[\s\S]*?<!-- \/public:home-whatsapp -->/,
      `<!-- public:home-whatsapp --><a class="home-button home-button-light" href="${inquiryLink}" target="_blank" rel="noopener noreferrer" data-track="whatsapp_open">تواصل مباشرة على واتساب <span aria-hidden="true">↖</span></a><!-- /public:home-whatsapp -->`, "home direct inquiry");
    html = replaceSection(html, /<!-- public:home-gallery -->[\s\S]*?<!-- \/public:home-gallery -->/,
      `<!-- public:home-gallery --><div class="home-gallery-grid">
        ${homeGallery(homeMedia.gallery, () => "")}
      </div><!-- /public:home-gallery -->`, "home gallery");
    const cards = `<!-- public:home-villas -->
      <section class="home-wrap public-home-villas" aria-labelledby="homeVillas">
        <div class="public-section-title">
          <div><h2 id="homeVillas">فلل مختارة في أريحا</h2><p>قارن السعة والغرف قبل ما تختار.</p></div>
          <a class="home-link" href="villas.html">عرض كل الفلل <span aria-hidden="true">←</span></a>
        </div>
        <div class="public-card-grid">${villas.map(villa => villaCard(villa, { home: true })).join("\n")}</div>
      </section>
      <!-- /public:home-villas -->`;
    html = replaceSection(html, /<!-- public:home-villas -->[\s\S]*?<!-- \/public:home-villas -->/, cards, "home catalog");
    html = replaceSection(html, /<!-- public:featured-title -->[\s\S]*?<!-- \/public:featured-title -->/,
      `<!-- public:featured-title --><h3>${escape(v.name)}</h3><!-- /public:featured-title -->`, "featured title");
    html = replaceSection(html, /<!-- public:featured-desc -->[\s\S]*?<!-- \/public:featured-desc -->/,
      `<!-- public:featured-desc --><p class="featured-description">${escape(v.description)}</p><!-- /public:featured-desc -->`, "featured description");
    html = replaceSection(html, /<!-- public:featured-actions -->[\s\S]*?<!-- \/public:featured-actions -->/,
      `<!-- public:featured-actions --><div class="featured-actions" data-villa-slug="${v.slug}"><a href="${detailsPath(v)}" class="home-button" data-track="villa_open">استكشف الفيلا <span aria-hidden="true">↖</span></a><a href="${detailsPath(v)}#inquire" class="home-link">استفسر عن توفرها</a></div><!-- /public:featured-actions -->`, "featured actions");
    html = replaceSection(html, /<!-- public:featured-gallery -->[\s\S]*?<!-- \/public:featured-gallery -->/,
      `<!-- public:featured-gallery --><div class="featured-gallery">
        ${homeGallery(v.photos, image => image === v.photos[0] ? "featured-gallery-main " : "")}
      </div><!-- /public:featured-gallery -->`, "featured pictures");
  }
  await writeFile(path, html);
}

const pages = [
  { file: "index.html", path: "", active: "home", title: "فلل بمسابح خاصة في أريحا | ثرا", description: "تصفّح فلل ثرا في أريحا بمسابح خاصة. قارن بين السعة والمرافق واسأل فريق الحجوزات عن التوفر والسعر." },
  { file: "contact.html", path: "contact.html", active: "owners", title: "خدمات أصحاب الفلل في أريحا | ثرا", description: "التصوير والتسويق وإدارة الاستفسارات والحجوزات لأصحاب الفلل في أريحا. احكيلنا عن فيلتك ونناقش احتياجك." },
  { file: "about.html", path: "about.html", active: "about", title: "من نحن | ثرا لإدارة وتسويق الفلل في أريحا", description: "تعرّف إلى فريق ثرا وطريقة اختيار الفلل والتنسيق بين الضيوف وأصحابها في أريحا." },
  { file: "faq.html", path: "faq.html", title: "الأسئلة الشائعة عن حجز الفلل | ثرا", description: "أجوبة عن التوفر والأسعار والعربون والإلغاء والوصول والإقامة في فلل ثرا بأريحا." },
  { file: "privacy.html", path: "privacy.html", title: "سياسة الخصوصية | ثرا", description: "كيف تتعامل ثرا مع معلومات التواصل والاستفسارات والحجوزات." },
  { file: "terms.html", path: "terms.html", title: "شروط الحجز والإلغاء | ثرا", description: "الشروط والأحكام الخاصة بطلبات حجز الفلل والعربون والإلغاء لدى ثرا." },
];

async function write(path, value) {
  const target = new URL(path, root);
  await mkdir(dirname(fileURLToPath(target)), { recursive: true });
  await writeFile(target, value);
}

await Promise.all([
  ...pages.map(updateExisting),
  write("villas.html", catalog()),
  ...villas.map(villa => write(detailsPath(villa) + "index.html", detail(villa))),
  write("404.html", notFound()),
  write("robots.txt", `User-agent: *\nAllow: /\nSitemap: ${site}/sitemap.xml\n`),
  write("sitemap.xml", `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${[...pages.map(page => page.path), "villas.html", ...villas.map(detailsPath)].map(path => `  <url><loc>${site}/${path}</loc></url>`).join("\n")}\n</urlset>\n`),
]);
