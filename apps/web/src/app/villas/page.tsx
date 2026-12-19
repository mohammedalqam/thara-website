import { SiteHeader, SiteFooter } from "@/components/navigation/site-chrome";
import type { Metadata } from "next";
import { Icon } from "@/components/ui/icon";
import { InquiryRecovery } from "@/components/ui/inquiry-recovery";
import { CollectionMotion } from "@/components/catalog/collection-motion";
import { CollectionVilla } from "@/components/catalog/collection-villa";
import { collectionPreview, villaInquiryLink } from "@/content/collection-preview";
import { inquiryHref } from "@/content/release";
import styles from "@/components/catalog/collection.module.css";

export const metadata: Metadata = {
  title: "مجموعة الفلل | ثرا — معاينة R13",
  description: "معاينة خاصة لفهرس فلل ثرا الأربع في أريحا؛ الصور قيد التحقق.",
  robots: { index: false, follow: false, nocache: true },
};

export default function CollectionPage() {
  return (
    <div className={styles.page}>
      <SiteHeader current={"collection"} skipTo="collection-title" action={{ href: "/contact", label: "استفسر عن الإقامة" }} />
      <main id="collection-main">
        <section data-collection-scene="C01" className={`container ${styles.intro}`} aria-labelledby="collection-title">
          <div className={styles.folio}>
            <span>مجموعة ثرا · أريحا</span>
            <span><bdi>٠٤</bdi> فلل خاصة</span>
          </div>
          <div className={styles.introGrid}>
            <h1 id="collection-title" tabIndex={-1}>لكل مكان<br className={styles.titleBreak} />{" "}<span>إيقاعه.</span></h1>
            <div className={styles.introCopy}>
              <p>أربع فلل خاصة في أريحا، من مجموعة ثرا. اكتشفوا تفاصيل كل فيلا واختاروا ما يناسب إقامتكم.</p>
              <p className={styles.previewNotice}>معاينة خاصة؛ الصور والمواصفات قيد التحقق.</p>
            </div>
          </div>
          <nav aria-label="انتقل إلى إحدى الفلل" className={styles.index}>
            {collectionPreview.map(({ villa, art }) => (
              <a key={villa.key} href={`#${art.anchor}`}>
                <bdi aria-hidden="true">{art.number}</bdi>
                <span>{villa.name}</span>
                <Icon name="arrow" />
              </a>
            ))}
          </nav>
        </section>

        <div className={`container ${styles.collection}`}>
          {collectionPreview.map((entry, index) => (
            <CollectionVilla key={entry.villa.key} entry={entry} priority={index === 0} />
          ))}
        </div>

        <section data-collection-scene="C06" data-theme="dark" className={styles.finale} aria-labelledby="collection-end">
          <div className={`container ${styles.finaleInner}`}>
            <p className="eyebrow">ثرا · مجموعة الفلل</p>
            <h2 id="collection-end">أيُّ مكان أقرب<br />إلى إقامتكم؟</h2>
            <div className={styles.finaleCopy}>
              <p>تواصلوا معنا لنناقش تفاصيل الإقامة والفيلا التي تناسبكم.</p>
              <a className="button" href={villaInquiryLink(collectionPreview[0].villa)} target="_blank" rel="noopener noreferrer">
                <span>استفسر عن الفيلا المميزة</span> <Icon name="arrow" />
              </a>
              <a className="text-link" href={inquiryHref} target="_blank" rel="noopener noreferrer">
                <span>استفسار عام عن المجموعة</span> <Icon name="arrow" />
              </a>
              <InquiryRecovery className={styles.finaleRecovery} />
            </div>
          </div>
          
        </section>
      </main>
      <SiteFooter current={"collection"} />
      <CollectionMotion />
    </div>
  );
}
