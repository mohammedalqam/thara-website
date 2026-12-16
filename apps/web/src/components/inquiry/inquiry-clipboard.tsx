"use client";

import { useEffect, useRef, useState } from "react";
import styles from "./inquiry.module.css";

/** Progressive clipboard enhancement; the native letter needs no JavaScript. */
export function InquiryClipboard() {
  const [copyState, setCopyState] = useState<
    { kind: "idle" } | { kind: "copied" } | { kind: "manual"; message: string }
  >({ kind: "idle" });
  const controls = useRef<HTMLDivElement>(null);
  const root = useRef<HTMLElement | null>(null);
  const manual = useRef<HTMLTextAreaElement>(null);
  const copyVersion = useRef(0);

  useEffect(() => {
    const node = controls.current?.closest<HTMLElement>("[data-inquiry]");
    const token = copyVersion;
    if (!node) return;
    root.current = node;
    node.dataset.inquiryReady = "true";
    function choose(event: Event) {
      if (
        !(event.target instanceof HTMLInputElement) ||
        event.target.name !== "inquiry-topic"
      )
        return;
      token.current++;
      setCopyState((current) =>
        current.kind === "idle" ? current : { kind: "idle" },
      );
    }
    node.addEventListener("change", choose);
    return () => {
      token.current++;
      node.removeEventListener("change", choose);
      node.removeAttribute("data-inquiry-ready");
      root.current = null;
    };
  }, []);

  useEffect(() => {
    if (copyState.kind === "manual") {
      manual.current?.focus();
      manual.current?.select();
    }
  }, [copyState]);

  async function copy() {
    const version = ++copyVersion.current;
    // Copy exactly the visible native choice; no client copy of the content model.
    const message = root.current
      ?.querySelector<HTMLElement>("[data-inquiry-message]")
      ?.innerText.trim();
    if (!message) return;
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
    <div ref={controls}>
      <button type="button" className={styles.copy} onClick={() => void copy()}>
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
    </div>
  );
}
