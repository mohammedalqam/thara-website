"use client";
/* eslint-disable @next/next/no-img-element -- original-photo fixtures, explicit byte budgets */
import {
  lazy,
  Suspense,
  useCallback,
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import { galleryNumber, type GalleryImage } from "@/content/gallery-preview";
import { Icon } from "@/components/ui/icon";
import { GalleryPicture } from "./gallery-picture";
import { useGallery, type Direction } from "./use-gallery";
import styles from "./gallery.module.css";
import type { GalleryLightboxProps } from "./gallery-lightbox";
const Lightbox = lazy(() =>
  import("./gallery-lightbox").catch(() => ({
    default: GalleryDownloadFallback,
  })),
);
function GalleryDownloadFallback({
  item,
  onClose,
  returnFocusRef,
}: GalleryLightboxProps) {
  const fallback = useRef<HTMLAnchorElement>(null);
  useEffect(() => {
    const trigger = returnFocusRef.current;
    fallback.current?.focus();
    window.addEventListener("popstate", onClose);
    return () => {
      window.removeEventListener("popstate", onClose);
      trigger?.focus({ preventScroll: true });
    };
  }, [onClose, returnFocusRef]);
  return (
    <p className={styles.downloadFallback} role="alert">
      تعذر فتح العرض الموسّع.{" "}
      <a ref={fallback} href={item.expanded}>
        فتح الصورة كاملة
      </a>
      <button
        className={styles.control}
        onClick={() => {
          if (history.state?.tharaGallery) history.back();
          else onClose();
        }}
      >
        العودة إلى المعرض
      </button>
    </p>
  );
}
const subscribe = () => () => {};
const enhanced = () => true;
const server = () => false;

export function PhotoGallery({
  items,
  galleryKey,
  variant = "home",
  fixtureLabel,
  detailTransition = false,
  editorialTitle,
}: {
  items: readonly GalleryImage[];
  galleryKey: string;
  variant?: "home" | "detail";
  fixtureLabel?: string;
  detailTransition?: boolean;
  editorialTitle?: string;
}) {
  const ready = useSyncExternalStore(subscribe, enhanced, server);
  const root = useRef<HTMLDivElement>(null);
  const layer = useRef<HTMLImageElement>(null);
  const frame = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLAnchorElement>(null);
  const rail = useRef<HTMLDivElement>(null);
  const [near, setNear] = useState(false);
  const [open, setOpen] = useState(false);
  const [failed, setFailed] = useState<string | null>(null);
  const [reload, setReload] = useState(0);
  const gesture = useRef<{ x: number; y: number; id: number } | null>(null);
  const gallery = useGallery(items, near, galleryKey);
  const { pending, complete, current, status } = gallery;
  const item = items[current];
  useEffect(() => {
    if (!root.current) return;
    if (!window.IntersectionObserver) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setNear(true);
          observer.disconnect();
        }
      },
      { rootMargin: "200px" },
    );
    observer.observe(root.current);
    return () => observer.disconnect();
  }, []);
  useEffect(() => {
    if (!pending || !layer.current) return;
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    let animation: Animation | undefined;
    let outgoing: Animation | undefined;
    let active = true;
    const finish = () => { if (active) complete(pending.token, pending.index); };
    const onReduced = () => {
      if (
        media.matches ||
        document.documentElement.dataset.motion === "paused" ||
        document.hidden
      )
        finish();
    };
    if (media.matches || document.hidden || document.documentElement.dataset.motion === "paused" || !layer.current.animate) {
      finish();
      return;
    }
    try {
      if (detailTransition) {
        const shift = pending.direction === "next" ? 12 : -12;
        animation = layer.current.animate(
          [{ opacity: 0, transform: `translateX(${shift}px)` }, { opacity: 1, transform: "translateX(0)" }],
          { duration: 320, easing: "cubic-bezier(.22,1,.36,1)", fill: "both" },
        );
        const previous = frame.current?.querySelector(":scope > picture");
        outgoing = previous?.animate([{ opacity: 1 }, { opacity: 0 }], {
          duration: 200, easing: "cubic-bezier(.22,1,.36,1)", fill: "both",
        });
        void outgoing?.finished.catch(() => {});
      } else {
      animation = layer.current.animate(
        [
          {
            clipPath:
              pending.direction === "next"
                ? "inset(0 0 0 100%)"
                : "inset(0 100% 0 0)",
          },
          { clipPath: "inset(0 0 0 0)" },
        ],
        { duration: variant === "detail" ? 320 : 420, easing: "cubic-bezier(.22,1,.36,1)", fill: "both" },
      );
      }
      animation.finished.then(finish, finish);
    } catch {
      finish();
    }
    media.addEventListener("change", onReduced);
    document.addEventListener("thara:motion-policy", onReduced);
    document.addEventListener("visibilitychange", onReduced);
    return () => {
      active = false;
      animation?.cancel();
      outgoing?.cancel();
      media.removeEventListener("change", onReduced);
      document.removeEventListener("thara:motion-policy", onReduced);
      document.removeEventListener("visibilitychange", onReduced);
    };
  }, [pending, complete, variant, detailTransition]);
  useEffect(() => {
    rail.current?.scrollTo({
      left: -104 * Math.max(0, current - 2),
      behavior: "instant",
    });
  }, [current]);
  const close = useCallback(() => setOpen(false), []);
  const move = (direction: Direction) => gallery.move(direction, open);
  return (
    <div
      ref={root}
      className={styles.gallery}
      data-gallery-variant={variant}
      data-gallery-motion={detailTransition ? "detail-fade" : undefined}
      data-gallery-index={current}
      data-gallery-enhanced={ready}
      data-gallery-status={status}
      onKeyDown={(event) => {
        if (
          event.defaultPrevented ||
          event.altKey ||
          event.ctrlKey ||
          event.metaKey ||
          (event.key !== "ArrowLeft" && event.key !== "ArrowRight")
        )
          return;
        event.preventDefault();
        move(event.key === "ArrowLeft" ? "next" : "previous");
      }}
    >
      <div className={styles.editorial}>
        <p className={styles.kicker}>
          جولة بصرية <span aria-hidden="true">/</span> باختياركم
        </p>
        <h2 id="gallery-title">
          {editorialTitle ?? (detailTransition ? "اكتشفوا المكان بالصور." : <><span>من زاوية</span> <span>إلى أخرى.</span></>)}
        </h2>
        <p className={styles.lead}>لكل صورة مساحة. ولِكل مساحة، إيقاعها.</p>
      </div>
      <div className={styles.visual}>
        <div className={styles.mount}>
          <div
            ref={frame}
            className={styles.frame}
            data-gallery-frame
            onPointerDown={(event) => {
              if (event.pointerType !== "touch" || !event.isPrimary) {
                gesture.current = null;
                return;
              }
              gesture.current = {
                x: event.clientX,
                y: event.clientY,
                id: event.pointerId,
              };
            }}
            onPointerCancel={() => {
              gesture.current = null;
            }}
            onPointerUp={(event) => {
              const start = gesture.current;
              gesture.current = null;
              if (!start || start.id !== event.pointerId) return;
              const dx = event.clientX - start.x,
                dy = event.clientY - start.y;
              if (Math.abs(dx) >= 40 && Math.abs(dx) > Math.abs(dy) * 1.5)
                move(dx < 0 ? "next" : "previous");
            }}
          >
            <GalleryPicture
              key={`${item.id}-${reload}`}
              item={item}
              onError={() => setFailed(item.id)}
              onLoad={() => setFailed(null)}
            />
            {failed === item.id && (
              <div className={styles.missing} role="alert">
                <p>تعذر عرض الصورة الحالية.</p>
                <button
                  className={styles.control}
                  onClick={() => {
                    setFailed(null);
                    setReload((n) => n + 1);
                  }}
                >
                  إعادة المحاولة
                </button>
              </div>
            )}
            {pending && (
              <img
                ref={layer}
                className={styles.incoming}
                src={pending.src}
                width="1440"
                height="960"
                alt=""
                aria-hidden="true"
                style={detailTransition ? { opacity: 0, transform: `translateX(${pending.direction === "next" ? 12 : -12}px)` } : {
                  clipPath: pending.direction === "next" ? "inset(0 0 0 100%)" : "inset(0 100% 0 0)",
                }}
              />
            )}
          </div>
          <span className={styles.registration} aria-hidden="true">
            THARA / {String(current + 1).padStart(2, "0")}
          </span>
        </div>
        <div className={styles.photoFoot}>
          <p className={styles.photoLabel}>
            <span>{galleryNumber(current)}</span> {item.title}
          </p>
          <a
            ref={trigger}
            href={item.expanded}
            className={styles.expand}
            aria-label="عرض الصورة بحجم أكبر"
            aria-haspopup={ready ? "dialog" : undefined}
            onClick={(event) => {
              if (
                !ready ||
                event.ctrlKey ||
                event.metaKey ||
                event.shiftKey ||
                event.altKey
              )
                return;
              event.preventDefault();
              gallery.cancel();
              history.pushState(
                { ...history.state, tharaGallery: true },
                "",
                "#gallery-view",
              );
              setOpen(true);
            }}
          >
            عرض الصورة <Icon name="plus" />
          </a>
        </div>
      </div>
      <div className={styles.navigation} hidden={!ready}>
        <div
          className={styles.counter}
          aria-live="polite"
          aria-atomic="true"
          aria-label={`الصورة ${galleryNumber(current)} من ${galleryNumber(items.length - 1)}`}
        >
          <span>{galleryNumber(current)}</span>
          <span>من {galleryNumber(items.length - 1)}</span>
        </div>
        <div className={styles.controls}>
          <button
            className={styles.control}
            onClick={() => move("previous")}
            aria-label="الصورة السابقة"
          >
            <Icon name="arrow" className={styles.previousArrow} />
          </button>
          <button
            className={styles.control}
            onClick={() => move("next")}
            aria-label="الصورة التالية"
          >
            <Icon name="arrow" />
          </button>
        </div>
      </div>
      <p className={styles.fixtureNote}>
        {fixtureLabel ?? (<>ترتيب بصري تجريبي من عقارات مختلفة؛<br />الصور لا توثّق الفيلا المميزة.</>)}
      </p>
      <div className={styles.galleryFoot} hidden={!ready}>
        <div
          ref={rail}
          className={styles.thumbnails}
          role="group"
          aria-label="اختيار صورة من المعرض"
        >
          {items.map((photo, index) => (
            <button
              key={photo.id}
              className={styles.thumbnail}
              aria-label={`الصورة ${galleryNumber(index)}: ${photo.title}`}
              aria-pressed={current === index}
              onClick={() =>
                void gallery.select(
                  index,
                  index < current ? "previous" : "next",
                )
              }
            >
              <img
                src={photo.thumbnail}
                width="96"
                height="72"
                alt=""
                loading="lazy"
                decoding="async"
              />
              <span>{galleryNumber(index)}</span>
            </button>
          ))}
        </div>
        <p
          className={styles.status}
          role={status === "error" ? "alert" : "status"}
        >
          {status === "loading" ? (
            "جارٍ تجهيز الصورة…"
          ) : status === "error" ? (
            <>
              تعذر تحميل الصورة.{" "}
              <button onClick={gallery.retry}>إعادة المحاولة</button>
            </>
          ) : (
            "صور أصلية · مواد مؤقتة للمعاينة"
          )}
        </p>
      </div>
      {open && (
        <Suspense fallback={<p role="status">جارٍ فتح عرض الصورة…</p>}>
          <Lightbox
            item={item}
            fixtureLabel={fixtureLabel}
            index={current}
            total={items.length}
            onMove={(direction) => gallery.move(direction, true)}
            onClose={close}
            returnFocusRef={trigger}
            status={status}
            onRetry={gallery.retry}
          />
        </Suspense>
      )}
    </div>
  );
}
