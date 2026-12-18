import type { Metadata } from "next";
import Link from "next/link";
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
      <a className="skip-link" href="#collection-title">تجاوز إلى المحتوى</a>
      {/* Provisional internal-page header; integration with R12/R19 comes later. */}
      <header className={styles.header}>
        <div className={`container ${styles.headerInner}`}>
          <Link className="wordmark" href="/opening" prefetch={false} aria-label="ثرا، الصفحة الرئيسية">
            ثرا<span lang="en" dir="ltr">THARA</span>
          </Link>
          <nav className={styles.nav} aria-label="تنقل المجموعة">
            <Link href="/opening" prefetch={false}>الرئيسية</Link>
            <a href="#collection-title" aria-current="page">مجموعة الفلل</a>
            <Link href="/owners" prefetch={false}>خدمات الملاك</Link>
          </nav>
          <a className={styles.headerAction} href={inquiryHref} target="_blank" rel="noopener noreferrer">
            استفسر عن الإقامة <Icon name="arrow" />
          </a>
        </div>
      </header>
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
          <footer className={`container ${styles.footer}`}>
            <Link href="/opening" prefetch={false} className="wordmark">ثرا</Link>
            <span>أريحا، فلسطين</span>
            <Link href="/about" prefetch={false} className="text-link">عن ثرا</Link>
            <Link href="/contact" prefetch={false} className="text-link">تواصل معنا</Link>
            <Link href="/opening" prefetch={false} className="text-link">العودة للرئيسية <Icon name="arrow" /></Link>
          </footer>
        </section>
      </main>
      <CollectionMotion />
    </div>
  );
}
