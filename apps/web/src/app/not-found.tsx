/* eslint-disable @next/next/no-html-link-for-pages -- R19 native navigation fallback; no mandatory client router or transition. */
import { Icon } from "@/components/ui/icon";
import { SupportShell } from "@/components/support/support-shell";
import styles from "@/components/support/support.module.css";

export default function NotFound() {
  return (
    <SupportShell>
      <section data-support-scene="P08" className={`container ${styles.notFound}`} aria-labelledby="missing-title">
        <div className={styles.copy}>
          <h1 id="missing-title">لم نجد هذا الطريق.</h1>
          <p>لم نجد الصفحة التي تبحثون عنها. يمكنكم العودة إلى الرئيسية أو استكشاف الفلل.</p>
          <div className={styles.missingActions}>
            <a href="/villas" className="button">استكشف الفلل <Icon name="arrow" /></a>
            <a href="/" className="text-link">العودة إلى الرئيسية <Icon name="arrow" /></a>
          </div>
        </div>
        <div className={styles.missingArt} aria-hidden="true">
          <span dir="ltr">404</span>
          <i />
        </div>
      </section>
    </SupportShell>
  );
}
