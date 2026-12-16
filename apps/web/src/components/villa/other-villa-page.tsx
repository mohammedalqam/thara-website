import Link from "next/link";
import { Icon } from "@/components/ui/icon";
import { InquiryRecovery } from "@/components/ui/inquiry-recovery";
import { VillaPicture } from "./villa-picture";
import { VillaGallery } from "./villa-gallery";
import { OtherVillaMotion } from "./other-villa-motion";
import type { OtherVillaDetail } from "@/content/other-villa-preview";
import { collectionPreview, villaInquiryLink } from "@/content/collection-preview";
import { villaPreviewPath } from "@/content/villa-preview-routes";
import shared from "./villa-detail.module.css";
import styles from "./other-villa.module.css";

export function OtherVillaPage({ detail }: { detail: OtherVillaDetail }) {
  const { villa, art, fixtureNote } = detail;
  const horizon = villa.key === "reef";
  const edge = villa.key === "anaqa";
  const album = villa.key === "hudoo";
  const inquiry = villaInquiryLink(villa);
  const message = new URL(inquiry).searchParams.get("text");
  const scene = (n: number) => art.scenePrefix + String(n).padStart(2, "0");
  const anchor = collectionPreview.find(({ villa: entry }) => entry.key === villa.key)!.art.anchor;
  const chapter = (number: string, label: string) => <p className="eyebrow">{label} / {number}</p>;
  return (
    <div className={`${shared.page} ${styles.page}`} data-villa-detail={villa.key} data-recipe={art.recipe}>
      <a className="skip-link" href="#villa-title">تجاوز إلى المحتوى</a>
      <header className={shared.header}>
        <div className={`container ${shared.headerInner}`}>
          <Link href="/opening" prefetch={false} className="wordmark" aria-label="ثرا، الرئيسية">ثرا<span lang="en">THARA</span></Link>
          <Link href={`/villas#${anchor}`} prefetch={false} className="text-link"><span>مجموعة الفلل</span> <Icon name="arrow" /></Link>
          <a href="#inquiry" className="text-link"><span>{"استفسر عن هذه الفيلا"}</span> <Icon name="arrow" /></a>
        </div>
      </header>
      <main>
        <section data-villa-scene={scene(1)} data-theme={art.recipe === "edge" ? "dark" : undefined} className={styles.hero} aria-labelledby="villa-title">
          <div className={`container ${styles.heroInner}`}>
            <div className={styles.heroCopy}>
              <p className="eyebrow">{art.index} / مجموعة ثرا · أريحا</p>
              <h1 id="villa-title" tabIndex={-1}>{villa.name}</h1>
              <p className={styles.lead}>{art.headline}</p>
              {horizon || album ? (
                <div className={horizon ? styles.horizonActions : styles.albumActions}>
                  <a href="#inquiry" className="button"><span>استفسر عن هذه الفيلا</span> <Icon name="arrow" /></a>
                  <Link href={`/villas#${anchor}`} prefetch={false} className="text-link"><span>العودة إلى المجموعة</span> <Icon name="arrow" /></Link>
                </div>
              ) : (
                <>
                  <a href="#inquiry" className="button"><span>{"استفسر عن هذه الفيلا"}</span> <Icon name="arrow" /></a>
                  <Link href={`/villas#${anchor}`} prefetch={false} className="text-link"><span>العودة إلى المجموعة</span> <Icon name="arrow" /></Link>
                </>
              )}
              <p className={shared.notice}>معاينة خاصة؛ المواصفات قيد الاعتماد.</p>
            </div>
            <div className={styles.heroImage} data-recipe-motion={art.recipe === "album" ? undefined : art.recipe}>
              <VillaPicture photo={detail.hero} caption={edge || album ? "صورة للمعاينة؛ الهوية والحقوق قيد التحقق." : fixtureNote} priority tabletPhoto={horizon ? detail.heroTablet : undefined} fullWidth={horizon} compactDesktop={edge || album} responsiveSizes={edge ? {
                desktop: "min(46svh, 55vw)",
                mobile: "(min-width: 704px) 46vw, (min-width: 600px) calc(100vw - 64px), (max-width: 359px) and (max-height: 740px) min(calc(100vw - 32px), 34svh), (max-height: 740px) min(calc(100vw - 40px), 38svh), calc(100vw - 40px)",
              } : album ? {desktop: "(min-width: 1440px) 737px, 55vw", mobile: "(min-width: 704px) 57vw, calc(100vw - 40px)"} : undefined} />
            </div>
            {art.recipe === "album" && (
              <div className={styles.heroDetail} data-recipe-motion="album">
                <VillaPicture photo={detail.detail} caption="تفصيل للمعاينة؛ هوية العقار قيد التحقق." compactDesktop responsiveSizes={{desktop:"(min-width: 1440px) 411px, 31vw",mobile:"(min-width: 704px) 35vw, 70vw"}} />
              </div>
            )}
          </div>
        </section>
        <section data-villa-scene={scene(2)} className={`container ${styles.factsIntro}`} aria-labelledby="villa-facts">
          <div>
            {chapter("٠٢", "عن الإقامة")}
            <h2 id="villa-facts">الإقامة في أرقام</h2>
          </div>
          <div className={styles.context}>
            <p>{villa.name}، من مجموعة ثرا في أريحا.</p>
            <p>تُستكمل معلومات الإقامة بعد اعتماد سجل الفيلا.</p>
            <a href="#inquiry" className="text-link"><span>استوضحوا المواصفات</span> <Icon name="arrow" /></a>
          </div>
          {album && (
            <dl className={styles.albumFacts} data-hudoo-facts="pending" aria-label="مواصفات فيلا الهدوء قيد الاعتماد">
              {["سعة الإقامة", "غرف النوم", "الحمّامات", "المرافق"].map(label => (
                <div key={label}><dt>{label}</dt><dd>قيد الاعتماد</dd></div>
              ))}
            </dl>
          )}
          {edge && (
            <dl className={styles.edgeFacts} data-anaqa-facts="pending" aria-label="مواصفات فيلا الأناقة قيد الاعتماد">
              {["سعة الإقامة", "غرف النوم", "الحمّامات", "المرافق"].map(label => (
                <div key={label}><dt>{label}</dt><dd>قيد الاعتماد</dd></div>
              ))}
            </dl>
          )}
          {horizon && (
            <dl className={styles.horizonFacts} data-reef-facts="pending" aria-label="مواصفات فيلا الريف قيد الاعتماد">
              {["سعة الإقامة", "غرف النوم", "الحمّامات", "المرافق"].map(label => (
                <div key={label}><dt>{label}</dt><dd>قيد الاعتماد</dd></div>
              ))}
            </dl>
          )}
        </section>
        <section data-villa-scene={scene(3)} className={`container ${styles.story}`} aria-labelledby="villa-story">
          <div className={styles.storyTitle}>
            {chapter("٠٣", "دفتر المكان")}
            <h2 id="villa-story">{art.storyTitle}</h2>
            <p className={shared.notice}>جولة بصرية من الصور المتاحة للمعاينة، وليست توثيقاً معتمداً للفيلا.</p>
          </div>
          {edge ? (
            <>
              <VillaPicture photo={detail.detail} caption={fixtureNote} className={styles.storyDetail} compactDesktop responsiveSizes={{desktop: "(min-width: 1440px) 302px, 23vw", mobile: "(min-width: 704px) 35vw, 70vw"}} />
              <VillaPicture photo={detail.story} caption={fixtureNote} className={styles.storyWide} compactDesktop responsiveSizes={{desktop: "(min-width: 1440px) 737px, 55vw", mobile: "(min-width: 704px) 57vw, calc(100vw - 40px)"}} />
            </>
          ) : album ? (
            <>
              <VillaPicture photo={detail.detail} caption="٠١ / تفصيل من الصور التجريبية." className={`${styles.storyDetail} ${styles.albumMobileDetail}`} compactDesktop responsiveSizes={{desktop:"(min-width: 1440px) 411px, 31vw",mobile:"70vw"}} />
              <VillaPicture photo={detail.story} caption={fixtureNote} className={styles.storyWide} compactDesktop responsiveSizes={{desktop:"(min-width: 1440px) 737px, 55vw",mobile:"(min-width: 704px) 57vw, calc(100vw - 40px)"}} />
            </>
          ) : (
            <>
              <VillaPicture photo={detail.story} caption={fixtureNote} className={styles.storyWide} />
              <VillaPicture photo={detail.detail} caption={fixtureNote} className={styles.storyDetail} />
            </>
          )}
        </section>
        <VillaGallery items={detail.gallery} galleryKey={`${art.scenePrefix}04-${villa.key}-preview-v1`} scene={`${art.scenePrefix}04` as const} fixtureLabel={fixtureNote} />
        <section data-villa-scene={scene(5)} className={`container ${styles.amenities}`} aria-labelledby="villa-amenities">
          <div>
            {chapter("٠٥", "المساحات والمرافق")}
            <h2 id="villa-amenities">المساحات والمرافق</h2>
          </div>
          <div className={styles.context}>
            <p>تحدثوا معنا عن احتياجاتكم قبل اختيار الفيلا. اسألوا عن التفاصيل التي تهم إقامتكم. معلومات المرافق قيد التحقق.</p>
            {edge ? (
              <dl className={styles.edgeAmenities}>
                <div><dt>مساحات الإقامة</dt><dd>استفسروا عن توزيع الغرف ومساحات الجلوس.</dd></div>
                <div><dt>التجهيزات</dt><dd>استوضحوا تجهيزات المكان قبل اختيار الإقامة.</dd></div>
                <div><dt>احتياجات الضيوف</dt><dd>ناقشوا متطلباتكم الخاصة مع فريق ثرا.</dd></div>
              </dl>
            ) : album ? (
              <dl className={styles.albumAmenities}>
                <div><dt>وقت الاجتماع</dt><dd>استوضحوا مساحات الجلوس المناسبة لمجموعتكم.</dd></div>
                <div><dt>وقت الراحة</dt><dd>اسألوا عن الغرف وترتيب الإقامة قبل الاختيار.</dd></div>
                <div><dt>احتياجات الإقامة</dt><dd>ناقشوا التجهيزات المطلوبة وأي احتياجات خاصة.</dd></div>
              </dl>
            ) : (
              <ul className={shared.questions}>
                <li>ترتيب الغرف ومساحات الجلوس</li>
                <li>التجهيزات والمرافق المتوفرة</li>
                <li>الاحتياجات الخاصة بالضيوف</li>
              </ul>
            )}
            <a href="#inquiry" className="text-link"><span>استفسروا عن التفاصيل</span> <Icon name="arrow" /></a>
          </div>
        </section>
        <section data-villa-scene={scene(6)} className={shared.arrival} aria-labelledby="villa-arrival">
          <div className={`container ${shared.arrivalInner}`}>
            <div>{chapter("٠٦", "قبل الوصول")}<h2 id="villa-arrival">قبل الوصول</h2></div>
            <div className={shared.arrivalList}>
              <details><summary>مواعيد الدخول والمغادرة</summary><p>ناقشوا المواعيد المناسبة مع ثرا قبل الاتفاق.</p></details>
              <details><summary>القواعد والتجهيزات</summary><p>تُستكمل المعلومات بعد اعتمادها لكل فيلا. اسألوا عن احتياجاتكم مباشرة.</p></details>
              <details><summary>الموقع</summary><p>أريحا، فلسطين. اطلبوا تفاصيل الموقع من ثرا.</p></details>
            </div>
          </div>
        </section>
        <section data-villa-scene={scene(7)} id="inquiry" className={`container ${shared.inquiry} ${styles.inquiry}`} aria-labelledby="villa-inquiry">
          <div>{chapter("٠٧", "بداية الحديث")}<h2 id="villa-inquiry">استفسروا عن<br />{villa.name}.</h2></div>
          <div className={`${shared.letter} ${styles.letter}`}>
            <p className="eyebrow">مراسلات ثرا / {villa.name}</p>
            <p className={shared.letterText}>{message}</p>
            <a href={inquiry} data-detail-inquiry className="button" target="_blank" rel="noopener noreferrer"><span>نكمل عبر واتساب</span> <Icon name="arrow" /></a>
            <p className={shared.notice}>يفتح واتساب لمراجعة الرسالة وإرسالها بأنفسكم. لا تُجمع بيانات اتصال أو يُؤكد حجز على الموقع.</p>
            <InquiryRecovery className={shared.notice} />
          </div>
        </section>
        <section data-villa-scene={scene(8)} className={`container ${shared.related} ${styles.related}`} aria-labelledby="villa-related">
          {chapter("٠٨", "مجموعة ثرا")}<h2 id="villa-related">فلل أخرى من ثرا</h2>
          <div className={`${shared.relatedGrid} ${styles.relatedGrid}`}>
            {collectionPreview.filter((entry) => entry.villa.key !== villa.key).map((entry) => (
              <Link key={entry.villa.key} href={villaPreviewPath(entry.villa.key)} prefetch={false} className={shared.relatedLink} data-related-villa={entry.villa.key}>
                <span className={shared.relatedImage}>
                  {/* eslint-disable-next-line @next/next/no-img-element -- local private preview */}
                  <img src={entry.media.mobileSmall} width={480} height={Math.round(480 * entry.art.mobileRatio[1] / entry.art.mobileRatio[0])} loading="lazy" decoding="async" alt={entry.art.alt} />
                </span>
                <span className={shared.relatedLabel}><span>{entry.villa.name}</span><Icon name="arrow" /></span>
                <span className={shared.notice}>{entry.art.caption}</span>
              </Link>
            ))}
          </div>
        </section>
        <section data-villa-scene={scene(9)} data-theme="dark" className={shared.finale} aria-labelledby="villa-finale">
          <div className={`container ${shared.finaleInner}`}>
            <h2 id="villa-finale">{horizon ? "اختاروا مكانكم" : edge ? "تعرّفوا إلى المكان" : "خططوا لإقامتكم"}</h2>
            <div>
              <p>تحدثوا معنا عن {villa.name}.</p>
              <a href={inquiry} data-detail-inquiry className="button" target="_blank" rel="noopener noreferrer"><span>{"استفسر عن هذه الفيلا"}</span> <Icon name="arrow" /></a>
              <Link href={`/villas#${anchor}`} prefetch={false} className="text-link"><span>العودة إلى المجموعة</span> <Icon name="arrow" /></Link>
            </div>
          </div>
          <footer className={`container ${shared.footer}`}>
            <Link href="/opening" prefetch={false} className="wordmark">ثرا</Link>
            <span>أريحا، فلسطين</span>
            <Link href="/villas" prefetch={false} className="text-link"><span>مجموعة الفلل</span> <Icon name="arrow" /></Link>
          </footer>
        </section>
      </main>
      <OtherVillaMotion recipe={art.recipe} />
    </div>
  );
}
