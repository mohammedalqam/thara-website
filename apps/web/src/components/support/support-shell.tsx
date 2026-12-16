import Link from "next/link";
import type { ReactNode } from "react";
import { Icon } from "@/components/ui/icon";
import styles from "./support.module.css";

export function SupportShell({ children, paper = false, current }: {
  children: ReactNode;
  paper?: boolean;
  current?: "about" | "contact" | "privacy" | "terms";
}) {
  return (
    <div className={`${styles.page} ${paper ? styles.paper : ""}`}>
      <a className="skip-link" href="#support-main">تجاوز إلى المحتوى</a>
      <header className={styles.header}>
        <div className={`container ${styles.headerInner}`}>
          <Link href="/opening" className="wordmark" prefetch={false} aria-label="ثرا، الرئيسية">ثرا</Link>
          <nav aria-label="التنقل" className={styles.nav}>
            <Link href="/villas" prefetch={false}>مجموعة الفلل</Link>
            <Link href="/owners" prefetch={false}>خدمات الملاك</Link>
            <Link href="/contact" prefetch={false} aria-current={current === "contact" ? "page" : undefined}>تواصل معنا</Link>
          </nav>
        </div>
      </header>
      <main id="support-main" tabIndex={-1}>{children}</main>
      <footer className={styles.footer} data-theme="dark">
        <div className={`container ${styles.footerInner}`}>
          <Link href="/opening" className="wordmark" prefetch={false}>ثرا</Link>
          <p>أريحا، فلسطين</p>
          <nav className={styles.footerNav} aria-label="روابط تعريفية">
            <Link href="/about" prefetch={false} aria-current={current === "about" ? "page" : undefined}>عن ثرا</Link>
            <Link href="/contact" prefetch={false} aria-current={current === "contact" ? "page" : undefined}>التواصل</Link>
            <Link href="/privacy" prefetch={false} aria-current={current === "privacy" ? "page" : undefined}>الخصوصية (مسودة)</Link>
            <Link href="/terms" prefetch={false} aria-current={current === "terms" ? "page" : undefined}>الشروط (مسودة)</Link>
          </nav>
          <Link href="/opening" className="text-link" prefetch={false}>العودة للرئيسية <Icon name="arrow" /></Link>
        </div>
      </footer>
    </div>
  );
}
