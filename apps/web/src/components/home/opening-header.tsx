"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { Dialog } from "@/components/ui/dialog";
import { Icon } from "@/components/ui/icon";
import { heroMedia } from "@/content/hero-media";
export function OpeningHeader() {
  const [open, setOpen] = useState(false),
    [stone, setStone] = useState(false);
  const trigger = useRef<HTMLButtonElement>(null),
    header = useRef<HTMLElement>(null);
  useEffect(() => {
    const end = document.getElementById("opening-end"),
      h = header.current;
    if (!end || !h) return;
    let observer: IntersectionObserver;
    const setup = () => {
      observer?.disconnect();
      const px = h.getBoundingClientRect().height;
      observer = new IntersectionObserver(
        () => setStone(end.getBoundingClientRect().top <= px),
        { rootMargin: `-${px}px 0px 0px 0px`, threshold: [0, 1] },
      );
      observer.observe(end);
    };
    setup();
    const resize = new ResizeObserver(setup);
    resize.observe(h);
    return () => {
      observer.disconnect();
      resize.disconnect();
    };
  }, []);
  return (
    <>
      <Link className="skip-link" href="#opening-title" prefetch={false}>
        تجاوز إلى المحتوى
      </Link>
      <header
        ref={header}
        className="opening-header"
        data-stone={stone}
        data-theme={stone ? undefined : "dark"}
      >
        <div className="container opening-header-inner">
          <Link
            className="opening-wordmark"
            href="#opening"
            prefetch={false}
            aria-label="ثرا THARA، البداية"
          >
            ثرا<span lang="en">THARA</span>
          </Link>
          <nav className="opening-nav" aria-label="القائمة الرئيسية">
            <Link href="#preview-collection" prefetch={false}>
              مجموعة الفلل
            </Link>
            <Link href="#preview-owners" prefetch={false}>
              خدمات الملاك
            </Link>
          </nav>
          <div className="opening-header-actions">
            <Link
              className="opening-booking-link"
              href="#booking"
              prefetch={false}
            >
              استفسر عن الإقامة <Icon name="arrow" />
            </Link>
            <button
              ref={trigger}
              className="opening-menu-trigger"
              onClick={() => setOpen(true)}
              aria-label="فتح قائمة ثرا"
              aria-haspopup="dialog"
              aria-expanded={open}
            >
              <span aria-hidden="true" />
              <span aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>
      <noscript>
        <style>{`.opening-menu-trigger{display:none}.opening-header{position:absolute}`}</style>
        <nav
          className="opening-fallback-nav"
          aria-label="روابط ثرا دون JavaScript"
        >
          <a href="#booking">استفسر عن الإقامة</a>
          <a href="#preview-collection">الفلل</a>
          <a href="#preview-owners">للملاك</a>
        </nav>
      </noscript>
      <Dialog
        open={open}
        onClose={() => setOpen(false)}
        title="ثرا"
        variant="opening-menu"
        returnFocusRef={trigger}
      >
        <div className="opening-menu-layout">
          <div className="opening-menu-copy">
            <p className="eyebrow">إقامات خاصة في أريحا</p>
            <nav className="opening-menu-links" aria-label="قائمة ثرا">
              {[
                ["#opening", "البداية"],
                ["#preview-collection", "مجموعة الفلل"],
                ["#preview-owners", "خدمات الملاك"],
                ["#booking", "استفسر عن الإقامة"],
              ].map(([href, label], i) => (
                <Link
                  href={href}
                  key={href}
                  prefetch={false}
                  onClick={() => setOpen(false)}
                >
                  <span>{label}</span>
                  <bdi aria-hidden="true">0{i + 1}</bdi>
                  <Icon name="arrow" />
                </Link>
              ))}
            </nav>
            <p className="opening-menu-place">
              أريحا، فلسطين <span lang="en">THARA · 2027</span>
            </p>
          </div>
          <div className="opening-menu-image" aria-hidden="true">
            {/* eslint-disable-next-line @next/next/no-img-element -- pre-optimized private poster, only mounted when menu opens */}
            <img
              src={heroMedia.mobile.poster}
              alt=""
              width={720}
              height={1280}
            />
            <span>بين الضوء والظل</span>
          </div>
        </div>
      </Dialog>
    </>
  );
}
