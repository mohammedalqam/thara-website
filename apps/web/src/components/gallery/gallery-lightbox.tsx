"use client";
/* eslint-disable @next/next/no-img-element -- on-demand private original-aspect derivatives */
import { useEffect, useRef, useState, type RefObject } from "react";
import { galleryNumber, type GalleryImage } from "@/content/gallery-preview";
import { Icon } from "@/components/ui/icon";
import { decodeGalleryImage, type Direction } from "./use-gallery";
import styles from "./gallery.module.css";

export type GalleryLightboxProps = {
  item: GalleryImage;
  fixtureLabel?: string;
  index: number;
  total: number;
  onMove: (direction: Direction) => void;
  onClose: () => void;
  returnFocusRef: RefObject<HTMLAnchorElement | null>;
  status: string;
  onRetry: () => void;
};

export default function GalleryLightbox({
  item,
  fixtureLabel,
  index,
  total,
  onMove,
  onClose,
  returnFocusRef,
  status,
  onRetry,
}: GalleryLightboxProps) {
  const dialog = useRef<HTMLDialogElement>(null);
  const closing = useRef(false);
  const [expanded, setExpanded] = useState<{ id: string; src: string } | null>(
    null,
  );
  const [unavailable, setUnavailable] = useState(false);
  const closeRef = useRef<() => void>(() => {});
  useEffect(() => {
    const modal = dialog.current!;
    const trigger = returnFocusRef.current;
    const overflow = document.body.style.overflow;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    let animation: Animation | undefined;
    modal.showModal();
    document.body.style.overflow = "hidden";
    document.dispatchEvent(new Event("thara:overlaychange"));
    const animate = (
      frames: Keyframe[],
      duration: number,
      done?: () => void,
    ) => {
      animation?.cancel();
      if (
        reduced.matches ||
        document.documentElement.dataset.motion === "paused" ||
        !modal.animate
      ) {
        done?.();
        return;
      }
      try {
        animation = modal.animate(frames, {
          duration,
          easing: "cubic-bezier(.22,1,.36,1)",
          fill: "both",
        });
        if (done) animation.finished.then(done).catch(() => {});
      } catch {
        done?.();
      }
    };
    const dismiss = () => {
      if (closing.current) return;
      closing.current = true;
      modal.dataset.closing = "true";
      animate(
        [
          { opacity: 1, transform: "translateY(0)" },
          { opacity: 0, transform: "translateY(8px)" },
        ],
        180,
        onClose,
      );
    };
    closeRef.current = () => {
      if (history.state?.tharaGallery) history.back();
      else dismiss();
    };
    const onReduced = () => {
      if (reduced.matches) animation?.finish();
    };
    window.addEventListener("popstate", dismiss);
    reduced.addEventListener("change", onReduced);
    animate(
      [
        { opacity: 0, transform: "translateY(12px)" },
        { opacity: 1, transform: "translateY(0)" },
      ],
      240,
    );
    return () => {
      animation?.cancel();
      window.removeEventListener("popstate", dismiss);
      reduced.removeEventListener("change", onReduced);
      modal.close();
      document.body.style.overflow = overflow;
      document.dispatchEvent(new Event("thara:overlaychange"));
      if (trigger?.isConnected) trigger.focus({ preventScroll: true });
    };
  }, [onClose, returnFocusRef]);
  useEffect(() => {
    const abort = new AbortController();
    void decodeGalleryImage(item, true, abort.signal)
      .then((src) => {
        if (!abort.signal.aborted) {
          setExpanded({ id: item.id, src });
          setUnavailable(false);
        }
      })
      .catch(() => {
        if (!abort.signal.aborted) setUnavailable(true);
      });
    return () => abort.abort();
  }, [item]);
  return (
    <dialog
      ref={dialog}
      className={styles.lightbox}
      data-theme="dark"
      aria-labelledby="gallery-dialog-title"
      onCancel={(event) => {
        event.preventDefault();
        closeRef.current();
      }}
      onKeyDown={(event) => {
        if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
          event.preventDefault();
          onMove(event.key === "ArrowLeft" ? "next" : "previous");
        }
        if (event.key !== "Tab") return;
        const controls = [
          ...event.currentTarget.querySelectorAll<HTMLElement>(
            "a[href],button:not(:disabled)",
          ),
        ].filter((el) => el.getClientRects().length);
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
      <header className={styles.lightboxHeader}>
        <h2 id="gallery-dialog-title">صور المكان</h2>
        <button
          className={styles.control}
          onClick={() => closeRef.current()}
          aria-label="إغلاق عرض الصورة"
          autoFocus
        >
          <Icon name="close" />
        </button>
      </header>
      <figure className={styles.expandedFigure}>
        <img
          src={expanded?.id === item.id ? expanded.src : item.mobile}
          width={item.original.width}
          height={item.original.height}
          alt={item.alt}
        />
        <figcaption>
          {item.title}
          <span>{fixtureLabel ?? "صورة مؤقتة · لا توثق الفيلا المميزة"}</span>
        </figcaption>
      </figure>
      <div className={styles.lightboxFoot}>
        <button
          className={styles.control}
          onClick={() => onMove("previous")}
          aria-label="الصورة السابقة"
        >
          <Icon name="arrow" className={styles.previousArrow} />
        </button>
        <p aria-live="polite" aria-atomic="true">
          {galleryNumber(index)} <span>من {galleryNumber(total - 1)}</span>
        </p>
        <button
          className={styles.control}
          onClick={() => onMove("next")}
          aria-label="الصورة التالية"
        >
          <Icon name="arrow" />
        </button>
      </div>
      <p
        className={styles.dialogStatus}
        role={status === "error" ? "alert" : "status"}
      >
        {status === "loading" ? (
          "جارٍ تجهيز الصورة…"
        ) : status === "error" ? (
          <>
            تعذر تحميل الصورة. <button onClick={onRetry}>إعادة المحاولة</button>
          </>
        ) : unavailable ? (
          "تعذر تحميل النسخة الكبيرة. النسخة المصغرة متاحة."
        ) : (
          ""
        )}
      </p>
    </dialog>
  );
}
