import { MotionScope, duration, easing } from "./scope";
import { watchPolicy, type MotionPolicy } from "./policy";
/** S01 and S04: only the media changes; the readable DOM never starts hidden. */
export function mountReveal(host: HTMLElement, id: "S01" | "S04") {
  const scope = new MotionScope(id);
  const media = host.querySelector<HTMLElement>("[data-reveal-media]");
  if (!media) return () => scope.dispose();
  let seen = false;
  let ratio = 0;
  let policy: MotionPolicy;
  function settle() {
    scope.settle();
    media!.style.clipPath = "inset(0)";
  }
  function update() {
    if (!policy) return;
    if (
      policy.reduced ||
      policy.paused ||
      !policy.visible ||
      policy.suspended
    ) {
      if (ratio > 0) seen = true;
      settle();
      return;
    }
    if (ratio < (id === "S01" ? 0.5 : 0.25)) return;
    if (seen) return;
    seen = true;
    const clip = id === "S01" ? "inset(0 0 0 8%)" : "inset(0 0 8% 0)";
    scope.animate(
      media!,
      [{ clipPath: clip }, { clipPath: "inset(0)" }],
      {
        duration:
          innerWidth >= 900 ? duration("signature") : duration("reveal"),
        easing: easing(),
      },
      settle,
    );
    host.dataset.revealed = "true";
  }
  const observer = new IntersectionObserver(
    (entries) => {
      ratio = entries[0]?.intersectionRatio ?? 0;
      if (ratio === 0) settle();
      else update();
    },
    { threshold: [0, 0.25, 0.5, 1] },
  );
  scope.observe(observer);
  observer.observe(host);
  watchPolicy(scope, (p) => {
    policy = p;
    update();
  });
  scope.cleanups.push(settle);
  return () => scope.dispose();
}
