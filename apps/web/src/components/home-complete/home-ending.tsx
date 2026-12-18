/* eslint-disable @next/next/no-html-link-for-pages -- R19 native navigation fallback; no mandatory client router or transition. */
import Link from "next/link";
/* eslint-disable @next/next/no-img-element -- pre-optimized private original-photo derivatives */
import { integratedHomeHref } from "@/content/home-link-contract";
import { Icon } from "@/components/ui/icon";
import { homeQuestions } from "@/content/home-completion";
import { SiteFooter, SiteLinks } from "@/components/navigation/site-chrome";
import { villaLinks, legalLinks } from "@/content/site-navigation";
import { inquiryHref, whatsappContact } from "@/content/release";
import { CompletionMotion } from "./completion-motion";
import styles from "./home-complete.module.css";
export function HomeEnding() {
  return (
    <>
      <CompletionMotion />
      <section
        id="stay"
        data-home-story="H09"
        className={styles.stay}
        aria-labelledby="stay-title"
      >
        <div className="container">
          <div className={styles.chapter}>
            <span>الإقامة، على مهل</span>
            <span>مساحة لوقتكم</span>
          </div>
          <div className={styles.stayLayout}>
            <h2 id="stay-title">
              ليس كل يومٍ
              <br />
              بحاجة إلى <em>جدول.</em>
            </h2>
            <figure className={styles.stayWide}>
              <img
                src="/preview-media/home-stay-720.webp"
                srcSet="/preview-media/home-stay-720.webp 720w, /preview-media/home-stay-1400.webp 1400w"
                sizes="(min-width:1100px) 65vw, 100vw"
                width="1400"
                height="933"
                alt="مساحة جلوس وطاولة تحت سقف مضاء؛ صورة أصلية مؤقتة من الأصول الحالية."
                loading="lazy"
                decoding="async"
              />
              <figcaption>مساحة للجلوس، وتفاصيل للوقت.</figcaption>
            </figure>
            <div className={styles.stayCopy}>
              <p>
                وقتٌ للجلوس، وللحديث، وللاستمتاع بالمكان على طريقتكم. اختاروا
                الفيلا التي تلائم خططكم.
              </p>
              <a className="text-link" href="#preview-collection">
                استكشفوا إقامتكم <Icon name="arrow" />
              </a>
            </div>
            <figure className={styles.stayDetail} data-home-quiet="16">
              <img
                src="/preview-media/home-stay-detail-400.webp"
                width="400"
                height="533"
                alt="تفصيل منسوجة مطوية تحمل اسم ثرا؛ مادة أصلية مؤقتة."
                loading="lazy"
                decoding="async"
              />
              <figcaption>في التفاصيل، يتغيّر الإيقاع.</figcaption>
            </figure>
          </div>
        </div>
      </section>
      <section
        id="preview-owners"
        data-home-story="H11"
        data-theme="dark"
        className={styles.owners}
        aria-labelledby="owners-title"
      >
        <div className="container">
          <div className={styles.ownerTop}>
            <span>لأصحاب الفلل</span>
            <span>باب آخر، للشراكة</span>
          </div>
          <div className={styles.ownerLayout}>
            <div className={styles.ownerCopy}>
              <p className={styles.eyebrow}>من المكان، إلى حضوره.</p>
              <h2 id="owners-title">
                لفيلتكم حكاية
                <br />
                تستحق أن <span>تُروى.</span>
              </h2>
              <p className={styles.ownerIntro}>
                تسويق الفلل وإدارتها، من ثرا. تعاون يبدأ بفهم فيلتكم، ومناقشة ما
                تحتاجه لتصل إلى ضيوفها.
              </p>
              <a
                className={`button ${styles.ownerAction}`}
                href="/owners" data-home-owner-entry
              >
                <span>لنتحدث عن فيلتكم</span> <Icon name="arrow" />
              </a>
              <a
                className={styles.ownerExplore}
                href={integratedHomeHref("owners") ?? "#owner-services"}
                data-home-destination="owners"
              >
                اكتشف خدمات الملاك <Icon name="arrow" />
              </a>
              <p className={styles.ownerSmall}>
                ناقشوا الخدمات وآلية التعاون مباشرةً مع ثرا.
              </p>
            </div>
            <figure className={styles.ownerImage} data-home-quiet="12">
              <div className={styles.ownerImageInner}>
                <img
                  src="/preview-media/home-owners-640.webp"
                  srcSet="/preview-media/home-owners-640.webp 640w, /preview-media/home-owners-1000.webp 1000w"
                  sizes="(min-width:1100px) 45vw, 100vw"
                  width="1000"
                  height="1250"
                  alt="درج مضاء بين جدارين، صورة معمارية أصلية مؤقتة دون نسبتها لفيلا بعينها."
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <figcaption>من تفاصيل المكان، يبدأ الحديث.</figcaption>
            </figure>
          </div>
          <div className={styles.ownerServices} id="owner-services">
            <div>
              <span>٠١ / التسويق</span>
              <p>للمكان حضور.</p>
            </div>
            <div>
              <span>٠٢ / الإدارة</span>
              <p>وللتعاون تفاصيل.</p>
            </div>
            <a href="/owners#partner">
              ناقشوا آلية التعاون <Icon name="arrow" />
            </a>
          </div>
        </div>
      </section>
      <section
        id="before-stay"
        data-home-story="H13"
        className={styles.questions}
        aria-labelledby="questions-title"
      >
        <div className={`container ${styles.questionsLayout}`}>
          <div>
            <p className={styles.eyebrow}>قبل أن تختاروا</p>
            <h2 id="questions-title">
              صورة أوضح.
              <br /> وحديثٌ مباشر.
            </h2>
            <p className={styles.questionIntro}>
              ما تحتاجون معرفته قبل الخطوة التالية.
            </p>
          </div>
          <div className={styles.answers}>
            {homeQuestions.map((item, i) => (
              <details key={item.question}>
                <summary>
                  <span className={styles.number}>{["٠١", "٠٢", "٠٣"][i]}</span>
                  <span>{item.question}</span>
                  <span className={styles.plus} aria-hidden="true">
                    +
                  </span>
                </summary>
                <p>{item.answer}</p>
              </details>
            ))}
            <a className="text-link" href="#booking">
              ابدؤوا الاستفسار <Icon name="arrow" />
            </a>
          </div>
        </div>
      </section>
      <section
        id="last-light"
        data-home-story="H14"
        data-theme="dark"
        className={styles.closing}
        aria-labelledby="closing-title"
      >
        <div className={styles.closingImage} data-home-closing>
          <div className={styles.closingMedia} data-reveal-media>
            <picture>
              <source
                media="(min-width:900px)"
                srcSet="/preview-media/home-closing-1440.webp"
                width="1440"
                height="720"
              />
              <img
                src="/preview-media/home-closing-mobile-720.webp"
                width="720"
                height="900"
                alt="آخر الضوء فوق سقف معماري ومسبح؛ صورة أصلية مؤقتة من الأصول الحالية."
                loading="lazy"
                decoding="async"
              />
            </picture>
          </div>
        </div>
        <div className={`container ${styles.closingCopy}`}>
          <p className={styles.eyebrow}>ثرا · أريحا · آخر الضوء</p>
          <h2 id="closing-title">
            للمكان
            <br />
            <span>أثرٌ يبقى.</span>
          </h2>
          <div className={styles.closingFoot}>
            <p>اختاروا إقامتكم في أريحا.</p>
            <a className="button" href="#booking">
              نبدأها بحديث <Icon name="arrow" />
            </a>
          </div>
        </div>
      </section>
      <SiteFooter current="home" className={styles.footer}>
        <div className="container">
          <div className={styles.footerGrid}>
            <div className={styles.footerBrand}>
              <a href="/" aria-label="ثرا، العودة إلى البداية">
                ثرا
              </a>
              <p>
                فلل خاصة في أريحا.
                <br />
                بين الضوء والظل.
              </p>
            </div>
            <nav aria-label="روابط الإقامة">
              <p>إقامتكم</p>
              <a href="/villas/preview-featured">الفيلا المميزة</a>
              <a href="/villas">مجموعة الفلل</a>
              <a href="#booking">الاستفسار عن الإقامة</a>
              <SiteLinks links={villaLinks.slice(1)} current="home" />
            </nav>
            <nav aria-label="روابط الملاك والمعلومات">
              <p>نتواصل</p>
              <a href="/owners">لأصحاب الفلل</a>
              <a href="#before-stay">قبل الإقامة</a>
              <a href="/about">عن ثرا</a><Link href="/contact" prefetch={false}>تواصل معنا</Link>
              <SiteLinks links={legalLinks} current="home" />
              <a href={inquiryHref} target="_blank" rel="noopener noreferrer">
                واتساب ثرا
              </a>
              <bdi dir="ltr">{whatsappContact.display}</bdi>
            </nav>
          </div>
          <div className={styles.footerSignature} aria-hidden="true">
            <span>بين الضوء</span>
            <span>والظل.</span>
          </div>
          <div className={styles.footerBottom}>
            <span>ثرا · THARA</span>
            <span>أريحا، فلسطين</span>
            <a href="#opening">إلى البداية ↑</a>
          </div>
        </div>
      </SiteFooter>
    </>
  );
}
