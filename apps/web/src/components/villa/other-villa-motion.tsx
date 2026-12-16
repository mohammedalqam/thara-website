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
      (recipe !== "horizon" || parseFloat(getComputedStyle(document.documentElement).fontSize) <= 20) &&
      policy && !policy.reduced && !policy.paused && !policy.suspended && policy.visible;
    const reveal = async () => {
      if (seen || !allowed()) return;
      seen = true;
      try { await target.querySelector("img")?.decode(); } catch { return; }
      if (scope.disposed || !visible || !allowed()) return;
      const frames = recipe === "horizon"
        ? [{ transform: "translateY(16px)" }, { transform: "translateY(0)" }]
        : [{ clipPath: recipe === "edge" ? "inset(0 0 0 7%)" : "inset(0 0 0 5%)" }, { clipPath: "inset(0)" }];
      scope.animate(target, frames, { duration: recipe === "edge" ? 540 : 420, easing: easing() });
    };
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting && entry.intersectionRatio >= .2;
      if (visible) void reveal();
      else scope.settle();
    }, { threshold: [0, .2] });
    scope.observe(observer);
    watchPolicy(scope, (state) => { policy = state; if (!allowed()) scope.settle(); });
    observer.observe(target);
    return () => scope.dispose();
  }, [recipe]);
  return null;
}
