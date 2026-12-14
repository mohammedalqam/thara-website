import { MotionScope } from "./scope";
export type MotionPolicy = {
  reduced: boolean;
  paused: boolean;
  visible: boolean;
  suspended: boolean;
  fine: boolean;
  pin: boolean;
  pinLayout: boolean;
};
export function readPolicy(): MotionPolicy {
  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const paused =
    document.documentElement.dataset.motion === "paused" ||
    !!document.querySelector("dialog[open]");
  const fine = matchMedia("(pointer: fine)").matches;
  const pinLayout =
    !reduced &&
    fine &&
    innerWidth >= 1200 &&
    innerHeight >= 700 &&
    (window.visualViewport?.scale ?? 1) <= 1.01 &&
    parseFloat(getComputedStyle(document.documentElement).fontSize) <= 20;
  return {
    reduced,
    paused,
    visible: !document.hidden,
    suspended: false,
    fine,
    pinLayout,
    pin: pinLayout && !paused,
  };
}
export function watchPolicy(
  scope: MotionScope,
  onChange: (state: MotionPolicy) => void,
) {
  let suspended = false;
  const update = () => onChange({ ...readPolicy(), suspended });
  for (const query of [
    "(prefers-reduced-motion: reduce)",
    "(pointer: fine)",
    "(min-width: 1200px) and (min-height: 700px)",
  ])
    scope.listen(matchMedia(query), "change", update);
  scope.listen(document, "visibilitychange", update);
  scope.listen(document, "thara:motion-policy", update);
  scope.listen(document, "thara:overlaychange", update);
  if (window.visualViewport)
    scope.listen(window.visualViewport, "resize", update, { passive: true });
  scope.listen(window, "resize", update, { passive: true });
  scope.listen(window, "pagehide", () => {
    suspended = true;
    update();
  });
  scope.listen(window, "pageshow", () => {
    suspended = false;
    update();
  });
  update();
}
export function setPaused(paused: boolean) {
  document.documentElement.dataset.motion = paused ? "paused" : "normal";
  document.dispatchEvent(new Event("thara:motion-policy"));
}
