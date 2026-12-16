import type { Metadata } from "next";
import Link from "next/link";
import { Icon } from "@/components/ui/icon";
import { InquiryRecovery } from "@/components/ui/inquiry-recovery";
import { VillaPicture } from "@/components/villa/villa-picture";
import { VillaGallery } from "@/components/villa/villa-gallery";
import { VillaDetailMotion } from "@/components/villa/villa-detail-motion";
import { featuredDetailPreview as detail } from "@/content/villa-detail-preview";
import { collectionPreview, villaInquiryLink } from "@/content/collection-preview";
import { villaPreviewPath } from "@/content/villa-preview-routes";
import styles from "@/components/villa/villa-detail.module.css";

export const metadata: Metadata = {
  title: "الفيلا المميزة | ثرا — معاينة R14",
  description: "معاينة خاصة للتكوين الفني لصفحة الفيلا المميزة. الصور والحقائق مؤقتة.",
  robots: { index: false, follow: false, nocache: true },
};

const inquiry = villaInquiryLink(detail.villa);
const inquiryMessage = new URL(inquiry).searchParams.get("text");
const [titlePrefix, ...titleRest] = detail.villa.name.split(" ");

export default function FeaturedVillaPage() {
  return (
    <div className={styles.page}>
      <a className="skip-link" href="#villa-title">تجاوز إلى المحتوى</a>
      <header className={styles.header}>
        <div className={`container ${styles.headerInner}`}>
          <Link href="/opening" prefetch={false} className="wordmark" aria-label="ثرا، الرئيسية">ثرا<span lang="en">THARA</span></Link>
          <Link href="/villas" prefetch={false} className="text-link">مجموعة الفلل <Icon name="arrow" /></Link>
          <a className="text-link" href="#inquiry">استفسر عن الإقامة <Icon name="arrow" /></a>
        </div>
      </header>
      <main>
        <section data-villa-scene="A01" data-theme="dark" className={styles.hero} aria-labelledby="villa-title">
          <div className={`container ${styles.heroGrid}`}>
            <div className={styles.heroCopy}>
              <p className={styles.chapter}>٠١ / مجموعة ثرا · أريحا</p>
              <h1 id="villa-title" tabIndex={-1}>{titlePrefix}<br /><span>{titleRest.join(" ")}</span></h1>
              <p className={styles.lead}>مساحة لوقتكم الخاص.</p>
              <p className={styles.notice}>معاينة خاصة؛ لا تصف الصور والمواصفات المؤقتة العقار الحقيقي.</p>
              <a href="#inquiry" className="button">استفسر عن الإقامة <Icon name="arrow" /></a>
              <Link href="/villas#collection-featured" prefetch={false} className="text-link">العودة إلى المجموعة <Icon name="arrow" /></Link>
            </div>
            <VillaPicture photo={detail.photos.hero} caption={detail.fixtureNote} priority className={styles.heroPicture} />
          </div>
        </section>

        <section data-villa-scene="A02" className={`container ${styles.chapterSection}`} aria-labelledby="villa-facts">
          <div className={styles.sectionIntro}>
            <p className="eyebrow">الإقامة / ٠٢</p>
            <h2 id="villa-facts">المكان بتفاصيله.</h2>
            <p>تُعتمد سعة الفيلا ومرافقها قبل نشر الصفحة. القيم التالية هي بيانات المعاينة نفسها المستخدمة في H05.</p>
          </div>
          <dl className={styles.facts} aria-label="مواصفات تجريبية غير معتمدة">
            {detail.facts.map((fact) => (
              <div key={fact.label}>
                <dt>{fact.label}</dt>
                <dd><span>{fact.value}</span><small>{fact.unit}</small></dd>
              </div>
            ))}
          </dl>
          <p className={styles.notice}>قيم تجريبية للتصميم فقط، وليست وصفاً للفيلا المميزة.</p>
        </section>

        <section data-villa-scene="A03" className={`container ${styles.story}`} aria-labelledby="villa-story">
          <div className={styles.storyTitle}>
            <p className="eyebrow">من الداخل إلى الخارج / ٠٣</p>
            <h2 id="villa-story">من اتساع المكان،<br />إلى تفاصيله.</h2>
          </div>
          <VillaPicture photo={detail.photos.living} caption={detail.fixtureNote} className={styles.storyWide} />
          <VillaPicture photo={detail.photos.room} caption={detail.fixtureNote} className={styles.storyDetail} />
          <p className={styles.storyText}>تكوين تجريبي للجولة؛ ترتيب المساحات وصورها الفعلية يُعتمدان بعد توثيق الفيلا.</p>
        </section>

        <VillaGallery items={detail.gallery} galleryKey="A04-featured-preview-v1" />

        <section data-villa-scene="A05" className={`container ${styles.amenities}`} aria-labelledby="villa-amenities">
          <VillaPicture photo={detail.photos.water} caption={detail.fixtureNote} />
          <div className={styles.amenitiesCopy}>
            <p className="eyebrow">المساحات / ٠٥</p>
            <h2 id="villa-amenities">ما الذي ينتظركم؟</h2>
            <p>تُستكمل معلومات المرافق من سجل الفيلا المعتمد. يمكنكم سؤال فريق ثرا عن التفاصيل التي تهمكم قبل اختيار الإقامة.</p>
            <ul className={styles.questions}>
              <li>اسألوا عن مساحات الجلوس.</li>
              <li>اسألوا عن تجهيزات الغرف والمرافق.</li>
              <li>اسألوا عن احتياجات إقامتكم الخاصة.</li>
            </ul>
            <a className="text-link" href="#inquiry">ناقشوا احتياجاتكم <Icon name="arrow" /></a>
          </div>
        </section>

        <section data-villa-scene="A06" className={styles.arrival} aria-labelledby="villa-arrival">
          <div className={`container ${styles.arrivalInner}`}>
            <div>
              <p className="eyebrow">قبل الوصول / ٠٦</p>
              <h2 id="villa-arrival">اعرفوا التفاصيل أولاً.</h2>
            </div>
            <div className={styles.arrivalList}>
              <details><summary>مواعيد الوصول والمغادرة</summary><p>استفسروا من ثرا عن المواعيد المناسبة قبل الاتفاق على الإقامة.</p></details>
              <details><summary>قواعد الإقامة</summary><p>تُراجع القواعد والمرافق معكم قبل تأكيد أي اتفاق. لا تُعرض سياسة غير معتمدة.</p></details>
              <details><summary>الموقع</summary><p>أريحا، فلسطين. اطلبوا تفاصيل الموقع من ثرا مباشرة.</p></details>
            </div>
          </div>
        </section>

        <section data-villa-scene="A07" id="inquiry" className={`container ${styles.inquiry}`} aria-labelledby="villa-inquiry">
          <div>
            <p className="eyebrow">بداية الإقامة / ٠٧</p>
            <h2 id="villa-inquiry">إقامتكم،<br />نبدأها بحديث.</h2>
          </div>
          {/* Temporary native handoff; the final shared R09 component must replace this boundary. */}
          <div className={styles.letter}>
            <p className="eyebrow">مراسلات ثرا / الفيلا المميزة</p>
            <p className={styles.letterText}>{inquiryMessage}</p>
            <a href={inquiry} data-detail-inquiry className="button" target="_blank" rel="noopener noreferrer">
              نكمل عبر واتساب <Icon name="arrow" />
            </a>
            <p className={styles.notice}>يفتح واتساب لتراجعوا رسالتكم وترسلوها بأنفسكم. لا إرسال تلقائي أو تأكيد حجز أو سعر مباشر.</p>
            <InquiryRecovery className={styles.notice} />
          </div>
        </section>

        <section data-villa-scene="A08" className={`container ${styles.related}`} aria-labelledby="villa-related">
          <p className="eyebrow">مجموعة ثرا / ٠٨</p>
          <h2 id="villa-related">أماكن أخرى من ثرا.</h2>
          <div className={styles.relatedGrid}>
            {collectionPreview.filter(({ villa }) => villa.key !== "featured").map(({ villa, art, media }) => (
              <Link key={villa.key} href={villaPreviewPath(villa.key)} prefetch={false} className={styles.relatedLink}>
                <span className={styles.relatedImage}>
                  {/* eslint-disable-next-line @next/next/no-img-element -- local preview variant */}
                  <img src={media.mobileSmall} width={480} height={Math.round(480 * art.mobileRatio[1] / art.mobileRatio[0])} loading="lazy" decoding="async" alt={art.alt} />
                </span>
                <span className={styles.relatedLabel}><span>{villa.name}</span><Icon name="arrow" /></span>
                <span className={styles.notice}>{art.caption}</span>
              </Link>
            ))}
          </div>
        </section>

        <section data-villa-scene="A09" data-theme="dark" className={styles.finale} aria-labelledby="villa-finale">
          <div className={`container ${styles.finaleInner}`}>
            <h2 id="villa-finale">هنا، تبدأ<br />حكاية إقامتكم.</h2>
            <div>
              <p>تحدثوا معنا عن الفيلا المميزة.</p>
              <a href={inquiry} data-detail-inquiry className="button" target="_blank" rel="noopener noreferrer">استفسر عن الإقامة <Icon name="arrow" /></a>
              <Link href="/villas" prefetch={false} className="text-link">اكتشفوا المجموعة <Icon name="arrow" /></Link>
            </div>
          </div>
          <footer className={`container ${styles.footer}`}>
            <Link className="wordmark" href="/opening" prefetch={false}>ثرا</Link>
            <span>أريحا، فلسطين</span>
            <Link className="text-link" href="/villas#collection-featured" prefetch={false}>العودة إلى الفلل <Icon name="arrow" /></Link>
          </footer>
        </section>
      </main>
      <VillaDetailMotion />
    </div>
  );
}
