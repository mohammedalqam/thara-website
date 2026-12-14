import { MotionScope, duration, easing } from "./scope";
import { watchPolicy, type MotionPolicy } from "./policy";
/** A future image adapter must decode before resolving, and mutate the DOM only inside commit. */
export type PreparedPreview = { commit: () => void; release?: () => void };
export type PreparePreview = (
  key: string,
  signal: AbortSignal,
) => Promise<PreparedPreview>;
export function mountIndex(host: HTMLElement, prepare?: PreparePreview) {
  const scope = new MotionScope("S03");
  let epoch = 0,
    sceneVisible = false,
    hoverCancel: (() => void) | undefined,
    pending: AbortController | undefined,
    committed: PreparedPreview | undefined,
    retired: PreparedPreview | undefined,
    policy: MotionPolicy;
  const panel = host.querySelector<HTMLElement>("[data-index-panel]")!,
    label = host.querySelector<HTMLElement>("[data-committed-label]")!,
    previous = host.querySelector<HTMLElement>("[data-index-previous]")!,
    panelLabel = host.querySelector<HTMLElement>("[data-panel-label]")!,
    status = host.querySelector<HTMLElement>("[data-index-status]")!;
  const buttons = [
    ...host.querySelectorAll<HTMLButtonElement>("[data-preview]"),
  ];
  // The lab uses cancellable geometric fixtures. This is not a property-image or booking adapter.
  function fixture(key: string, signal: AbortSignal): Promise<PreparedPreview> {
    return new Promise((resolve, reject) => {
      const abort = () => {
        cancel();
        reject(new DOMException("Cancelled preview", "AbortError"));
      };
      const cancel = scope.later(
        () => {
          signal.removeEventListener("abort", abort);
          if (host.dataset.readinessError === key)
            reject(new Error("fixture readiness failure"));
          else resolve({ commit: () => {} });
        },
        Number(host.dataset.readinessDelay ?? 0),
      );
      signal.addEventListener("abort", abort, { once: true });
    });
  }
  function choose(button: HTMLButtonElement) {
    hoverCancel?.();
    pending?.abort();
    const controller = new AbortController();
    pending = controller;
    const intent = ++epoch,
      key = button.dataset.preview!;
    status.textContent = "جارٍ تجهيز العينة…";
    (prepare ?? fixture)(key, controller.signal)
      .then((asset) => {
        if (scope.disposed || controller.signal.aborted || intent !== epoch) {
          asset.release?.();
          return;
        }
        scope.settle();
        previous.dataset.committed = panel.dataset.committed;
        asset.commit();
        retired?.release?.();
        retired = committed;
        committed = asset;
        panel.dataset.committed = key;
        label.textContent = button.dataset.label!;
        panelLabel.textContent = button.dataset.label!;
        status.textContent =
          "ظهرت العينة المختارة. صور مؤقتة دون إسناد عقار معتمد.";
        for (const b of buttons)
          b.setAttribute("aria-pressed", String(b === button));
        if (
          !sceneVisible ||
          policy.reduced ||
          policy.paused ||
          !policy.visible ||
          policy.suspended
        ) {
          retired?.release?.();
          retired = undefined;
          return;
        }
        scope.animate(
          panel,
          [{ clipPath: "inset(0 0 0 100%)" }, { clipPath: "inset(0)" }],
          { duration: duration("reveal"), easing: easing() },
          () => {
            retired?.release?.();
            retired = undefined;
          },
        );
      })
      .catch((error) => {
        if (
          !scope.disposed &&
          intent === epoch &&
          !controller.signal.aborted &&
          error?.name !== "AbortError"
        )
          status.textContent =
            "تعذّر تجهيز العينة الجديدة. بقيت العينة المعروضة.";
      });
  }
  for (const button of buttons) {
    scope.listen(button, "click", () => choose(button));
    scope.listen(button, "pointerenter", () => {
      if (policy.fine && !policy.reduced && !policy.paused)
        hoverCancel = scope.later(() => choose(button), 150);
    });
    scope.listen(button, "pointerleave", () => hoverCancel?.());
  }
  const io = new IntersectionObserver(([entry]) => {
    sceneVisible = entry.isIntersecting;
    if (!sceneVisible) {
      hoverCancel?.();
      scope.settle();
    }
  });
  scope.observe(io);
  io.observe(host);
  watchPolicy(scope, (p) => {
    policy = p;
    if (p.reduced || p.paused || !p.visible || p.suspended) {
      hoverCancel?.();
      scope.settle();
    }
  });
  scope.cleanups.push(() => {
    epoch++;
    pending?.abort();
    hoverCancel?.();
    retired?.release?.();
    committed?.release?.();
    panel.style.clipPath = "inset(0)";
  });
  return () => scope.dispose();
}
