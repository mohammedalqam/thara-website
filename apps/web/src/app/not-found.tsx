import Link from "next/link";
import { Icon } from "@/components/ui/icon";
import { SupportShell } from "@/components/support/support-shell";
import styles from "@/components/support/support.module.css";

export default function NotFound() {
  return (
    <SupportShell>
      <section className={`container ${styles.notFound}`} aria-labelledby="missing-title">
        <div className={styles.missingArt} aria-hidden="true">
          <span dir="ltr">404</span>
          <i />
        </div>
        <div className={styles.copy}>
          <p className="eyebrow">ثرا / الطريق</p>
          <h1 id="missing-title">لم نجد هذا الطريق.</h1>
          <p>ربما تغير عنوان الصفحة. اكتشفوا الفلل أو عودوا إلى نقطة البداية.</p>
          <div className={styles.missingActions}>
            <Link href="/villas" className="button" prefetch={false}>استكشف الفلل <Icon name="arrow" /></Link>
            <Link href="/opening" className="text-link" prefetch={false}>العودة إلى الرئيسية <Icon name="arrow" /></Link>
          </div>
        </div>
      </section>
    </SupportShell>
  );
}
