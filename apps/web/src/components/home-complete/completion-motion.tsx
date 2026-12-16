"use client";
import { useEffect } from "react";
import { mountReveal } from "@/components/motion/reveal";
import { MotionScope, duration, easing } from "@/components/motion/scope";
import { watchPolicy, type MotionPolicy } from "@/components/motion/policy";
export function CompletionMotion() {
  useEffect(() => {
    const closing = document.querySelector<HTMLElement>("[data-home-closing]");
    const finishClosing = closing ? mountReveal(closing, "S04") : () => {};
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
      finishClosing();
      scope.dispose();
    };
  }, []);
  return null;
}
