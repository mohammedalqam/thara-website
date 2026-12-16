"use client";

import { useEffect } from "react";
import { MotionScope, easing } from "@/components/motion/scope";
import { watchPolicy, type MotionPolicy } from "@/components/motion/policy";

export function OwnersMotion() {
  useEffect(() => {
    if (!("IntersectionObserver" in window) || !Element.prototype.animate) return;
    const scope = new MotionScope("R16-owners");
    let policy: MotionPolicy | undefined;
    const actors = document.querySelectorAll<HTMLElement>(
      '[data-owner-motion="hero"] [data-detail-image], [data-owner-motion="line"]',
    );
    const seen = new Set<HTMLElement>();
    const visible = new Set<HTMLElement>();
    const allowed = () => innerWidth >= 1024 &&
      (window.visualViewport?.scale ?? 1) <= 1.01 &&
      parseFloat(getComputedStyle(document.documentElement).fontSize) <= 20 &&
      policy && !policy.reduced && !policy.paused && !policy.suspended && policy.visible;

    async function reveal(target: HTMLElement) {
      if (seen.has(target) || !allowed() || !target.getClientRects().length) return;
      seen.add(target);
      const photo = target.hasAttribute("data-detail-image");
      try { await target.querySelector("img")?.decode(); } catch { return; }
      if (scope.disposed || !visible.has(target) || !allowed()) return;
      scope.animate(target,
        photo
          ? [{ clipPath: "inset(0 0 0 7%)" }, { clipPath: "inset(0)" }]
          : [{ transform: "scaleX(0)" }, { transform: "scaleX(1)" }],
        { duration: photo ? 540 : 420, easing: easing() });
    }

    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        const target = entry.target as HTMLElement;
        if (entry.isIntersecting && entry.intersectionRatio >= .2) {
          visible.add(target);
          void reveal(target);
        } else {
          visible.delete(target);
          for (const animation of scope.animations) {
            if ((animation.effect as KeyframeEffect | null)?.target === target) animation.cancel();
          }
        }
      }
    }, { threshold: [0, .2] });
    scope.observe(observer);
    watchPolicy(scope, (state) => { policy = state; if (!allowed()) scope.settle(); });
    actors.forEach((actor) => observer.observe(actor));
    return () => scope.dispose();
  }, []);
  return null;
}
