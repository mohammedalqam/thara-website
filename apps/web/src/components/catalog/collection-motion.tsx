"use client";

import { useEffect } from "react";
import { MotionScope, easing } from "@/components/motion/scope";
import { watchPolicy, type MotionPolicy } from "@/components/motion/policy";

/** DEC-ART-01 / Document 06 §12. Only optional, one-shot visual enhancements. */
export function CollectionMotion() {
  useEffect(() => {
    if (!("IntersectionObserver" in window) || !Element.prototype.animate) return;
    const scope = new MotionScope("R13-C02-C05");
    let policy: MotionPolicy | undefined;
    const desktop = () => window.matchMedia("(min-width: 900px)").matches;
    const allowed = () =>
      desktop() && (window.visualViewport?.scale ?? 1) <= 1.01 &&
      parseFloat(getComputedStyle(document.documentElement).fontSize) <= 20 &&
      policy && !policy.reduced && !policy.paused &&
      policy.visible && !policy.suspended;
    const visible = new Map<Element, boolean>();
    const seen = new Set<Element>();
    const actors = document.querySelectorAll<HTMLElement>(
      '[data-collection-visual="C02"], [data-collection-copy="C05"]',
    );
    const reveal = async (target: HTMLElement) => {
      if (seen.has(target)) return;
      seen.add(target);
      if (!allowed()) return;
      const image = target.querySelector("img");
      try {
        await image?.decode();
      } catch {
        return;
      }
      if (scope.disposed || !allowed() || !visible.get(target)) return;
      const isFeatured = target.dataset.collectionVisual === "C02";
      scope.animate(
        target,
        isFeatured
          ? [{ clipPath: "inset(0 0 0 8%)" }, { clipPath: "inset(0)" }]
          : [{ transform: "translateY(12px)" }, { transform: "translateY(0)" }],
        { duration: isFeatured ? 520 : 420, easing: easing() },
      );
    };
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          visible.set(entry.target, entry.isIntersecting);
          if (!entry.isIntersecting) {
            for (const animation of scope.animations) {
              if ((animation.effect as KeyframeEffect | null)?.target === entry.target)
                animation.cancel();
            }
            continue;
          }
          const target = entry.target as HTMLElement;
          const threshold = target.dataset.collectionVisual ? 0.3 : 0.2;
          if (entry.intersectionRatio >= threshold) void reveal(target);
        }
      },
      { threshold: [0, 0.2, 0.3] },
    );
    scope.observe(observer);
    watchPolicy(scope, (state) => {
      policy = state;
      if (!allowed()) scope.settle();
    });
    actors.forEach((actor) => observer.observe(actor));
    return () => scope.dispose();
  }, []);
  return null;
}
