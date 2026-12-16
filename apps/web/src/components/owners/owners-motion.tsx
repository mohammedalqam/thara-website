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
      '[data-owner-motion="hero"] [data-detail-image], [data-owner-motion="title"], [data-owner-journey]',
    );
    const seen = new Set<HTMLElement>();
    const visible = new Set<HTMLElement>();
    let heroEdge: HTMLElement | undefined;
    const settle = () => { scope.settle(); heroEdge?.remove(); heroEdge = undefined; };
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
      if (photo) {
        // O01: animate a secondary edge only; never conceal the LCP image.
        const edge = document.createElement("span");
        edge.setAttribute("data-owner-edge", "");
        edge.setAttribute("aria-hidden", "true");
        target.append(edge);
        heroEdge = edge;
        scope.animate(edge, [{clipPath:"inset(0 93% 0 0)"},{clipPath:"inset(0 100% 0 0)"}], {duration:540,easing:easing()}, () => { edge.remove(); heroEdge = undefined; });
      } else if (target.dataset.ownerMotion === "title") {
        scope.animate(target,[{transform:"translateY(12px)"},{transform:"translateY(0)"}],{duration:320,easing:easing()});
      } else {
        const line = target.querySelector<HTMLElement>('[data-owner-motion="line"]');
        if(line?.getClientRects().length) scope.animate(line,[{ transform: "scaleX(0)" }, { transform: "scaleX(1)" }],{duration:420,easing:easing()});
      }
    }

    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        const target = entry.target as HTMLElement;
        const threshold = target.hasAttribute("data-owner-journey") ? .3 : .2;
        if (entry.isIntersecting && entry.intersectionRatio >= threshold) {
          visible.add(target);
          void reveal(target);
        } else {
          visible.delete(target);
          if(target.hasAttribute("data-detail-image")) { heroEdge?.remove(); heroEdge = undefined; }
          for (const animation of scope.animations) {
            const actor = (animation.effect as KeyframeEffect | null)?.target;
            if (actor === target || (actor instanceof Element && target.contains(actor))) animation.cancel();
          }
        }
      }
    }, { threshold: [0, .2, .3] });
    scope.observe(observer);
    watchPolicy(scope, (state) => { policy = state; if (!allowed()) settle(); });
    actors.forEach((actor) => observer.observe(actor));
    return () => { settle(); scope.dispose(); };
  }, []);
  return null;
}
