import { MotionScope, duration, easing } from "@/components/motion/scope";
import { watchPolicy, type MotionPolicy } from "@/components/motion/policy";

/** H04 owns one aperture. Native sticky reserves only the documented 75vh. */
export function mountFeaturedPin(stage: HTMLElement) {
  const scope = new MotionScope("H04-S02");
  const media = stage.querySelector<HTMLElement>("[data-featured-media]")!;
  const image = media.querySelector<HTMLImageElement>("img")!;
  const frame = stage.querySelector<HTMLElement>("[data-featured-frame]")!;
  let policy: MotionPolicy;
  let near = false,
    ready = false,
    preparing = false,
    failed = false;
  let armed = false,
    passed = false,
    entered = false,
    queued = false;
  let clip: Animation | undefined, scale: Animation | undefined;
  let stopScroll: (() => void) | undefined;
  let lastProgress = 0;
  let start = 0,
    range = 1;
  // Direct deep links keep the initial server geometry, never a late pin above the target.
  const initial = stage.getBoundingClientRect();
  let late = initial.top < innerHeight;
  const offset = () =>
    (document.querySelector(".opening-header")?.getBoundingClientRect()
      .height ?? 80) + 16;
  const allowed = () =>
    policy &&
    !policy.reduced &&
    !policy.paused &&
    policy.visible &&
    !policy.suspended;
  const measure = () => {
    start = stage.getBoundingClientRect().top + scrollY - offset();
    range = Math.min(innerHeight * 0.75, innerHeight * 0.9);
    stage.dataset.scrollStart = String(start);
    stage.dataset.scrollRange = String(range);
  };
  const clear = () => {
    scope.settle();
    clip = undefined;
    scale = undefined;
    queued = false;
    media.style.removeProperty("will-change");
    image.style.removeProperty("will-change");
    stage.dataset.pin = "static";
  };
  const draw = () => {
    queued = false;
    if (!clip || !scale || !allowed() || !near || !policy.pin) return;
    const delta = scrollY - start;
    const p = delta <= 0.5 ? 0 : delta >= range - 0.5 ? 1 : delta / range;
    lastProgress = p;
    clip.currentTime = p * 1000;
    scale.currentTime = p * 1000;
    stage.dataset.progress = p.toFixed(3);
  };
  const update = () => {
    if (!policy || scope.disposed) return;
    // Static phone/reduced fallbacks never install a geometry-reading scroll listener.
    if (policy.pinLayout && near && !failed) {
      stopScroll ??= scope.listen(window, "scroll", onScroll, {
        passive: true,
      });
    } else {
      stopScroll?.();
      stopScroll = undefined;
    }
    const rect = stage.getBoundingClientRect();
    if (!armed && rect.top < offset()) passed = true;
    if (rect.top >= innerHeight) {
      passed = false;
      late = false;
    }
    const wasArmed = armed;
    const supported =
      typeof media.animate === "function" &&
      typeof image.animate === "function" &&
      CSS.supports("position", "sticky") &&
      CSS.supports("clip-path", "inset(0)");
    const eligible =
      supported && policy.pinLayout && ready && !failed && !late && !passed;
    if (!supported || !policy.pinLayout || failed) armed = false;
    else if (eligible && rect.top >= offset()) armed = true;
    stage.dataset.pinEligible = String(armed);
    if (wasArmed && !armed && lastProgress > 0 && lastProgress < 1) {
      const now = frame.getBoundingClientRect();
      if (now.bottom > offset() && now.top < innerHeight) {
        // Preserve the visible frame only when a preference/viewport removes sticky geometry.
        // Normal scrolling and deep-link navigation are never intercepted.
        window.scrollBy(0, now.top - offset());
      }
    }
    measure();
    if (!armed || !policy.pin || !allowed() || !near) {
      clear();
      return;
    }
    if (!clip) {
      media.style.willChange = "clip-path";
      image.style.willChange = "transform";
      clip = scope.animate(
        media,
        [
          { offset: 0, clipPath: "inset(0% 0% 0% 58%)" },
          { offset: 0.45, clipPath: "inset(0% 0% 0% 28%)" },
          { offset: 1, clipPath: "inset(0% 0% 0% 0%)" },
        ],
        { duration: 1000, fill: "both", easing: "linear" },
      );
      scale = scope.animate(
        image,
        [
          { offset: 0, transform: "scale(1.06)" },
          { offset: 0.45, transform: "scale(1.035)" },
          { offset: 1, transform: "scale(1)" },
        ],
        { duration: 1000, fill: "both", easing: "linear" },
      );
      clip?.pause();
      scale?.pause();
      stage.dataset.pin = "active";
    }
    draw();
  };
  const prepare = async () => {
    if (preparing || ready || failed) return;
    preparing = true;
    try {
      await Promise.all([image.decode(), document.fonts.ready]);
      if (scope.disposed) return;
      ready = true;
      stage.dataset.mediaReady = "true";
      update();
    } catch {
      if (scope.disposed) return;
      failed = true;
      stage.dataset.mediaFailed = "true";
      update();
    }
  };
  const enterTablet = () => {
    if (entered || armed || !allowed()) return;
    entered = true;
    if (
      innerWidth < 600 ||
      innerWidth >= 1200 ||
      !ready ||
      failed ||
      parseFloat(getComputedStyle(document.documentElement).fontSize) > 20 ||
      (window.visualViewport?.scale ?? 1) > 1.01
    )
      return;
    scope.animate(
      media,
      [{ clipPath: "inset(0% 0% 0% 20%)" }, { clipPath: "inset(0)" }],
      { duration: duration("reveal"), easing: easing() },
    );
    stage.dataset.tabletReveal = "1";
  };
  const io = new IntersectionObserver(
    ([entry]) => {
      near = entry.isIntersecting;
      if (near) void prepare();
      update();
    },
    { rootMargin: "600px 0px" },
  );
  scope.observe(io);
  io.observe(stage);
  const entryIO = new IntersectionObserver(
    ([entry]) => {
      if (entry.isIntersecting) enterTablet();
      else if (entered && !armed) clear();
    },
    { threshold: [0, 0.2] },
  );
  scope.observe(entryIO);
  entryIO.observe(frame);
  const resize = new ResizeObserver(() => {
    measure();
    update();
  });
  scope.observe(resize);
  resize.observe(stage.closest("main") ?? stage);
  function onScroll() {
    if (!armed) {
      if (near && stage.getBoundingClientRect().top < offset()) passed = true;
      return;
    }
    if (queued || !near || !allowed() || !clip) return;
    queued = true;
    scope.frame(draw);
  }
  scope.listen(image, "error", () => {
    failed = true;
    stage.dataset.mediaFailed = "true";
    update();
  });
  watchPolicy(scope, (p) => {
    policy = p;
    update();
  });
  scope.cleanups.push(() => {
    stopScroll?.();
    stopScroll = undefined;
    clear();
    stage.dataset.pinEligible = "false";
    delete stage.dataset.progress;
  });
  return () => scope.dispose();
}
