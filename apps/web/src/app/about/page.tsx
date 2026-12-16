import type { Metadata } from "next";
import Link from "next/link";
import { Icon } from "@/components/ui/icon";
import { VillaPicture } from "@/components/villa/villa-picture";
import { ownerMedia, ownerPreview } from "@/content/owners-preview";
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
      <section className={`container ${styles.aboutIntro}`}>
        <div className={styles.copy}>
          <p className="eyebrow">ثرا / أريحا</p>
          <h1>من المكان<br />تبدأ الحكاية.</h1>
          <p className={styles.lead}>ثرا، لتسويق وإدارة الفلل الخاصة في أريحا.</p>
          <p className={styles.muted}>معاينة تعريفية؛ تاريخ الشركة وقصة تأسيسها ونطاق الخدمات التفصيلي قيد الاعتماد.</p>
        </div>
        <VillaPicture photo={ownerMedia.method} caption={ownerPreview.imageNotice} priority />
      </section>
      <section className={`container ${styles.aboutStory}`} aria-labelledby="about-purpose">
        <p className="eyebrow">بين الضيف والمالك</p>
        <h2 id="about-purpose">المكان، ومن يختاره.</h2>
        <div className={styles.aboutPaths}>
          <div><h3>للضيوف</h3><p>تعرّفوا إلى مجموعة الفلل، واستفسروا عن الإقامة التي ترغبون فيها.</p><Link href="/villas" className="text-link" prefetch={false}>اكتشفوا المجموعة <Icon name="arrow" /></Link></div>
          <div><h3>لأصحاب الفلل</h3><p>ابدؤوا حديثاً عن تقديم فيلتكم ونطاق التعاون الممكن.</p><Link href="/owners" className="text-link" prefetch={false}>خدمات الملاك <Icon name="arrow" /></Link></div>
        </div>
      </section>
      <section className={styles.aboutEnd} data-theme="dark">
        <div className={`container ${styles.aboutEndInner}`}>
          <h2>لكل حكاية<br />بداية.</h2>
          <Link href="/contact" className="button" prefetch={false}>تواصلوا معنا <Icon name="arrow" /></Link>
        </div>
      </section>
    </SupportShell>
  );
}
