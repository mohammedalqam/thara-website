"use client";

import { useEffect } from "react";
import { MotionScope, easing } from "@/components/motion/scope";
import { watchPolicy, type MotionPolicy } from "@/components/motion/policy";

export function VillaDetailMotion() {
  useEffect(() => {
    if (!("IntersectionObserver" in window) || !Element.prototype.animate) return;
    const scope = new MotionScope("R14-featured-detail");
    let policy: MotionPolicy | undefined;
    const allowed = () =>
      innerWidth >= 1024 && policy && !policy.paused && !policy.reduced &&
      !policy.suspended && policy.visible &&
      (window.visualViewport?.scale ?? 1) <= 1.01;
    const seen = new Set<HTMLElement>();
    const visible = new Set<HTMLElement>();
    const targets = document.querySelectorAll<HTMLElement>(
      '[data-detail-image="a-hero"], [data-detail-image="a-living"]',
    );
    async function reveal(target: HTMLElement) {
      if (seen.has(target) || !allowed()) return;
      seen.add(target);
      try {
        await target.querySelector("img")?.decode();
      } catch {
        return;
      }
      if (scope.disposed || !visible.has(target) || !allowed()) return;
      const hero = target.dataset.detailImage === "a-hero";
      scope.animate(target, [
        { clipPath: hero ? "inset(0 0 0 8%)" : "inset(0 0 0 6%)" },
        { clipPath: "inset(0)" },
      ], { duration: hero ? 680 : 480, easing: easing() });
    }
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        const target = entry.target as HTMLElement;
        if (entry.isIntersecting && entry.intersectionRatio >= 0.2) {
          visible.add(target);
          void reveal(target);
        } else {
          visible.delete(target);
          for (const animation of scope.animations) {
            if ((animation.effect as KeyframeEffect | null)?.target === target)
              animation.cancel();
          }
        }
      }
    }, { threshold: [0, 0.2] });
    scope.observe(observer);
    watchPolicy(scope, (state) => {
      policy = state;
      if (!allowed()) scope.settle();
    });
    targets.forEach((target) => observer.observe(target));
    return () => scope.dispose();
  }, []);
  return null;
}
