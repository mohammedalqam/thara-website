/* eslint-disable @next/next/no-html-link-for-pages -- R19 native navigation fallback; no mandatory client router or transition. */
import { legalDrafts, type LegalDraftKey } from "@/content/support-preview";
import { SupportShell } from "./support-shell";
import styles from "./support.module.css";

export function LegalPreview({ kind }: { kind: LegalDraftKey }) {
  const draft = legalDrafts[kind];
  return (
    <SupportShell paper current={kind}>
      <div className={`container ${styles.legal}`} data-support-scene={kind === "privacy" ? "P05" : "P06"} data-legal-status={draft.status}>
        <div className={styles.legalIntro}>
          <a href="/" className="text-link">الرئيسية</a>
          <h1>{draft.title}</h1>
          <aside className={styles.noticeBox} aria-label="حالة الوثيقة">
            <strong>مسودة هيكلية غير معتمدة، وليست سياسة نافذة.</strong>
            <p>هذه بنود للمراجعة وليست نصاً قانونياً نهائياً. الإصدار وتاريخ السريان: غير معتمدين.</p>
          </aside>
        </div>
        <div className={styles.legalGrid}>
          <nav className={styles.toc} aria-label="فهرس بنود المراجعة">
            <h2>بنود المراجعة</h2>
            <ol>{draft.sections.map((section) => <li key={section.id}><a href={`#${section.id}`}>{section.title}</a></li>)}</ol>
          </nav>
          <article className={styles.legalBody}>
            {draft.sections.map((section) => (
              <section id={section.id} tabIndex={-1} key={section.id} aria-labelledby={`${section.id}-title`}>
                <h2 id={`${section.id}-title`}>{section.title}</h2>
                <p>{section.pending}</p>
              </section>
            ))}
            <div className={styles.legalActions}>
              <a href="/contact" className="text-link">قنوات التواصل</a>
              <a href={kind === "privacy" ? "/terms" : "/privacy"} className="text-link">{kind === "privacy" ? "مسودة الشروط والأحكام" : "مسودة سياسة الخصوصية"}</a>
            </div>
          </article>
        </div>
      </div>
    </SupportShell>
  );
}
