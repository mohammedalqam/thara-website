"use client";

import { useEffect, useRef, useState } from "react";
import { Icon } from "@/components/ui/icon";
import { inquiryHref, whatsappContact } from "@/content/release";
import { inquiryTopics, inquiryMessage, inquiryLink } from "@/content/inquiry";
import styles from "./inquiry.module.css";

/** Stateless external handoff: no API, SDK, storage, PII collection or send claim. */
export function InquiryLetter() {
  const [copyState, setCopyState] = useState<
    { kind: "idle" } | { kind: "copied" } | { kind: "manual"; message: string }
  >({ kind: "idle" });
  const root = useRef<HTMLDivElement>(null);
  const manual = useRef<HTMLTextAreaElement>(null);
  const copyVersion = useRef(0);

  useEffect(() => {
    const node = root.current;
    const token = copyVersion;
    if (node) node.dataset.inquiryReady = "true";
    return () => {
      token.current++;
      node?.removeAttribute("data-inquiry-ready");
    };
  }, []);

  useEffect(() => {
    if (copyState.kind === "manual") {
      manual.current?.focus();
      manual.current?.select();
    }
  }, [copyState]);

  function choose() {
    copyVersion.current++;
    // Native radio state already updates the letter; render only to clear feedback.
    setCopyState((current) =>
      current.kind === "idle" ? current : { kind: "idle" },
    );
  }

  async function copy() {
    const version = ++copyVersion.current;
    const selected = root.current?.querySelector<HTMLInputElement>(
      'input[name="inquiry-topic"]:checked',
    )?.value;
    const topic =
      inquiryTopics.find((item) => item.id === selected)?.id ?? "stay";
    const message = inquiryMessage(topic);
    try {
      if (!navigator.clipboard?.writeText)
        throw new Error("clipboard-unavailable");
      await navigator.clipboard.writeText(message);
      if (version === copyVersion.current) setCopyState({ kind: "copied" });
    } catch {
      if (version === copyVersion.current)
        setCopyState({ kind: "manual", message });
    }
  }

  return (
    <div ref={root} className={styles.composition}>
      <div className={styles.invitation}>
        <p className={styles.kicker}>بداية الإقامة</p>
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
                onChange={choose}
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
          <p className={styles.signature}>ومن هنا، نكمل الحديث.</p>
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
            <button
              type="button"
              className={styles.copy}
              onClick={() => void copy()}
            >
              <svg
                viewBox="0 0 24 24"
                aria-hidden="true"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
              >
                <path d="M8 4H4v14h12v-4M8 3h12v11H8z" />
              </svg>
              نسخ الرسالة
            </button>
          </div>
          <p className={styles.handoffNote} id="inquiry-handoff-note">
            يفتح واتساب في نافذة جديدة أو التطبيق. راجعوا الرسالة وأرسلوها هناك؛
            فتحه لا يعني إرسالها أو تأكيد حجز.
          </p>
          <div
            className={styles.copyStatus}
            role="status"
            aria-live="polite"
            aria-atomic="true"
          >
            {copyState.kind === "copied" &&
              "نُسخت الرسالة. يمكنكم لصقها داخل محادثة ثرا."}
            {copyState.kind === "manual" &&
              "تعذّر النسخ التلقائي. حدّدوا النص التالي وانسخوه يدوياً."}
          </div>
          {copyState.kind === "manual" && (
            <div className={styles.manual}>
              <label htmlFor="inquiry-manual">نص الرسالة للنسخ اليدوي</label>
              <textarea
                id="inquiry-manual"
                ref={manual}
                readOnly
                value={copyState.message}
                rows={4}
              />
            </div>
          )}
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
