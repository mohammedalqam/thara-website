"use client";
import { useEffect } from "react";
import { mountReveal } from "@/components/motion/reveal";
import { MotionScope, duration, easing } from "@/components/motion/scope";
import { watchPolicy, type MotionPolicy } from "@/components/motion/policy";
export function CompletionMotion() {
  useEffect(() => {
    const closing = document.querySelector<HTMLElement>("[data-home-closing]");
    let alive = true;
    let mountedClosing = false;
    let finishClosing = () => {};
    const lastImage = closing?.querySelector<HTMLImageElement>("img");
    const readyClosing = async () => {
      try {
        await lastImage?.decode();
      } catch {
        return;
      }
      if (!alive || !closing || mountedClosing) return;
      mountedClosing = true;
      finishClosing = mountReveal(closing, "S04");
    };
    // Keep native lazy loading. Decode only a loaded image, never pull the footer
    // into the initial critical path just to play its reveal.
    if (lastImage?.complete && lastImage.naturalWidth) void readyClosing();
    else lastImage?.addEventListener("load", readyClosing, { once: true });
    const scope = new MotionScope("home-quiet");
    let policy: MotionPolicy;
    const seen = new Set<Element>();
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const target = entry.target as HTMLElement;
          if (!entry.isIntersecting) continue;
          if (seen.has(target)) continue;
          seen.add(target);
          if (
            policy &&
            !policy.reduced &&
            !policy.paused &&
            policy.visible &&
            !policy.suspended &&
            typeof target.animate === "function"
          )
            scope.animate(
              target,
              [
                { transform: `translateY(${target.dataset.homeQuiet}px)` },
                { transform: "translateY(0)" },
              ],
              { duration: duration("reveal"), easing: easing() },
            );
        }
      },
      { threshold: 0.2 },
    );
    scope.observe(observer);
    document
      .querySelectorAll<HTMLElement>("[data-home-quiet]")
      .forEach((e) => observer.observe(e));
    watchPolicy(scope, (p) => {
      policy = p;
      if (p.reduced || p.paused || !p.visible || p.suspended) scope.settle();
    });
    return () => {
      alive = false;
      lastImage?.removeEventListener("load", readyClosing);
      finishClosing();
      scope.dispose();
    };
  }, []);
  return null;
}
