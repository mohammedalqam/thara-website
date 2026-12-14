import { MotionScope, duration, easing } from "./scope";
import { watchPolicy, type MotionPolicy } from "./policy";
/** Geometric readiness fixtures only. R10 will supply reviewed media, not names. */
export function mountIndex(host: HTMLElement) {
  const scope = new MotionScope("S03");
  let epoch = 0;
  let hoverCancel: (() => void) | undefined;
  let policy: MotionPolicy;
  const panel = host.querySelector<HTMLElement>("[data-index-panel]")!;
  const label = host.querySelector<HTMLElement>("[data-committed-label]")!;
  const previous = host.querySelector<HTMLElement>("[data-index-previous]")!;
  const panelLabel = host.querySelector<HTMLElement>("[data-panel-label]")!;
  const status = host.querySelector<HTMLElement>("[data-index-status]")!;
  const buttons = [
    ...host.querySelectorAll<HTMLButtonElement>("[data-preview]"),
  ];
  function choose(button: HTMLButtonElement) {
    hoverCancel?.();
    const intent = ++epoch;
    status.textContent = "جارٍ تجهيز العينة…";
    scope.later(
      () => {
        if (intent !== epoch) return;
        scope.settle();
        const key = button.dataset.preview!;
        previous.dataset.committed = panel.dataset.committed;
        panel.dataset.committed = key;
        label.textContent = button.dataset.label!;
        panelLabel.textContent = button.dataset.label!;
        status.textContent = "ظهرت العينة المختارة. لا بيانات عقار حقيقية.";
        for (const b of buttons)
          b.setAttribute("aria-pressed", String(b === button));
        if (
          policy.reduced ||
          policy.paused ||
          !policy.visible ||
          policy.suspended
        )
          return;
        scope.animate(
          panel,
          [{ clipPath: "inset(0 0 0 100%)" }, { clipPath: "inset(0)" }],
          { duration: duration("reveal"), easing: easing() },
        );
      },
      Number(host.dataset.readinessDelay ?? 0),
    );
  }
  for (const button of buttons) {
    scope.listen(button, "click", () => choose(button));
    scope.listen(button, "pointerenter", () => {
      if (policy.fine && !policy.reduced && !policy.paused)
        hoverCancel = scope.later(() => choose(button), 150);
    });
    scope.listen(button, "pointerleave", () => hoverCancel?.());
  }
  const io = new IntersectionObserver((entries) => {
    if (!entries[0].isIntersecting) scope.settle();
  });
  scope.observe(io);
  io.observe(host);
  watchPolicy(scope, (p) => {
    policy = p;
    if (p.reduced || p.paused || !p.visible || p.suspended) scope.settle();
  });
  scope.cleanups.push(() => {
    epoch++;
    panel.style.clipPath = "inset(0)";
  });
  return () => scope.dispose();
}
