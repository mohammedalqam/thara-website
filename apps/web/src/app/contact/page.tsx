import type { Metadata } from "next";
import Link from "next/link";
import { Icon } from "@/components/ui/icon";
import { InquiryRecovery } from "@/components/ui/inquiry-recovery";
import { contactOptions } from "@/content/support-preview";
import { SupportShell } from "@/components/support/support-shell";
import styles from "@/components/support/support.module.css";

export const metadata: Metadata = {
  title: "تواصل معنا | ثرا — معاينة R17",
  description: "وجهات التواصل مع ثرا للضيوف والملاك.",
  robots: { index: false, follow: false, nocache: true },
};

export default function ContactPage() {
  return (
    <SupportShell current="contact">
      <section className={`container ${styles.contact}`} aria-labelledby="contact-title">
        <div className={styles.copy}>
          <p className="eyebrow">ثرا / مراسلات</p>
          <h1 id="contact-title">كيف نساعدكم؟</h1>
          <p className={styles.lead}>من الاستفسار عن الإقامة إلى الحديث عن تعاون جديد.</p>
          <p>اختاروا وجهة التواصل. يفتح واتساب برسالة يمكنكم مراجعتها وإرسالها بأنفسكم.</p>
          <p className={styles.muted}>لا يتم إرسال البيانات تلقائياً من الموقع، ولا يُؤكد حجز أو اتفاق بمجرد فتح الرابط.</p>
        </div>
        <div className={styles.contactRows}>
          {contactOptions.map((option) => (
            <article key={option.kind} data-contact-lane={option.kind} className={styles.contactRow}>
              <p className="eyebrow">{option.kind === "owner" ? "لأصحاب الفلل" : "للضيوف"}</p>
              <h2>{option.title}</h2>
              <p>{option.description}</p>
              <a data-contact-kind={option.kind} href={option.href} target="_blank" rel="noopener noreferrer" className="text-link"><span>{option.action}</span> <Icon name="arrow" /></a>
            </article>
          ))}
          <p className={styles.muted}>قناة التواصل الحالية: واتساب. تُعتمد تفاصيل التواصل وساعات الرد قبل الإطلاق.</p>
            <InquiryRecovery className={styles.muted} />
          <Link href="/privacy" className="text-link" prefetch={false}>مسودة بنود الخصوصية</Link>
        </div>
      </section>
    </SupportShell>
  );
}
