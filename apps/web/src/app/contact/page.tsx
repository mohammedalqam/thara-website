import type { Metadata } from "next";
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
      <section data-support-scene="P02" className={`container ${styles.contact}`} aria-labelledby="contact-title">
        <div className={styles.copy}>
          <p className="eyebrow">ثرا / مراسلات</p>
          <h1 id="contact-title">كيف نساعدكم؟</h1>
          <p className={styles.lead}>من الاستفسار عن الإقامة إلى الحديث عن تعاون جديد.</p>
          <p id="contact-handoff-note">اختاروا وجهة التواصل. يفتح واتساب برسالة يمكنكم مراجعتها وإرسالها بأنفسكم؛ فتح الرابط لا يؤكد حجزاً أو اتفاقاً.</p>
          <div className={styles.contactPolicies} aria-label="وثائق قيد المراجعة">
            <a href="/privacy" className="text-link">مسودة الخصوصية</a>
            <a href="/terms" className="text-link">مسودة الشروط</a>
          </div>
        </div>
        <div className={styles.contactRows}>
          {contactOptions.map((option) => (
            <article key={option.kind} data-contact-lane={option.kind} className={styles.contactRow}>
              <p className="eyebrow">{option.kind === "owner" ? "لأصحاب الفلل" : "للضيوف"}</p>
              <h2>{option.title}</h2>
              <p>{option.description}</p>
              <a data-contact-kind={option.kind} href={option.href} target="_blank" rel="noopener noreferrer" aria-describedby="contact-handoff-note" className="text-link"><span>{option.action}</span> <Icon name="arrow" /></a>
            </article>
          ))}
          <div className={styles.contactRecovery}>
            <p>قناة التواصل الحالية: واتساب.</p>
            <InquiryRecovery className={styles.muted} />
            <p className={styles.muted} data-contact-status="awaiting-approval">تأكيد الرقم وساعات الرد مطلوب قبل الإطلاق.</p>
          </div>
        </div>
      </section>
    </SupportShell>
  );
}
