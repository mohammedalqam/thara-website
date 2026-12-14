import { MotionScope } from "./scope";
import { watchPolicy, type MotionPolicy } from "./policy";
// ScrollTrigger was exercised, then rejected: its permanent repaint RAF and
// repeated orientation listeners conflict with the lifecycle budget. Native
// sticky + a paused GSAP Core timeline gives the same verified 42/72/100 path.
let sdk: Promise<typeof import("gsap")> | undefined;
export function mountPin(host: HTMLElement) {
  const scope = new MotionScope("S02");
  const frame = host.querySelector<HTMLElement>("[data-pin-frame]")!;
  const media = host.querySelector<HTMLElement>("[data-pin-media]")!;
  let policy: MotionPolicy;
  let near = false;
  let initialized = false;
  let pending = false;
  let epoch = 0;
  let release: (() => void) | undefined;
  let setProgress: ((p: number) => void) | undefined;
  let queued = false;
  let start = 0;
  let range = 1;
  function offset() {
    return (
      parseFloat(
        getComputedStyle(document.documentElement).getPropertyValue(
          "--header-height",
        ),
      ) *
        parseFloat(getComputedStyle(document.documentElement).fontSize) +
      16
    );
  }
  function measure() {
    if (scope.disposed) return;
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
      !setProgress ||
      !policy.pin ||
      !policy.visible ||
      policy.suspended ||
      !near
    )
      return;
    const progress = Math.min(1, Math.max(0, (scrollY - start) / range));
    setProgress(progress);
    host.dataset.progress = progress.toFixed(3);
  }
  function request() {
    if (scope.disposed || queued || !setProgress) return;
    queued = true;
    scope.frame(draw);
  }
  function clear() {
    epoch++;
    release?.();
    release = undefined;
    setProgress = undefined;
    queued = false;
    scope.settle();
    media.style.clipPath = "inset(0)";
    media.style.transform = "none";
    media.style.removeProperty("will-change");
    host.dataset.pin = "static";
  }
  async function update() {
    if (!policy) return;
    const reserve =
      policy.pin &&
      (initialized || host.getBoundingClientRect().top >= offset());
    host.dataset.pinEligible = String(reserve);
    measure();
    if (!reserve || !policy.visible || policy.suspended || !near) {
      clear();
      return;
    }
    if (release) {
      request();
      return;
    }
    if (pending) return;
    pending = true;
    const intent = ++epoch;
    try {
      const { gsap } = await (sdk ??= import("gsap"));
      pending = false;
      if (window.__THARA_MOTION__) window.__THARA_MOTION__.engineLoaded = true;
      if (
        scope.disposed ||
        intent !== epoch ||
        !policy.pin ||
        !policy.visible ||
        policy.suspended ||
        !near
      )
        return;
      gsap.config({ autoSleep: 5 });
      media.style.willChange = "transform, clip-path";
      const context = gsap.context(() => {
        const timeline = gsap.timeline({ paused: true });
        timeline
          .fromTo(
            media,
            { clipPath: "inset(0% 0% 0% 58%)", scale: 1.06, force3D: false },
            {
              clipPath: "inset(0% 0% 0% 28%)",
              scale: 1.035,
              duration: 0.45,
              ease: "none",
            },
          )
          .to(media, {
            clipPath: "inset(0% 0% 0% 0%)",
            scale: 1,
            duration: 0.55,
            ease: "none",
          });
        setProgress = (p) => {
          timeline.progress(p);
        };
      }, host);
      initialized = true;
      host.dataset.pin = "active";
      release = () => context.revert();
      draw();
    } catch {
      pending = false;
      clear();
      host.dataset.pin = "fallback";
    }
  }
  const io = new IntersectionObserver(
    (entries) => {
      near = entries[0]?.isIntersecting ?? false;
      void update();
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
    void update();
  });
  scope.cleanups.push(clear);
  scope.cleanups.push(() => {
    frame.style.removeProperty("position");
  });
  return () => scope.dispose();
}
