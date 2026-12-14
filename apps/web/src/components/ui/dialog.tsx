"use client";
import {
  useEffect,
  useId,
  useRef,
  type ReactNode,
  type RefObject,
} from "react";
import { Icon } from "./icon";

type Props = {
  open: boolean;
  onClose: () => void;
  title: string;
  children: ReactNode;
  variant?: "dialog" | "menu" | "opening-menu";
  returnFocusRef?: RefObject<HTMLElement | null>;
};
export function Dialog({
  open,
  onClose,
  title,
  children,
  variant = "dialog",
  returnFocusRef,
}: Props) {
  const ref = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  useEffect(() => {
    const dialog = ref.current;
    if (!open || !dialog) return;
    const previous = returnFocusRef?.current ?? document.activeElement;
    const scrollStyle = document.body.style.overflow;
    dialog.showModal();
    document.body.style.overflow = "hidden";
    document.dispatchEvent(new Event("thara:overlaychange"));
    return () => {
      dialog.close();
      document.body.style.overflow = scrollStyle;
      document.dispatchEvent(new Event("thara:overlaychange"));
      if (previous instanceof HTMLElement && previous.isConnected)
        previous.focus({ preventScroll: true });
    };
  }, [open, returnFocusRef]);
  // Closed modals have no layout/hydration work. Their contents mount on demand;
  // the server-rendered page, labels and actions remain available immediately.
  if (!open) return null;
  return (
    <dialog
      ref={ref}
      className={`dialog ${variant === "opening-menu" ? "dialog--opening" : variant === "menu" ? "dialog--menu" : ""}`}
      data-theme={variant === "menu" ? "dark" : undefined}
      aria-labelledby={titleId}
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onKeyDown={(event) => {
        if (event.key !== "Tab") return;
        const controls = [
          ...event.currentTarget.querySelectorAll<HTMLElement>(
            'a[href], button:not(:disabled), input:not(:disabled), select:not(:disabled), textarea:not(:disabled), [tabindex="0"]',
          ),
        ].filter((el) => el.getClientRects().length > 0);
        const first = controls[0],
          last = controls.at(-1);
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last?.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first?.focus();
        }
      }}
    >
      <div className="dialog-heading">
        <h2 id={titleId}>{title}</h2>
        <button
          type="button"
          className="icon-button"
          onClick={onClose}
          aria-label={variant !== "dialog" ? "إغلاق القائمة" : "إغلاق الحوار"}
          autoFocus
        >
          <Icon name="close" />
        </button>
      </div>
      {children}
    </dialog>
  );
}
