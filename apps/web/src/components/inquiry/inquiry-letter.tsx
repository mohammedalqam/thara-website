import { Icon } from "@/components/ui/icon";
import { inquiryHref, whatsappContact } from "@/content/release";
import { inquiryTopics, inquiryMessage, inquiryLink } from "@/content/inquiry";
import { InquiryClipboard } from "./inquiry-clipboard";
import styles from "./inquiry.module.css";

/** Stateless external handoff: no API, SDK, storage, PII collection or send claim. */
export function InquiryLetter({ home = false }: { home?: boolean }) {
  return (
    <div data-inquiry className={styles.composition}>
      <div className={styles.invitation}>
        <p className={styles.kicker}>{home ? "من المكان، إلى الحديث." : "بداية الإقامة"}</p>
        <h2 id="inquiry-title">
          إقامتكم،
          <br />
          <span>نبدأها بحديث.</span>
        </h2>
        <p className={styles.intro}>
          كل سؤال يقرّب الصورة. تواصلوا مع ثرا عن الفيلا المميزة، ونكمل التفاصيل
          عبر واتساب.
        </p>
        <fieldset className={styles.topics}>
          <legend>ما الذي تودّون معرفته؟</legend>
          {inquiryTopics.map((item) => (
            <label key={item.id} className={styles.choice}>
              <input
                type="radio"
                name="inquiry-topic"
                value={item.id}
                defaultChecked={item.id === "stay"}
              />
              <bdi className={styles.number} aria-hidden="true">
                {item.number}
              </bdi>
              <span className={styles.choiceCopy}>
                <span>{item.title}</span>
                <small>{item.detail}</small>
              </span>
              <span className={styles.choiceMark} aria-hidden="true">
                <span />
              </span>
            </label>
          ))}
        </fieldset>
        <p className={styles.fallbackIntro}>
          رسالة الاستفسار جاهزة أدناه. يمكنكم إضافة التفاصيل داخل واتساب.
        </p>
      </div>

      <div className={styles.letterColumn}>
        <article className={styles.letter} aria-labelledby="letter-title">
          <div className={styles.letterTop}>
            <p id="letter-title">مراسلات ثرا</p>
            <span className={styles.letterIndex} aria-hidden="true">
              {inquiryTopics.map((item) => (
                <span key={item.id} data-inquiry-variant={item.id}>
                  <bdi>{item.number}</bdi> / 03
                </span>
              ))}
            </span>
          </div>
          <div className={styles.address}>
            <span>إلى ثرا</span>
            <span>بخصوص الفيلا المميزة</span>
          </div>
          <p className={styles.message} data-inquiry-message>
            {inquiryTopics.map((item) => (
              <span key={item.id} data-inquiry-variant={item.id}>
                {inquiryMessage(item.id)}
              </span>
            ))}
          </p>
          <p className={styles.signature}>{home ? "التفاصيل تبدأ بسؤالكم." : "ومن هنا، نكمل الحديث."}</p>
          <div className={styles.handoff}>
            {inquiryTopics.map((item) => (
              <a
                key={item.id}
                className={`button ${styles.open}`}
                data-inquiry-open
                data-inquiry-variant={item.id}
                href={inquiryLink(item.id)}
                target="_blank"
                rel="noopener noreferrer"
                aria-describedby="inquiry-handoff-note"
              >
                نكمل عبر واتساب <Icon name="arrow" />
              </a>
            ))}
            <InquiryClipboard />
          </div>
          <div className={styles.letterFoot} aria-hidden="true">
            <span>ثرا · أريحا</span>
            <span lang="en" dir="ltr">
              A CONVERSATION, TO BEGIN.
            </span>
          </div>
        </article>
        <details className={styles.recovery}>
          <summary>إذا لم يفتح واتساب</summary>
          <div>
            <p>
              يمكنكم فتح محادثة مع ثرا على الرقم{" "}
              <bdi dir="ltr">{whatsappContact.display}</bdi> وإضافة تفاصيلكم
              هناك.
            </p>
            <a href={inquiryHref} target="_blank" rel="noopener noreferrer">
              فتح واتساب برسالة عامة <Icon name="arrow" />
            </a>
            <p>
              لا يجمع هذا القسم بيانات اتصالكم أو يحفظ استفساراً على الموقع. لا
              نعرض توفّراً أو سعراً مباشراً.
            </p>
          </div>
        </details>
      </div>
    </div>
  );
}
