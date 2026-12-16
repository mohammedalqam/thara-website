import Link from "next/link";
import { Icon } from "@/components/ui/icon";
import styles from "./site-chrome.module.css";

export type SiteSection = "collection" | "owners" | "about" | "contact" | "privacy" | "terms";
type Action = { href: string; label: string; external?: boolean };
const navigation = [
  { section: "collection", href: "/villas", label: "مجموعة الفلل" },
  { section: "owners", href: "/owners", label: "خدمات الملاك" },
  { section: "contact", href: "/contact", label: "تواصل معنا" },
] as const;
const supporting = [
  { section: "about", href: "/about", label: "عن ثرا" },
  { section: "privacy", href: "/privacy", label: "الخصوصية (مسودة)" },
  { section: "terms", href: "/terms", label: "الشروط (مسودة)" },
] as const;

/** Native links only. Never intercept modifier keys, Back, hashes or external destinations. */
export function SiteHeader({ current, action, skipTo = "main-content" }: {
  current?: SiteSection;
  action?: Action;
  skipTo?: string;
}) {
  return (
    <>
      <a className="skip-link" href={`#${skipTo}`}>تجاوز إلى المحتوى</a>
      <header className={styles.header} data-site-header>
        <div className={`container ${styles.headerInner}`}>
          <Link href="/opening" prefetch={false} className="wordmark" aria-label="ثرا، الرئيسية">ثرا<span lang="en" dir="ltr">THARA</span></Link>
          <nav className={styles.nav} aria-label="القائمة الرئيسية">
            {navigation.map((item) => (
              <Link key={item.section} href={item.href} prefetch={false} aria-current={current === item.section ? "page" : undefined}>{item.label}</Link>
            ))}
          </nav>
          {action && (
            <a className={`text-link ${styles.action}`} href={action.href}
              target={action.external ? "_blank" : undefined}
              rel={action.external ? "noopener noreferrer" : undefined}>
              <span>{action.label}</span><Icon name="arrow" />
            </a>
          )}
        </div>
      </header>
    </>
  );
}

export function SiteFooter({ current }: { current?: SiteSection }) {
  return (
    <footer className={styles.footer} data-theme="dark" data-site-footer>
      <div className={`container ${styles.footerInner}`}>
        <div className={styles.identity}>
          <Link href="/opening" prefetch={false} className="wordmark">ثرا</Link>
          <p>أريحا، فلسطين</p>
        </div>
        <nav className={styles.footerNav} aria-label="روابط تعريفية">
          {supporting.map((item) => (
            <Link key={item.section} href={item.href} prefetch={false} aria-current={current === item.section ? "page" : undefined}>{item.label}</Link>
          ))}
        </nav>
        <Link href="/opening" prefetch={false} className="text-link">العودة للرئيسية <Icon name="arrow" /></Link>
      </div>
    </footer>
  );
}
