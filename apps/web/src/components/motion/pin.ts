import { MotionScope } from "./scope";
import { watchPolicy, type MotionPolicy } from "./policy";
/** Native sticky + a paused WAAPI timeline. No SDK, ticker, global pin or scroll replacement. */
export function mountPin(host: HTMLElement) {
  const scope = new MotionScope("S02");
  const media = host.querySelector<HTMLElement>("[data-pin-media]")!;
  let policy: MotionPolicy,
    near = false,
    initialized = false,
    timeline: Animation | undefined,
    queued = false,
    start = 0,
    range = 1;
  function offset() {
    const root = getComputedStyle(document.documentElement);
    return (
      parseFloat(root.getPropertyValue("--header-height")) *
        parseFloat(root.fontSize) +
      16
    );
  }
  function measure() {
    start =
      host.getBoundingClientRect().top +
      scrollY +
      parseFloat(getComputedStyle(host).paddingBlockStart) -
      offset();
    range = innerHeight * 0.75;
    host.dataset.scrollStart = String(start);
    host.dataset.scrollRange = String(range);
  }
  function draw() {
    queued = false;
    if (
      !timeline ||
      !policy.pin ||
      !policy.visible ||
      policy.suspended ||
      !near
    )
      return;
    const progress = Math.min(1, Math.max(0, (scrollY - start) / range));
    timeline.currentTime = progress * 1000;
    host.dataset.progress = progress.toFixed(3);
  }
  function request() {
    if (scope.disposed || queued || !timeline) return;
    queued = true;
    scope.frame(draw);
  }
  function clear() {
    scope.settle();
    timeline = undefined;
    queued = false;
    media.style.clipPath = "inset(0)";
    media.style.transform = "none";
    media.style.removeProperty("will-change");
    host.dataset.pin = "static";
  }
  function update() {
    if (!policy) return;
    // Pausing an overlay must not collapse the reserved scroll geometry.
    const reserve =
      policy.pinLayout &&
      (initialized || host.getBoundingClientRect().top >= offset());
    host.dataset.pinEligible = String(reserve);
    measure();
    if (
      !reserve ||
      !policy.pin ||
      !policy.visible ||
      policy.suspended ||
      !near
    ) {
      clear();
      return;
    }
    if (!timeline) {
      media.style.willChange = "transform, clip-path";
      timeline = media.animate(
        [
          {
            offset: 0,
            clipPath: "inset(0% 0% 0% 58%)",
            transform: "scale(1.06)",
          },
          {
            offset: 0.45,
            clipPath: "inset(0% 0% 0% 28%)",
            transform: "scale(1.035)",
          },
          { offset: 1, clipPath: "inset(0% 0% 0% 0%)", transform: "scale(1)" },
        ],
        { duration: 1000, fill: "both", easing: "linear" },
      );
      timeline.pause();
      scope.animations.add(timeline);
      const own = timeline;
      own.oncancel = () => scope.animations.delete(own);
      initialized = true;
      host.dataset.pin = "active";
    }
    draw();
  }
  const io = new IntersectionObserver(
    ([entry]) => {
      near = entry?.isIntersecting ?? false;
      update();
    },
    { rootMargin: "200px 0px" },
  );
  scope.observe(io);
  io.observe(host);
  const resize = new ResizeObserver(() => {
    measure();
    request();
  });
  scope.observe(resize);
  resize.observe(host.closest("main") ?? host);
  scope.listen(window, "scroll", request, { passive: true });
  watchPolicy(scope, (p) => {
    policy = p;
    update();
  });
  scope.cleanups.push(clear);
  return () => scope.dispose();
}
