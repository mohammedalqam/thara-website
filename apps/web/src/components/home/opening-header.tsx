"use client";
import { useEffect, useRef, useState } from "react";
import { Dialog } from "@/components/ui/dialog";
import { Icon } from "@/components/ui/icon";
import Link from "next/link";
export function OpeningHeader() {
  const [open, setOpen] = useState(false);
  const [stone, setStone] = useState(false);
  const trigger = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    const end = document.getElementById("opening-end");
    if (!end) return;
    const observer = new IntersectionObserver(
      () => {
        setStone(
          end.getBoundingClientRect().top <=
            parseFloat(
              getComputedStyle(document.documentElement).getPropertyValue(
                "--header-height",
              ),
            ) *
              parseFloat(getComputedStyle(document.documentElement).fontSize),
        );
      },
      { rootMargin: "-80px 0px 0px 0px", threshold: [0, 1] },
    );
    observer.observe(end);
    return () => observer.disconnect();
  }, []);
  return (
    <>
      <a className="skip-link" href="#opening-title">
        تجاوز إلى المحتوى
      </a>
      <header
        className="opening-header"
        data-stone={stone}
        data-theme={stone ? undefined : "dark"}
      >
        <div className="container opening-header-inner">
          <a
            className="opening-wordmark"
            href="#opening"
            aria-label="ثرا THARA، البداية"
          >
            ثرا<span lang="en">THARA</span>
          </a>
          <nav className="opening-nav" aria-label="القائمة الرئيسية">
            <a href="#preview-collection">الفلل</a>
            <a href="#preview-owners">للملاك</a>
          </nav>
          <div className="opening-header-actions">
            <a className="opening-booking-link" href="#booking">
              تحقّق من التوفّر <Icon name="arrow" />
            </a>
            <button
              ref={trigger}
              className="icon-button"
              onClick={() => setOpen(true)}
              aria-label="فتح قائمة ثرا"
              aria-haspopup="dialog"
              aria-expanded={open}
            >
              <Icon name="menu" />
            </button>
          </div>
        </div>
      </header>
      <noscript>
        <style>{`.opening-header .icon-button{display:none}`}</style>
        <nav
          className="opening-fallback-nav"
          aria-label="روابط ثرا دون JavaScript"
        >
          <a href="#booking">تحقّق من التوفّر</a>
          <a href="#preview-collection">الفلل</a>
          <a href="#preview-owners">للملاك</a>
        </nav>
      </noscript>
      <Dialog
        open={open}
        onClose={() => setOpen(false)}
        title="أهلاً بك في ثرا"
        variant="menu"
        returnFocusRef={trigger}
      >
        <nav className="menu-links" aria-label="قائمة ثرا">
          {[
            ["#opening", "البداية"],
            ["#preview-collection", "الفلل"],
            ["#booking", "تحقّق من التوفّر"],
            ["#preview-owners", "خدمات الملاك"],
          ].map(([href, label], i) => (
            <a href={href} key={href} onClick={() => setOpen(false)}>
              <bdi className="menu-number">0{i + 1}</bdi>
              <span>{label}</span>
              <Icon name="arrow" />
            </a>
          ))}
        </nav>
        <p className="caption">
          معاينة الافتتاحية فقط. الحجز والخدمات تُبنى في مراحل لاحقة.
        </p>
        <Link
          href="/design-system"
          prefetch={false}
          className="text-link"
          onClick={() => setOpen(false)}
        >
          نظام التصميم <Icon name="arrow" />
        </Link>
      </Dialog>
    </>
  );
}
