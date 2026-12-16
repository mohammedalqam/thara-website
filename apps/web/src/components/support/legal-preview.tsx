import Link from "next/link";
import { legalDrafts, type LegalDraftKey } from "@/content/support-preview";
import { SupportShell } from "./support-shell";
import styles from "./support.module.css";

export function LegalPreview({ kind }: { kind: LegalDraftKey }) {
  const draft = legalDrafts[kind];
  return (
    <SupportShell paper current={kind}>
      <div className={`container ${styles.legal}`} data-legal-status={draft.status}>
        <div className={styles.legalIntro}>
          <Link href="/opening" prefetch={false} className="text-link">الرئيسية</Link>
          <p className="eyebrow">ثرا / معاينة داخلية</p>
          <h1>{draft.title}</h1>
          <aside className={styles.noticeBox} aria-label="حالة الوثيقة">
            <strong>مسودة هيكلية غير معتمدة، وليست سياسة نافذة.</strong>
            <p>هذه الصفحة تعرض بنود المراجعة المطلوبة. لم تُعتمد صياغة قانونية أو نسخة أو تاريخ سريان بعد.</p>
          </aside>
        </div>
        <div className={styles.legalGrid}>
          <nav className={styles.toc} aria-label="فهرس بنود المراجعة">
            <h2>بنود المراجعة</h2>
            <ol>{draft.sections.map((section) => <li key={section.id}><a href={`#${section.id}`}>{section.title}</a></li>)}</ol>
          </nav>
          <article className={styles.legalBody}>
            {draft.sections.map((section) => (
              <section id={section.id} key={section.id}>
                <h2>{section.title}</h2>
                <p>{section.pending}</p>
              </section>
            ))}
            <Link href="/contact" prefetch={false} className="text-link">قنوات التواصل</Link>
          </article>
        </div>
      </div>
    </SupportShell>
  );
}
