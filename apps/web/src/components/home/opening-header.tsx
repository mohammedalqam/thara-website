/* eslint-disable @next/next/no-html-link-for-pages -- R19 native navigation fallback; no mandatory client router or transition. */
"use client";
import { useEffect, useRef, useState } from "react";
import { Dialog } from "@/components/ui/dialog";
import { Icon } from "@/components/ui/icon";
import { primaryLinks, villaLinks, legalLinks } from "@/content/site-navigation";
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
      <a className="skip-link" href="#opening-title">
        تجاوز إلى المحتوى
      </a>
      <header
        ref={header}
        className="opening-header" data-site-header
        data-stone={stone}
        data-theme={stone ? undefined : "dark"}
      >
        <div className="container opening-header-inner">
          <a
            className="opening-wordmark"
            href="/"
            aria-label="ثرا THARA، البداية" aria-current="page"
          >
            ثرا<span lang="en">THARA</span>
          </a>
          <nav className="opening-nav" aria-label="القائمة الرئيسية">
            <a href="/villas">
              مجموعة الفلل
            </a>
            <a href="/owners">
              خدمات الملاك
            </a>
          </nav>
          <div className="opening-header-actions">
            <a
              className="opening-booking-link"
              href="#booking"
            >
              استفسر عن الإقامة <Icon name="arrow" />
            </a>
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
          <a href="/villas">الفلل</a>
          <a href="/owners">للملاك</a><a href="/about">عن ثرا</a><a href="/contact">تواصل معنا</a>{villaLinks.map(link => <a key={link.key} href={link.href}>{link.label}</a>)}{legalLinks.map(link => <a key={link.key} href={link.href}>{link.label}</a>)}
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
              {[...primaryLinks, ...villaLinks, ...legalLinks, { key: "inquiry", href: "#booking", label: "استفسر عن الإقامة" }].map(({ key, href, label }) => (
                <a
                  href={href}
                  key={key}
                  aria-current={key === "home" ? "page" : undefined}
                  onClick={() => setOpen(false)}
                >
                  <span>{label}</span>
                  <Icon name="arrow" />
                </a>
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
