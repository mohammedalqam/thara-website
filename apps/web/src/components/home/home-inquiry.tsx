import { InquiryLetter } from "@/components/inquiry/inquiry-letter";
import styles from "@/components/inquiry/inquiry.module.css";

export function HomeInquiry() {
  return (
    <section
      id="booking"
      className={styles.section}
      data-home-story="H07"
      aria-labelledby="inquiry-title"
    >
      <div className="container">
        <div className={styles.chapter} aria-hidden="true">
          <span>ثرا / من المكان إلى الإقامة</span>
          <span>حديث أول</span>
        </div>
        <InquiryLetter home />
      </div>
    </section>
  );
}
