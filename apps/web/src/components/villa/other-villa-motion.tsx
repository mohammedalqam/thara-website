"use client";

import { useEffect } from "react";
import { MotionScope, easing } from "@/components/motion/scope";
import { watchPolicy, type MotionPolicy } from "@/components/motion/policy";

export function OtherVillaMotion({ recipe }: { recipe: "horizon" | "edge" | "album" }) {
  useEffect(() => {
    if (!("IntersectionObserver" in window) || !Element.prototype.animate) return;
    const target = document.querySelector<HTMLElement>(`[data-recipe-motion="${recipe}"] [data-detail-image]`);
    if (!target) return;
    const scope = new MotionScope(`R15-${recipe}`);
    let policy: MotionPolicy | undefined;
    let seen = false;
    let visible = false;
    const allowed = () => innerWidth >= 1024 && (window.visualViewport?.scale ?? 1) <= 1.01 &&
      (recipe === "album" || parseFloat(getComputedStyle(document.documentElement).fontSize) <= 20) &&
      policy && !policy.reduced && !policy.paused && !policy.suspended && policy.visible;
    let edgeLayer: HTMLElement | undefined;
    const settle = () => { scope.settle(); edgeLayer?.remove(); edgeLayer = undefined; };
    const reveal = async () => {
      if (seen || !allowed()) return;
      seen = true;
      try { await target.querySelector("img")?.decode(); } catch { return; }
      if (scope.disposed || !visible || !allowed()) return;
      if (recipe === "edge") {
        // Document 06 §14: animate a secondary architectural edge, never the LCP image.
        const layer = document.createElement("span");
        layer.setAttribute("data-anaqa-edge", "");
        layer.setAttribute("aria-hidden", "true");
        target.append(layer);
        edgeLayer = layer;
        scope.animate(layer, [{clipPath: "inset(0 0 0 94%)"}, {clipPath: "inset(0 0 0 100%)"}], { duration: 540, easing: easing() }, () => { layer.remove(); edgeLayer = undefined; });
        return;
      }
      const frames = recipe === "horizon"
        ? [{ transform: "translateY(16px)" }, { transform: "translateY(0)" }]
        : [{ clipPath: "inset(0 0 0 5%)" }, { clipPath: "inset(0)" }];
      scope.animate(target, frames, { duration: 420, easing: easing() });
    };
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting && entry.intersectionRatio >= .2;
      if (visible) void reveal();
      else settle();
    }, { threshold: [0, .2] });
    scope.observe(observer);
    watchPolicy(scope, (state) => { policy = state; if (!allowed()) settle(); });
    observer.observe(target);
    return () => { settle(); scope.dispose(); };
  }, [recipe]);
  return null;
}
