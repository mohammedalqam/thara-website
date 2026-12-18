import type { ReactNode } from "react";
import { OpeningHeader } from "@/components/home/opening-header";
import { primaryLinks, villaLinks, legalLinks, siteLinks, type SiteKey } from "@/content/site-navigation";
import styles from "./site-chrome.module.css";

type RouteLink = (typeof siteLinks)[number];
export function SiteLinks({ links, current }: { links: readonly RouteLink[]; current?: SiteKey }) {
  return <>{links.map(link => <a key={link.key} href={link.href} aria-current={current === link.key ? "page" : undefined}>{link.label}</a>)}</>;
}
export function SiteHeader({ current, skipTo, action }: { current?: SiteKey; skipTo: string; action?: { href: string; label: string } }) {
  if (current === "home") return <OpeningHeader />;
  return <>
    <a className="skip-link" href={`#${skipTo}`}>تجاوز إلى المحتوى</a>
    <header className={styles.header} data-site-header>
      <div className={`container ${styles.inner}`}>
        <a href="/" className="wordmark" aria-label="ثرا، الرئيسية">ثرا<span lang="en">THARA</span></a>
        <nav className={styles.desktop} aria-label="القائمة الرئيسية"><SiteLinks links={primaryLinks} current={current} /></nav>
        <a className={`text-link ${styles.action}`} href={action?.href ?? "/contact"}>{action?.label ?? "تواصل معنا"}</a>
        <details className={styles.menu}>
          <summary aria-label="قائمة ثرا">القائمة <span aria-hidden="true">≡</span></summary>
          <nav aria-label="جميع صفحات ثرا">
            <SiteLinks links={siteLinks} current={current} />
          </nav>
        </details>
      </div>
    </header>
  </>;
}
export function SiteFooter({ current, backTo, children, className }: { current?: SiteKey; backTo?: string; children?: ReactNode; className?: string }) {
  return <footer className={className ?? styles.footer} data-site-footer data-theme="dark">
    {children ?? <div className={`container ${styles.footerInner}`}>
      <div><a className="wordmark" href="/" aria-label="ثرا، الرئيسية">ثرا</a><p>أريحا، فلسطين</p></div>
      <nav aria-label="روابط ثرا"><SiteLinks links={primaryLinks} current={current} /></nav>
      <nav aria-label="الفلل"><SiteLinks links={villaLinks} current={current} /></nav>
      <nav aria-label="الوثائق"><SiteLinks links={legalLinks} current={current} />{backTo && <a href={backTo}>العودة إلى المجموعة</a>}</nav>
    </div>}
  </footer>;
}
