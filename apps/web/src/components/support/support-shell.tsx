import type { ReactNode } from "react";
import { SiteHeader, SiteFooter } from "@/components/navigation/site-chrome";
import styles from "./support.module.css";

export function SupportShell({ children, paper = false, current }: {
  children: ReactNode;
  paper?: boolean;
  current?: "about" | "contact" | "privacy" | "terms";
}) {
  return (
    <div className={`${styles.page} ${paper ? styles.paper : ""}`}>
      <SiteHeader current={current} skipTo="support-main" />
      <main id="support-main" tabIndex={-1}>{children}</main>
      <SiteFooter current={current} />
    </div>
  );
}
