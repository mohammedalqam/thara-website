"use client";
import { useEffect } from "react";
import { homeVillas } from "@/content/home-completion";
import { MotionScope, duration, easing } from "@/components/motion/scope";
import { watchPolicy, type MotionPolicy } from "@/components/motion/policy";
export function IndexMotion() {
  useEffect(() => {
    const root = document.querySelector<HTMLElement>("[data-villa-index]");
    if (!root) return;
    const frame = root.querySelector<HTMLElement>("[data-index-frame]")!;
    const current = root.querySelector<HTMLImageElement>("[data-villa-image]")!;
    const name = root.querySelector<HTMLElement>("[data-villa-name]")!;
    const status = root.parentElement!.querySelector<HTMLElement>(
      "[data-villa-status]",
    )!;
    const buttons = [
      ...root.querySelectorAll<HTMLButtonElement>("[data-villa-select]"),
    ];
    const number = root.querySelector<HTMLElement>("[data-villa-number]");
    const scope = new MotionScope("S03-home");
    let policy: MotionPolicy,
      epoch = 0,
      pending: HTMLImageElement | null = null;
    let cancelHover: (() => void) | undefined;
    let active = homeVillas[0].key;
    const wide = matchMedia("(min-width:1200px)");
    root.dataset.indexReady = "true";
    function release() {
      pending?.removeAttribute("src");
      pending?.remove();
      pending = null;
    }
    current.style.position = "relative";
    current.style.zIndex = "1";
    function cancel() {
      status.textContent = "";
      epoch++;
      release();
      cancelHover?.();
      scope.settle();
    }
    async function choose(key: string) {
      cancel();
      if (!wide.matches || key === active) return;
      const item = homeVillas.find((v) => v.key === key);
      if (!item) return;
      const token = epoch;
      status.textContent = "جارٍ تجهيز الصورة…";
      const image = document.createElement("img");
      image.alt = "";
      image.setAttribute("aria-hidden", "true");
      image.style.cssText =
        "position:absolute;inset:0;width:100%;height:100%;object-fit:cover;visibility:hidden;z-index:0";
      pending = image;
      frame.append(image);
      image.src = item.image;
      try {
        await image.decode();
        if (scope.disposed || token !== epoch || !wide.matches) return;
        // Decode is the commit boundary: source, name and pressed state move together.
        const old = current.currentSrc || current.src;
        current.removeAttribute("srcset");
        current.src = item.image;
        name.textContent = item.name;
        if (number) number.textContent = item.number;
        active = item.key;
        for (const b of buttons)
          b.setAttribute(
            "aria-pressed",
            String(b.dataset.villaSelect === active),
          );
        image.src = old;
        image.style.visibility = "visible";
        status.textContent = `${item.name}؛ الصورة مؤقتة ولا تثبت هوية العقار.`;
        if (
          !policy.reduced &&
          !policy.paused &&
          policy.visible &&
          !policy.suspended &&
          typeof image.animate === "function"
        ) {
          // S03: reveal the ready current layer over the previous decoded image.
          scope.animate(
            current,
            [{ clipPath: "inset(0 0 0 100%)" }, { clipPath: "inset(0)" }],
            { duration: duration("reveal"), easing: easing() },
            release,
          );
        } else release();
      } catch {
        if (token === epoch && !scope.disposed) {
          release();
          status.textContent =
            "تعذّر تحميل الصورة. بقيت المعاينة السابقة؛ روابط الاستفسار متاحة. يمكن إعادة المحاولة بزر المعاينة.";
        }
      }
    }
    for (const button of buttons) {
      scope.listen(
        button,
        "click",
        () => void choose(button.dataset.villaSelect!),
      );
      scope.listen(button, "pointerenter", () => {
        if (wide.matches && policy.fine && !policy.reduced && !policy.paused)
          cancelHover = scope.later(
            () => void choose(button.dataset.villaSelect!),
            150,
          );
      });
      scope.listen(button, "pointerleave", () => cancelHover?.());
    }
    scope.listen(wide, "change", cancel);
    watchPolicy(scope, (p) => {
      policy = p;
      if (p.reduced || p.paused || !p.visible || p.suspended) {
        cancel();
      }
    });
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) cancel();
    });
    observer.observe(root);
    scope.observe(observer);
    scope.cleanups.push(() => {
      cancel();
      delete root.dataset.indexReady;
    });
    return () => scope.dispose();
  }, []);
  return null;
}
