"use client";
import { useRef, useState } from "react";
import { specimenNavigation } from "@/content/navigation";
import { Dialog } from "@/components/ui/dialog";
import { Icon } from "@/components/ui/icon";
export function PreviewHeader() {
  const [open, setOpen] = useState(false);
  const trigger = useRef<HTMLButtonElement>(null);
  return (
    <>
      <a href="#main" className="skip-link">
        تجاوز إلى المحتوى
      </a>
      <header className="preview-header">
        <div className="container header-inner">
          <a className="wordmark" href="#main" aria-label="ثرا، بداية المعاينة">
            ثرا<span>اسم مؤقت · ليس شعاراً</span>
          </a>
          <nav className="desktop-nav" aria-label="أقسام نظام التصميم">
            {specimenNavigation.slice(0, 4).map((item) => (
              <a key={item.href} href={item.href}>
                {item.label}
              </a>
            ))}
          </nav>
          <div className="header-meta">
            <span className="folio">
              <bdi>R02 / 2027</bdi>
              <small>معاينة خاصة</small>
            </span>
            <button
              ref={trigger}
              type="button"
              className="icon-button menu-trigger"
              onClick={() => setOpen(true)}
              aria-label="فتح قائمة الأقسام"
              aria-haspopup="dialog"
              aria-expanded={open}
            >
              <Icon name="menu" />
            </button>
          </div>
        </div>
      </header>
      <Dialog
        open={open}
        onClose={() => setOpen(false)}
        returnFocusRef={trigger}
        title="استكشف النظام"
        variant="menu"
      >
        <nav aria-label="قائمة أقسام المعاينة" className="menu-links">
          {specimenNavigation.map((item, index) => (
            <a key={item.href} href={item.href} onClick={() => setOpen(false)}>
              <bdi className="menu-number">0{index + 1}</bdi>
              <span>{item.label}</span>
              <Icon name="arrow" />
            </a>
          ))}
        </nav>
        <p className="caption">
          عينات نظام التصميم فقط. صفحات المشروع تُنفّذ في مراحل لاحقة.
        </p>
      </Dialog>
    </>
  );
}
