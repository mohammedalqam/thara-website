import { mkdir, readFile, writeFile } from "node:fs/promises";
import { dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { contacts, featuredVilla, villas } from "../src/public-villas.js";

const site = "https://thararealestates.com";
const root = new URL("../", import.meta.url);
const asset = "assets/";
const homeMedia = JSON.parse(await readFile(new URL("src/home-media.json", root), "utf8"));
const defaultShare = { image: "share-2027/thara.jpg", alt: homeMedia.heroAlt };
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
const prefixFor = level => level === 2 ? "../../" : level === 1 ? "/" : "";
const homepage = level => prefixFor(level) || "./";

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
    <a class="public-header-contact" href="${inquiryHref}">${active === "owners" ? "طلب تعاون" : "استفسر عن التوفر"} <span aria-hidden="true">↖</span></a>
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
        <a href="https://wa.me/${contacts.bookings.number}" data-track="whatsapp_open" rel="noopener noreferrer">فريق الحجوزات على واتساب</a>
        <a href="${contacts.instagram}" rel="noopener noreferrer">إنستغرام</a>
      </div>
    </div>
  </footer>`;
}

function head({ title, description, path, share = defaultShare, index = true }) {
  const page = site + "/" + path;
  const image = site + "/assets/" + share.image;
  return `<meta name="theme-color" content="#f4efe5" />
  <meta name="description" content="${escape(description)}" />
  ${index ? `<link rel="canonical" href="${page}" />` : '<meta name="robots" content="noindex" />'}
  <meta property="og:locale" content="ar_PS" />
  <meta property="og:type" content="website" />
  <meta property="og:site_name" content="ثرا" />
  <meta property="og:title" content="${escape(title)}" />
  <meta property="og:description" content="${escape(description)}" />
  <meta property="og:image" content="${image}" />
  <meta property="og:image:type" content="image/jpeg" />
  <meta property="og:image:width" content="1200" />
  <meta property="og:image:height" content="630" />
  <meta property="og:image:alt" content="${escape(share.alt)}" />
  <meta property="og:url" content="${page}" />
  <meta name="twitter:card" content="summary_large_image" />`;
}

function structuredData(value) {
  return `<script type="application/ld+json">${JSON.stringify({
    "@context": "https://schema.org", ...value,
  }).replaceAll("<", "\\u003c")}</script>`;
}

function fontPreload(level, name = "noto-naskh-arabic") {
  return `<link rel="preload" href="${prefixFor(level)}assets/home-2027/${name}.woff2" as="font" type="font/woff2" crossorigin />`;
}

function photo(image, level = 0, options = {}) {
  const { eager = false, emptyAlt = false } = options;
  return `<img src="${prefixFor(level) + asset + image.file}" alt="${emptyAlt ? "" : escape(image.alt)}" width="${image.width}" height="${image.height}" ${eager ? 'fetchpriority="high"' : 'loading="lazy" decoding="async"'} />`;
}

const homePhoto = name => {
  const { size: [width, height], alt = "" } = homeMedia.images[name];
  return { file: `home-2027/${name}.webp`, alt, width, height };
};
const guestCounts = Array.from({ length: Math.max(...villas.map(villa => villa.capacity)) }, (_, index) => index + 1);

function homeHeroMedia() {
  const wide = homePhoto("hero-wide");
  const wideSmall = homePhoto("hero-wide-small");
  const mobile = homePhoto("hero-mobile");
  const mobileSmall = homePhoto("hero-mobile-small");
  const mobileMedium = homePhoto("hero-mobile-medium");
  return `<figure class="home-hero-figure">
        <picture>
          <source media="(max-width: 704px)" srcset="${asset + mobileSmall.file} ${mobileSmall.width}w, ${asset + mobileMedium.file} ${mobileMedium.width}w, ${asset + mobile.file} ${mobile.width}w" sizes="(max-width: 360px) calc(100vw - 2rem), calc(100vw - 2.3rem)" width="${mobile.width}" height="${mobile.height}" />
          <img src="${asset + wide.file}" srcset="${asset + wideSmall.file} ${wideSmall.width}w, ${asset + wide.file} ${wide.width}w"
            sizes="(max-width: 1023px) 51vw, (max-width: 1440px) 53vw, 765px"
            alt="${escape(homeMedia.heroAlt)}" width="${wide.width}" height="${wide.height}" fetchpriority="high" />
        </picture>${homeMedia.preview ? '\n        <figcaption>صور تجريبية للمعاينة</figcaption>' : ""}
      </figure>`;
}

function homeExplore() {
  return `<form class="home-explore home-wrap" action="villas.html" method="get" data-catalog-entry>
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
  return photos.map(image => `<a class="home-photo-button ${className(image)}" href="${asset + image.file}" data-gallery-photo aria-label="كبّر الصورة · ${escape(image.alt)}">${photo(image)}</a>`).join("\n        ");
}

function villaCard(villa, { eager = false, catalog = false, level = 0 } = {}) {
  const feature = villa.features.find(item => ["طاولة بلياردو", "جلسات"].includes(item)) ?? villa.features[0];
  const kicker = `<p class="public-kicker">${catalog ? "أريحا · " : ""}${escape(feature)}</p>`;
  const href = prefixFor(level) + detailsPath(villa);
  const name = `<h3><a href="${href}" data-track="villa_open">${escape(villa.name)}</a></h3>`;
  const image = photo(homePhoto(villa.slug), level, { emptyAlt: !catalog, eager });
  const cover = catalog ? `<div class="public-card-image">${image}</div>`
    : `<a class="public-card-image" href="${href}" tabindex="-1" aria-hidden="true" data-track="villa_open">
      ${image}
    </a>`;
  return `<article class="public-villa-card"${catalog ? ` id="villa-${villa.slug}"` : ""} data-villa-slug="${villa.slug}" data-rooms="${villa.rooms}" data-capacity="${villa.capacity}" data-features="${escape(villa.features.join("|"))}">
    ${cover}
    <div class="public-card-content">
      ${(catalog ? [name, kicker] : [kicker, name]).join("\n      ")}
      <p class="public-card-facts">${ar.format(villa.rooms)} غرف نوم <span aria-hidden="true">·</span> حتى ${ar.format(villa.capacity)} ضيوف</p>
    </div>
  </article>`;
}

function shell({ title, description, path, share, schema, active, body, inquiryHref, level = 0, index = true }) {
  const prefix = prefixFor(level);
  const catalogPage = path === "villas.html";
  const detailPage = level === 2;
  const styles = detailPage ? "villa-2027" : catalogPage ? "catalog-2027" : "support-2027";
  const pageClass = detailPage ? "villa-page" : catalogPage ? "catalog-page" : "support-page";
  return `<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>${escape(title)}</title>
  ${head({ title, description, path, share, index })}${schema ? "\n  " + structuredData(schema) : ""}
  ${fontPreload(level)}
  <link rel="stylesheet" href="${prefix}public-2027.css" />
  <link rel="stylesheet" href="${prefix}${styles}.css" />${detailPage ? '\n  <link rel="stylesheet" href="../../inquiry-2027.css" />' : ""}
  <script src="${prefix}public-site.js" defer></script>${catalogPage ? '\n  <script src="catalog.js" defer></script>' : ""}${detailPage ? '\n  <script src="../../inquiry.js" defer></script>' : ""}
</head>
<body class="public-site ${pageClass}">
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
  const options = values => values.map(value => `<option value="${escape(value)}">${typeof value === "number" ? ar.format(value) : escape(value)}</option>`).join("");
  return shell({
    title: "فلل للإيجار في أريحا بمسابح خاصة | ثرا", path: "villas.html", active: "villas",
    description: "قارن بين فلل الأناقة والهدوء والريف في أريحا حسب عدد الضيوف والغرف والمرافق. استفسر من ثرا عن سعر تاريخك.",
    inquiryHref: "#catalogHelp",
    body: `<section class="catalog-intro" aria-labelledby="catalogHeading">
      <div class="public-wrap">
        <h1 id="catalogHeading">فلل في أريحا</h1>
        <p>قارن الفلل حسب عدد الضيوف وغرف النوم والمرافق.</p>
      </div>
    </section>
    <section class="public-wrap catalog-results" aria-labelledby="catalogTitle">
      <h2 class="public-sr" id="catalogTitle">قائمة الفلل</h2>
      <div class="catalog-filter-tools" data-catalog-tools hidden>
        <div data-catalog-inline>
          <form class="catalog-filters" data-villa-filters action="villas.html" method="get" aria-label="فلترة الفلل">
            <label>عدد الضيوف<select name="guests"><option value="">أي عدد</option>${options(guestCounts)}</select></label>
            <label>غرف النوم<select name="rooms"><option value="">أي عدد</option>${options([...new Set(villas.map(v => v.rooms))].sort((a,b) => a-b))}</select></label>
            <label>المرافق<select name="feature"><option value="">كل المرافق</option>${options(features)}</select></label>
            <div class="catalog-filter-actions">
              <button class="public-action catalog-outline" type="reset">مسح الفلاتر</button>
              <button class="public-action catalog-apply" type="submit">اعرض النتائج</button>
            </div>
          </form>
        </div>
      </div>
      <div class="catalog-result-bar">
        <p data-villa-count role="status" aria-atomic="true" tabindex="-1">عدد الفلل المعروضة ${ar.format(villas.length)}</p>
        <button class="public-action catalog-outline" type="button" data-catalog-open aria-haspopup="dialog" aria-controls="catalogDialog" hidden>الفلاتر <span data-catalog-active-count hidden></span></button>
      </div>
      <div class="catalog-active" data-catalog-active role="group" aria-label="الفلاتر المطبقة" hidden></div>
      ${homeMedia.preview ? '<p class="catalog-media-note">الصور تجريبية للمعاينة</p>' : ""}
      <div class="public-card-grid">${villas.map((villa, index) => villaCard(villa, { eager: index === 0, catalog: true })).join("\n")}</div>
      <div class="catalog-empty" data-villa-empty hidden>
        <h3>ما لقينا فيلا بتطابق اختياراتك</h3>
        <p>جرّب توسيع البحث حتى تشوف خيارات أكثر.</p>
        <div class="catalog-empty-actions">
          <button type="button" data-catalog-relax class="public-action" hidden></button>
          <button type="button" data-villa-clear class="public-action catalog-outline">مسح كل الفلاتر</button>
        </div>
      </div>
      <dialog class="catalog-dialog" id="catalogDialog" aria-labelledby="catalogDialogTitle">
        <div class="catalog-dialog-heading">
          <h2 id="catalogDialogTitle">فلترة الفلل</h2>
          <button type="button" class="public-action catalog-outline" data-catalog-close aria-label="إغلاق الفلاتر">إغلاق</button>
        </div>
        <div data-catalog-dialog-form></div>
      </dialog>
    </section>
    <section class="catalog-help public-wrap" id="catalogHelp" aria-labelledby="catalogHelpTitle">
      <div>
        <h2 id="catalogHelpTitle">بدك مساعدة تختار؟</h2>
        <p>احكيلنا عن موعدك وعدد الضيوف، وفريق ثرا بيساعدك تستفسر عن التوفر والسعر.</p>
      </div>
      <a class="public-action" href="${whatsapp(contacts.bookings.number, "مرحبًا ثرا، بدي مساعدة باختيار فيلا في أريحا.")}" target="_blank" rel="noopener noreferrer" data-track="whatsapp_open">استفسر على واتساب <span aria-hidden="true">↖</span></a>
    </section>`,
  });
}

function villaGallery(villa) {
  const prefix = "../../assets/";
  const tiles = villa.photos.map((image, index) => {
    const stem = image.file.replace(/\.[^.]+$/, "");
    const preview = "villas-2027/" + stem + "-preview.webp";
    const imageMarkup = photo({ ...image, file: preview, width: 640, height: 480 }, 2, { eager: index === 0 });
    const media = index === 0 ? `<picture>
          <source media="(min-width: 705px)" srcset="${prefix}villas-2027/${stem}-wide.webp" width="1120" height="700" />
          ${imageMarkup}
        </picture>` : imageMarkup;
    return `<a href="${prefix + image.file}" data-gallery-photo class="villa-gallery-tile" aria-label="كبّر الصورة · ${escape(image.alt)}">${media}</a>`;
  });
  return `<figure class="villa-gallery" aria-label="صور ${escape(villa.name)}">
      <div class="villa-gallery-grid">
        ${tiles.join("\n        ")}
      </div>
      <figcaption class="villa-gallery-info">
        ${homeMedia.preview ? '<span>الصور تجريبية للمعاينة</span>' : ""}
        <button type="button" class="public-action villa-outline" data-gallery-open hidden>عرض الصور (${ar.format(tiles.length)})</button>
      </figcaption>
    </figure>`;
}

const bookingPhone = "tel:+" + contacts.bookings.number;
const inquiryPolicy = prefix => `<p class="inquiry-policy">فريق ثرا بيراجع التوفر وبيحدّد السعر الإجمالي حسب التواريخ. <a href="${prefix}terms.html#booking">شروط الحجز والإلغاء</a> · <a href="${prefix}privacy.html#whatsapp">خصوصية الاستفسار</a></p>`;

function galleryDialog(title) {
  return `<dialog class="public-lightbox" aria-labelledby="galleryTitle" data-public-gallery>
        <div class="public-lightbox-heading">
          <h2 id="galleryTitle">${escape(title)}</h2>
          <button class="public-action public-lightbox-button" type="button" data-gallery-close autofocus>إغلاق <span aria-hidden="true">×</span></button>
        </div>
        <figure>
          <div class="public-lightbox-stage" data-gallery-stage>
            <img data-gallery-image alt="" hidden />
            <p data-gallery-error hidden>الصورة مش متوفرة حاليًا. بتقدر تشوف الصور الثانية.</p>
          </div>
          <figcaption data-gallery-caption aria-live="polite" aria-atomic="true"></figcaption>
        </figure>
        <div class="public-lightbox-controls">
          <button type="button" data-gallery-prev class="public-action public-lightbox-button"><span aria-hidden="true">→</span> السابقة</button>
          <button type="button" data-gallery-next class="public-action public-lightbox-button">التالية <span aria-hidden="true">←</span></button>
        </div>
      </dialog>`;
}

function inquiryPreview(id, recipients) {
  return `<section class="inquiry-preview" id="${id}" data-inquiry-result aria-labelledby="${id}Title" hidden>
      <h3 id="${id}Title" tabindex="-1" data-inquiry-focus>معاينة رسالة الاستفسار</h3>
      <label>نص الرسالة<textarea dir="rtl" rows="6" data-inquiry-message readonly></textarea></label>
      <div class="inquiry-actions">
        <button type="button" class="public-action inquiry-outline" data-inquiry-copy>انسخ الرسالة</button>
        <button type="button" class="public-action inquiry-outline" data-inquiry-edit>عدّل التفاصيل</button>
      </div>
      <p class="inquiry-status" role="status" data-inquiry-copy-status></p>
      <p class="inquiry-note">اختار جهة التواصل وافتح واتساب. الإرسال من عندك.</p>
      <div class="inquiry-actions" data-inquiry-channels>
        <template>
          ${recipients.map((contact, index) => `<a class="public-action${index ? " inquiry-outline" : ""}"${index ? "" : " data-inquiry-primary"} data-track="whatsapp_open" data-whatsapp-number="${contact.number}" target="_blank" rel="noopener noreferrer">واتساب مع ${escape(contact.name)} <span aria-hidden="true">↖</span></a>`).join("\n          ")}
        </template>
      </div>
      <div aria-live="polite">
        <p class="inquiry-note inquiry-handoff" data-inquiry-handoff hidden>إذا واتساب ما فتح، انسخ الرسالة أو <a href="${bookingPhone}">اتصل بفريق ثرا</a>.</p>
      </div>
    </section>`;
}

function homeInquiry() {
  return `<form class="home-inquiry-form" id="homeInquiryForm" data-guest-inquiry hidden>
          <label>الفيلا (اختياري)
            <select name="villa" id="homeInquiryVilla">
              <option value="">أي فيلا تناسبني</option>
              ${villas.map(villa => `<option value="${villa.slug}" data-capacity="${villa.capacity}">${escape(villa.name)}</option>`).join("\n              ")}
            </select>
          </label>
          <div class="home-inquiry-row">
            <label>تاريخ الزيارة<input id="homeInquiryDate" name="arrival" dir="ltr" type="date" required /></label>
            <label>تاريخ المغادرة (اختياري)<input id="homeInquiryDeparture" name="departure" dir="ltr" type="date" /></label>
          </div>
          <div class="home-inquiry-row">
            <label><span>عدد الضيوف <span class="inquiry-note" data-inquiry-capacity-label hidden></span></span>
              <input id="homeInquiryGuests" name="guests" dir="ltr" type="text" inputmode="numeric" required placeholder="٨" />
            </label>
            <label>غرف النوم المفضلة (اختياري)
              <select id="homeInquiryRooms" name="rooms">
                <option value="">مش محدد</option>
                ${[...new Set(villas.map(villa => villa.rooms))].sort((a, b) => a - b).map(rooms => `<option value="${rooms} غرف">${ar.format(rooms)} غرف</option>`).join("\n                ")}
              </select>
            </label>
          </div>
          <label>الاسم (اختياري)<input id="homeInquiryName" name="guestName" dir="auto" type="text" autocomplete="name" maxlength="100" /></label>
          <label>ملاحظات (اختياري)<textarea id="homeInquiryNotes" name="notes" dir="auto" maxlength="500" placeholder="أي تفاصيل تساعدنا نقترح عليك فيلا مناسبة"></textarea></label>
          <p class="inquiry-error" id="homeInquiryError" data-inquiry-error role="alert" hidden></p>
          ${inquiryPolicy("")}
          <button class="home-inquiry-submit" type="submit">جهّز رسالة واتساب</button>
          ${inquiryPreview("homeInquiryContacts", [contacts.bookings, contacts.alternate, contacts.support])}
        </form>`;
}

function detail(villa) {
  const path = detailsPath(villa);
  const name = escape(villa.name);
  const generalMessage = "مرحبًا ثرا، بدي أستفسر عن توفر " + villa.name + " في أريحا.";
  const primaryLink = whatsapp(contacts.bookings.number, generalMessage);
  const alternateLink = whatsapp(contacts.alternate.number, generalMessage);
  const related = villa.features.includes("مسبح خاص") ?
    villas.filter(other => other.slug !== villa.slug && other.features.includes("مسبح خاص")) : [];

  return shell({
    title: villa.name + " للإيجار في أريحا | ثرا", description: villa.description, path,
    share: { image: "share-2027/" + villa.slug + ".jpg", alt: villa.photos[0].alt },
    schema: {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "كل الفلل", item: site + "/villas.html" },
        { "@type": "ListItem", position: 2, name: villa.name, item: site + "/" + path },
      ],
    },
    active: "villas", level: 2, inquiryHref: "#inquire",
    body: `<article class="public-wrap public-detail" data-villa-slug="${villa.slug}">
      <nav class="villa-breadcrumb" aria-label="مسار الصفحة">
        <a href="../../villas.html" data-back-to-villas><span aria-hidden="true">→</span> كل الفلل</a>
        <span aria-hidden="true">/</span><span aria-current="page">${name}</span>
      </nav>
      <header class="villa-heading">
        <div>
          <p class="public-kicker">أريحا، فلسطين</p>
          <h1>${name}</h1>
          <ul class="villa-facts" aria-label="السعة والغرف والمرافق">
            <li>حتى ${ar.format(villa.capacity)} ضيوف</li>
            <li>${ar.format(villa.rooms)} غرف نوم</li>
            <li>${escape(villa.features[0])}</li>
          </ul>
        </div>
        <a href="#inquire" class="public-action" data-villa-heading-action>استفسر عن التوفر <span aria-hidden="true">↙</span></a>
      </header>

      ${villaGallery(villa)}

      <div class="villa-layout">
        <div>
          <section class="villa-section" aria-labelledby="villaOverview">
            <h2 id="villaOverview">عن الفيلا</h2>
            <p>${escape(villa.description)}</p>
          </section>
          <section class="villa-section" aria-labelledby="villaFeatures">
            <h2 id="villaFeatures">المرافق</h2>
            <ul class="villa-amenities">${villa.features.map(value => `<li>${escape(value)}</li>`).join("")}</ul>
          </section>
          <section class="villa-section" aria-labelledby="villaRules">
            <h2 id="villaRules">قبل الحجز</h2>
            <p>اسأل فريق ثرا عن قواعد الفيلا وأوقات الدخول والخروج وشروط استخدام المسبح. الفريق بيوضّح السعر والتوفر قبل دفع العربون.</p>
            <div class="villa-links"><a class="public-link" href="../../terms.html#booking">شروط الحجز والإلغاء</a><a class="public-link" href="../../faq.html#stay">أسئلة الإقامة</a></div>
          </section>
          <section class="villa-section" aria-labelledby="villaLocation">
            <h2 id="villaLocation">الموقع والوصول</h2>
            <p>الفيلا في أريحا. اطلب تفاصيل الطريق ونقطة الوصول من الفريق عند الاستفسار.</p>
          </section>
          <details class="villa-share" data-villa-share>
            <summary>مشاركة رابط الفيلا</summary>
            <div class="villa-share-controls">
              <label>رابط الفيلا <input dir="ltr" type="url" value="${site}/${path}" readonly /></label>
              <button class="public-action villa-outline" type="button" data-villa-copy-link hidden>انسخ الرابط</button>
            </div>
            <p class="villa-status" role="status" data-villa-share-status></p>
          </details>
        </div>

        <section class="villa-inquiry" id="inquire" data-inquiry-region aria-labelledby="villaInquiryTitle">
          <h2 id="villaInquiryTitle">استفسر عن التوفر والسعر</h2>
          <p>حدّد موعد الزيارة وعدد الضيوف، وجهّز رسالة لفريق ثرا.</p>
          <form data-guest-inquiry data-villa-inquiry data-villa-name="${name}" data-capacity="${villa.capacity}" hidden>
            <div class="villa-form-dates">
              <label>تاريخ الزيارة<input type="date" name="arrival" dir="ltr" required /></label>
              <label>تاريخ المغادرة (اختياري)<input type="date" name="departure" dir="ltr" /></label>
            </div>
            <label><span>عدد الضيوف · <span class="villa-field-hint">حتى ${ar.format(villa.capacity)}</span></span><input type="text" name="guests" dir="ltr" inputmode="numeric" required value="2" /></label>
            <p class="inquiry-error" id="inquiryError" data-inquiry-error role="alert" hidden></p>
            ${inquiryPolicy("../../")}
            <button class="public-action" type="submit">جهّز رسالة واتساب</button>
          </form>
          ${inquiryPreview("villaInquiryPreview", [contacts.bookings, contacts.alternate])}
          <div class="villa-inquiry-links">
            <a class="public-link" data-inquiry-direct data-track="whatsapp_open" href="${primaryLink}" target="_blank" rel="noopener noreferrer">تواصل مباشرة مع الحجوزات</a>
            <a class="public-link" data-inquiry-alternate data-track="whatsapp_open" href="${alternateLink}" target="_blank" rel="noopener noreferrer">جهة تواصل بديلة</a>
            <a class="public-link" href="${bookingPhone}">اتصل بفريق ثرا</a>
          </div>
        </section>
      </div>

      ${related.length ? `<section class="villa-related" aria-labelledby="villaRelated">
        <div class="villa-related-heading">
          <h2 id="villaRelated">فلل أخرى بمسبح خاص</h2>
          <a class="public-link" href="../../villas.html">كل فلل أريحا <span aria-hidden="true">←</span></a>
        </div>
        <div class="public-card-grid">${related.map(other => villaCard(other, { level: 2 })).join("\n")}</div>
      </section>` : ""}

      <aside class="villa-mobile-action" aria-label="استفسار عن ${name}" data-villa-mobile-action hidden>
        <span>${name}</span>
        <a href="#inquire" class="public-action" data-villa-jump>استفسر عن التوفر <span aria-hidden="true">↙</span></a>
      </aside>

      ${galleryDialog("صور " + villa.name)}
    </article>`,
  });
}

function notFound() {
  return shell({
    title: "الصفحة غير موجودة | ثرا", description: "ارجع إلى الرئيسية أو تصفّح فلل ثرا في أريحا.",
    path: "404.html", index: false, level: 1,
    body: `<section class="support-hero support-not-found">
      <div class="public-wrap support-hero-copy">
        <h1>الصفحة غير موجودة</h1>
        <p>افتح كتالوج الفلل أو ارجع للرئيسية للعثور على الصفحة المطلوبة.</p>
        <div class="support-actions">
          <a class="public-action" href="/villas.html">تصفّح الفلل <span aria-hidden="true">←</span></a>
          <a class="public-link" href="/">الرئيسية</a>
          <a class="public-link" href="/faq.html">الأسئلة الشائعة</a>
        </div>
      </div>
    </section>`,
  });
}

function replaceSection(html, regex, replacement, name) {
  if (!regex.test(html)) throw new Error("Cannot find " + name);
  return html.replace(regex, () => replacement);
}

async function updateExisting(page) {
  const path = new URL(page.file, root);
  let html = await readFile(path, "utf8");
  html = replaceSection(html, /<header\b[^>]*>[\s\S]*?<\/header>/i, header(page.active, 0, page.active === "owners" ? "#owners-form" : undefined), page.file + " header");
  html = replaceSection(html, /<footer\b[^>]*>[\s\S]*?<\/footer>/i, footer(0), page.file + " footer");
  const seo = `<!-- public:seo -->\n  ${head(page)}${page.schema ? "\n  " + structuredData(page.schema) : ""}\n  ${fontPreload(0, page.font)}\n  <!-- /public:seo -->`;
  if (html.includes("<!-- public:seo -->")) {
    html = replaceSection(html, /<!-- public:seo -->[\s\S]*?<!-- \/public:seo -->/, seo, page.file + " metadata");
  } else {
    html = html.replace(/\s*<(?:meta\s+(?:name="(?:description|theme-color|twitter:[^"]+)"|property="og:[^"]+")|link\s+rel="canonical")[^>]*>/gi, "");
    html = html.replace(/<\/head>/i, `  ${seo}\n  <link rel="stylesheet" href="public-site.css" />\n  <script src="public-site.js" defer></script>\n</head>`);
  }
  html = replaceSection(html, /<title>[\s\S]*?<\/title>/i, "<title>" + escape(page.title) + "</title>", page.file + " title");
  html = html.replace(/<body class="(?!public-site\b)/, '<body class="public-site ');
  if (page.file === "faq.html") {
    const photoNote = homeMedia.preview
      ? "صور المعاينة موسومة في صفحات الفلل. اسأل الفريق عن صور الفيلا والمرافق اللي بدك تتأكد منها قبل تثبيت الحجز."
      : "شوف الصور المرفقة بصفحة الفيلا واسأل فريق ثرا عن أي تفصيل مهم إلك قبل تثبيت الحجز.";
    html = replaceSection(html, /<!-- public:faq-photo-note -->[\s\S]*?<!-- \/public:faq-photo-note -->/,
      `<!-- public:faq-photo-note -->${photoNote}<!-- /public:faq-photo-note -->`, "FAQ photo note");
  }
  if (page.active === "home") {
    const v = featuredVilla;
    html = replaceSection(html, /<!-- public:home-hero-media -->[\s\S]*?<!-- \/public:home-hero-media -->/,
      `<!-- public:home-hero-media -->${homeHeroMedia()}<!-- /public:home-hero-media -->`, "home hero media");
    html = replaceSection(html, /<!-- public:home-explore -->[\s\S]*?<!-- \/public:home-explore -->/,
      `<!-- public:home-explore -->${homeExplore()}<!-- /public:home-explore -->`, "home catalog entry");
    const inquiryLink = whatsapp(contacts.bookings.number, "مرحبًا ثرا، بدي أستفسر عن فلل أريحا.");
    html = replaceSection(html, /<!-- public:home-whatsapp -->[\s\S]*?<!-- \/public:home-whatsapp -->/,
      `<!-- public:home-whatsapp --><a class="home-button home-button-light" href="${inquiryLink}" target="_blank" rel="noopener noreferrer" data-track="whatsapp_open">تواصل مباشرة على واتساب <span aria-hidden="true">↖</span></a>
            <a class="home-link" href="${bookingPhone}">اتصل بفريق ثرا</a><!-- /public:home-whatsapp -->`, "home direct inquiry");
    html = replaceSection(html, /<!-- public:home-inquiry -->[\s\S]*?<!-- \/public:home-inquiry -->/,
      `<!-- public:home-inquiry -->${homeInquiry()}<!-- /public:home-inquiry -->`, "home inquiry");
    html = replaceSection(html, /<!-- public:home-gallery -->[\s\S]*?<!-- \/public:home-gallery -->/,
      `<!-- public:home-gallery --><div class="home-gallery-grid">
        ${homeGallery(homeMedia.gallery, () => "")}
      </div><!-- /public:home-gallery -->`, "home gallery");
    html = replaceSection(html, /<!-- public:home-dialog -->[\s\S]*?<!-- \/public:home-dialog -->/,
      `<!-- public:home-dialog -->${galleryDialog("معرض صور ثرا")}<!-- /public:home-dialog -->`, "home gallery dialog");
    const cards = `<!-- public:home-villas -->
      <section class="home-wrap public-home-villas" aria-labelledby="homeVillas">
        <div class="public-section-title">
          <div><h2 id="homeVillas">فلل مختارة في أريحا</h2><p>قارن السعة والغرف قبل ما تختار.</p></div>
          <a class="home-link" href="villas.html">عرض كل الفلل <span aria-hidden="true">←</span></a>
        </div>
        <div class="public-card-grid">${villas.map(villa => villaCard(villa)).join("\n")}</div>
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
  {
    file: "index.html", path: "", active: "home",
    title: "فلل بمسابح خاصة في أريحا | ثرا",
    description: "تصفّح فلل ثرا في أريحا بمسابح خاصة. قارن بين السعة والمرافق واسأل فريق الحجوزات عن التوفر والسعر.",
    schema: {
      "@graph": [
        { "@type": "Organization", "@id": site + "/#organization", name: "ثرا", alternateName: "THARA Real Estates",
          url: site + "/", logo: site + "/assets/logo.jpeg", sameAs: [contacts.instagram] },
        { "@type": "WebSite", "@id": site + "/#website", name: "ثرا", url: site + "/", inLanguage: "ar",
          publisher: { "@id": site + "/#organization" } },
      ],
    },
  },
  { file: "contact.html", path: "contact.html", active: "owners", title: "خدمات أصحاب الفلل في أريحا | ثرا", description: "التصوير والتسويق وإدارة الاستفسارات والحجوزات لأصحاب الفلل في أريحا. احكيلنا عن فيلتك ونناقش احتياجك." },
  { file: "about.html", path: "about.html", active: "about", title: "من نحن | ثرا لإدارة وتسويق الفلل في أريحا", description: "تعرّف إلى فريق ثرا وطريقة اختيار الفلل والتنسيق بين الضيوف وأصحابها في أريحا." },
  { file: "faq.html", path: "faq.html", font: "noto-sans-arabic", title: "الأسئلة الشائعة عن حجز الفلل | ثرا", description: "أجوبة عن التوفر والأسعار والعربون والإلغاء والوصول والإقامة في فلل ثرا بأريحا." },
  { file: "privacy.html", path: "privacy.html", font: "noto-sans-arabic", title: "سياسة الخصوصية | ثرا", description: "كيف تتعامل ثرا مع معلومات التواصل والاستفسارات والحجوزات." },
  { file: "terms.html", path: "terms.html", font: "noto-sans-arabic", title: "شروط الحجز والإلغاء | ثرا", description: "الشروط والأحكام الخاصة بطلبات حجز الفلل والعربون والإلغاء لدى ثرا." },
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
