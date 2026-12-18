import type { Metadata } from "next";
import Link from "next/link";
import { Icon } from "@/components/ui/icon";
import { VillaPicture } from "@/components/villa/villa-picture";
import { ownerRefinementMedia, ownerPreview } from "@/content/owners-preview";
import { AboutMotion } from "@/components/support/about-motion";
import { SupportShell } from "@/components/support/support-shell";
import styles from "@/components/support/support.module.css";

export const metadata: Metadata = {
  title: "عن ثرا | معاينة R17",
  description: "معاينة تعريفية لثرا في أريحا.",
  robots: { index: false, follow: false, nocache: true },
};

export default function AboutPage() {
  return (
    <SupportShell current="about">
      <section data-support-scene="P01-intro" className={`container ${styles.aboutIntro}`} aria-labelledby="about-title">
        <div className={styles.aboutTitle}>
          <p className="eyebrow">ثرا / أريحا</p>
          <h1 id="about-title">ثرا، من المكان<br />تبدأ الحكاية.</h1>
        </div>
        <div className={styles.aboutImage} data-about-motion="image">
          <VillaPicture photo={ownerRefinementMedia.method} caption={ownerPreview.imageNotice} priority compactDesktop responsiveSizes={{desktop:"(min-width: 1440px) 720px, 54vw",mobile:"(min-width: 704px) 45vw, calc(100vw - 40px)"}} />
        </div>
        <div className={styles.aboutStatement}>
          <p className={styles.lead}>ثرا، لتسويق وإدارة الفلل الخاصة في أريحا.</p>
          <p>نعرض مجموعة الفلل، ونفتح باب الاستفسار عن الإقامة، وباب الحديث مع الملاك عن التعاون الممكن.</p>
          <p className={styles.muted} data-about-status="awaiting-approval">معاينة تعريفية؛ قصة تأسيس ثرا وقيمها ونطاق الخدمات التفصيلي قيد الاعتماد.</p>
        </div>
      </section>
      <section data-support-scene="P01-purpose" className={`container ${styles.aboutStory}`} aria-labelledby="about-purpose">
        <p className="eyebrow">بين الضيف والمالك</p>
        <h2 id="about-purpose">المكان، ومن يختاره.</h2>
        <div className={styles.aboutPaths}>
          <div><p className="eyebrow">٠١ / الإقامة</p><h3>للضيوف</h3><p>تعرّفوا إلى مجموعة الفلل، واستفسروا عن الإقامة التي ترغبون فيها.</p><Link href="/villas" className="text-link" prefetch={false}>اكتشفوا المجموعة <Icon name="arrow" /></Link></div>
          <div><p className="eyebrow">٠٢ / التعاون</p><h3>لأصحاب الفلل</h3><p>ابدؤوا حديثاً عن تقديم فيلتكم ونطاق التعاون الممكن.</p><Link href="/owners" className="text-link" prefetch={false}>خدمات الملاك <Icon name="arrow" /></Link></div>
        </div>
      </section>
      <section data-support-scene="P01-close" className={styles.aboutEnd} data-theme="dark">
        <div className={`container ${styles.aboutEndInner}`}>
          <h2>لكل حكاية<br />بداية.</h2>
          <Link href="/contact" className="button" prefetch={false}>تواصلوا معنا <Icon name="arrow" /></Link>
        </div>
      </section>
      <AboutMotion />
    </SupportShell>
  );
}
