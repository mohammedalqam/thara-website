"use client";
import { useEffect } from "react";
import { MotionScope, duration, easing } from "@/components/motion/scope";
import { watchPolicy, type MotionPolicy } from "@/components/motion/policy";

/** R05 enhancement only. All content and both final poses already exist in SSR. */
export function StoryMotion() {
  useEffect(() => {
    const host = document.querySelector<HTMLElement>('[data-home-story="H02"]');
    const rule = host?.querySelector<HTMLElement>("[data-story-rule]");
    const detail = document.querySelector<HTMLElement>("[data-story-detail]");
    const visual = detail?.querySelector<HTMLElement>(
      "[data-story-detail-visual]",
    );
    const place = document.querySelector<HTMLElement>(
      '[data-home-story="H03"]',
    );
    const depthFrame = place?.querySelector<HTMLElement>(
      "[data-story-depth-frame]",
    );
    if (!host || !rule || !detail || !visual || !place || !depthFrame) return;
    const scope = new MotionScope("H02-H03");
    type Actor = {
      host: HTMLElement;
      target: HTMLElement;
      threshold: number;
      kind: "rule" | "detail";
      done: boolean;
      pending: boolean;
    };
    const actors: Actor[] = [
      {
        host,
        target: rule,
        threshold: 0.3,
        kind: "rule",
        done: false,
        pending: false,
      },
      {
        host: detail,
        target: visual,
        threshold: 0.2,
        kind: "detail",
        done: false,
        pending: false,
      },
    ];
    const entries = new Map<Element, IntersectionObserverEntry>();
    let policy: MotionPolicy;
    const allowed = () =>
      policy &&
      !policy.reduced &&
      !policy.paused &&
      policy.visible &&
      !policy.suspended;
    const inView = (a: Actor) =>
      (entries.get(a.host)?.intersectionRatio ?? 0) >= a.threshold &&
      !!entries.get(a.target)?.isIntersecting;
    const finish = (a: Actor, state: string) => {
      a.done = true;
      a.target.dataset.storyMotion = state;
      a.target.style.removeProperty("will-change");
    };
    const start = async (a: Actor) => {
      if (a.done || a.pending) return;
      a.pending = true;
      if (a.kind === "detail") {
        const image = a.target.querySelector<HTMLImageElement>("img");
        try {
          await image?.decode();
        } catch {
          if (!scope.disposed) finish(a, "image-fallback");
          return;
        }
      }
      if (scope.disposed || a.done) return;
      // Decode may finish after a fast scroll, a modal or a preference change.
      if (!allowed() || !inView(a)) {
        finish(a, "static");
        return;
      }
      a.done = true;
      a.target.dataset.storyMotion = "running";
      a.target.dataset.storyRuns = "1";
      const from =
        a.kind === "rule"
          ? "scaleX(0)"
          : `translateY(${innerWidth >= 900 ? 18 : 8}px)`;
      const to = a.kind === "rule" ? "scaleX(1)" : "translateY(0)";
      a.target.style.willChange = "transform";
      try {
        scope.animate(
          a.target,
          [{ transform: from }, { transform: to }],
          { duration: duration("reveal"), easing: easing() },
          () => finish(a, "complete"),
        );
      } catch {
        finish(a, "static");
      }
    };
    const update = () => {
      if (!policy) return;
      const depth =
        allowed() &&
        entries.get(depthFrame)?.isIntersecting &&
        policy.fine &&
        innerWidth >= 1100 &&
        (window.visualViewport?.scale ?? 1) <= 1.01 &&
        parseFloat(getComputedStyle(document.documentElement).fontSize) <= 20 &&
        CSS.supports("animation-timeline: view()");
      place.dataset.storyDepth = depth ? "on" : "off";
      if (!allowed()) {
        scope.settle();
        for (const a of actors) {
          a.target.style.removeProperty("will-change");
          if (a.done || entries.get(a.target)?.isIntersecting)
            finish(a, "static");
        }
        return;
      }
      for (const a of actors) {
        const entry = entries.get(a.target);
        if (entry && !entry.isIntersecting) {
          if (entry.boundingClientRect.bottom <= 0) finish(a, "skipped");
          else if (a.done) finish(a, "static");
          // Cancel only the animation owned by this visual, never H01/S01.
          for (const animation of scope.animations) {
            if (
              (animation.effect as KeyframeEffect | null)?.target === a.target
            )
              animation.cancel();
          }
          a.target.style.removeProperty("will-change");
        } else if (inView(a)) void start(a);
      }
    };
    const observer = new IntersectionObserver(
      (observed) => {
        for (const entry of observed) entries.set(entry.target, entry);
        update();
      },
      { threshold: [0, 0.2, 0.3, 1] },
    );
    for (const a of actors) {
      observer.observe(a.host);
      observer.observe(a.target);
    }
    scope.observe(observer);
    observer.observe(depthFrame);
    watchPolicy(scope, (state) => {
      policy = state;
      update();
    });
    scope.cleanups.push(() => {
      for (const a of actors) a.target.style.removeProperty("will-change");
      delete place.dataset.storyDepth;
    });
    return () => scope.dispose();
  }, []);
  return null;
}
