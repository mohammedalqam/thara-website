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
      (window.visualViewport?.scale ?? 1) <= 1.01 &&
      parseFloat(getComputedStyle(document.documentElement).fontSize) <= 20;
    const seen = new Set<HTMLElement>();
    const visible = new Set<HTMLElement>();
    const overlays = new Set<HTMLElement>();
    const targets = document.querySelectorAll<HTMLElement>(
      '[data-detail-image="a-hero"], [data-detail-image="a-room"]',
    );
    const clear = () => {
      scope.settle();
      for (const layer of overlays) layer.remove();
      overlays.clear();
    };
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
      if (hero) {
        // A01: the LCP picture remains fully painted. Only an ephemeral 8% sand edge retracts.
        const edge = document.createElement("span");
        edge.setAttribute("aria-hidden", "true");
        edge.setAttribute("data-featured-edge", "");
        target.append(edge);
        overlays.add(edge);
        scope.animate(edge, [
          { clipPath: "inset(0 0 0 92%)" },
          { clipPath: "inset(0 0 0 100%)" },
        ], { duration: 680, easing: easing() }, () => { edge.remove(); overlays.delete(edge); });
        const title = document.querySelector<HTMLElement>("[data-featured-title]");
        if (title) scope.animate(title, [
          { transform: "translateY(12px)" },
          { transform: "translateY(0)" },
        ], { duration: 360, delay: 80, easing: easing() });
      } else {
        // A03: the actual portrait/detail, not the wide living-room image.
        scope.animate(target, [
          { clipPath: "inset(0 0 0 6%)" },
          { clipPath: "inset(0)" },
        ], { duration: 480, easing: easing() });
      }
    }
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        const target = entry.target as HTMLElement;
        const threshold = target.dataset.detailImage === "a-hero" ? .2 : .25;
        if (entry.isIntersecting && entry.intersectionRatio >= threshold) {
          visible.add(target);
          void reveal(target);
        } else {
          visible.delete(target);
          for (const animation of scope.animations) {
            const actor = (animation.effect as KeyframeEffect | null)?.target;
            if (actor === target || (actor instanceof Node && target.contains(actor))) animation.cancel();
          }
          if (target.dataset.detailImage === "a-hero") {
            for (const edge of overlays) edge.remove();
            overlays.clear();
          }
        }
      }
    }, { threshold: [0, .2, .25] });
    scope.observe(observer);
    watchPolicy(scope, (state) => {
      policy = state;
      if (!allowed()) clear();
    });
    targets.forEach((target) => observer.observe(target));
    return () => { clear(); scope.dispose(); };
  }, []);
  return null;
}
