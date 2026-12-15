/** Local, cancellable resources. No global kill, permanent RAF, or booking state. */
export type MotionSnapshot = {
  scopes: number;
  listeners: number;
  observers: number;
  timers: number;
  frames: number;
  animations: number;
  triggers: number;
  ids: string[];
};
type Debug = {
  snapshot: () => MotionSnapshot;
  triggers?: () => number;
  engineLoaded?: boolean;
};
declare global {
  interface Window {
    __THARA_MOTION__?: Debug;
  }
}
const scopes = new Set<MotionScope>();
export function snapshot(): MotionSnapshot {
  const all = [...scopes];
  return {
    scopes: all.length,
    listeners: all.reduce((n, s) => n + s.listeners.size, 0),
    observers: all.reduce((n, s) => n + s.observers.size, 0),
    timers: all.reduce((n, s) => n + s.timers.size, 0),
    frames: all.reduce((n, s) => n + s.frames.size, 0),
    animations: all.reduce((n, s) => n + s.animations.size, 0),
    triggers: window.__THARA_MOTION__?.triggers?.() ?? 0,
    ids: all.map((s) => s.id),
  };
}
export class MotionScope {
  readonly listeners = new Set<() => void>();
  readonly observers = new Set<() => void>();
  readonly timers = new Set<ReturnType<typeof setTimeout>>();
  readonly frames = new Set<number>();
  readonly animations = new Set<Animation>();
  readonly cleanups: (() => void)[] = [];
  disposed = false;
  constructor(readonly id: string) {
    scopes.add(this);
    window.__THARA_MOTION__ ??= { snapshot };
  }
  listen(
    target: EventTarget,
    type: string,
    listener: EventListener,
    options?: AddEventListenerOptions,
  ) {
    target.addEventListener(type, listener, options);
    const remove = () => {
      target.removeEventListener(type, listener, options);
      this.listeners.delete(remove);
    };
    this.listeners.add(remove);
    return remove;
  }
  observe(observer: { disconnect: () => void }) {
    const remove = () => {
      observer.disconnect();
      this.observers.delete(remove);
    };
    this.observers.add(remove);
    return remove;
  }
  later(fn: () => void, delay: number) {
    const timer = setTimeout(() => {
      this.timers.delete(timer);
      if (!this.disposed) fn();
    }, delay);
    this.timers.add(timer);
    return () => {
      clearTimeout(timer);
      this.timers.delete(timer);
    };
  }
  frame(fn: () => void) {
    const frame = requestAnimationFrame(() => {
      this.frames.delete(frame);
      if (!this.disposed) fn();
    });
    this.frames.add(frame);
    return frame;
  }
  animate(
    el: HTMLElement,
    frames: Keyframe[],
    options: KeyframeAnimationOptions,
    done?: () => void,
  ) {
    if (this.disposed || !el.animate) {
      done?.();
      return;
    }
    const animation = el.animate(frames, options);
    this.animations.add(animation);
    animation.onfinish = () => {
      this.animations.delete(animation);
      done?.();
      animation.cancel();
    };
    animation.oncancel = () => {
      this.animations.delete(animation);
    };
    return animation;
  }
  settle() {
    for (const a of [...this.animations]) a.cancel();
    // cancel events arrive asynchronously; ownership is already settled synchronously.
    this.animations.clear();
    for (const f of this.frames) cancelAnimationFrame(f);
    this.frames.clear();
  }
  dispose() {
    if (this.disposed) return;
    this.disposed = true;
    this.settle();
    for (const t of this.timers) clearTimeout(t);
    this.timers.clear();
    for (const remove of [...this.listeners]) remove();
    for (const remove of [...this.observers]) remove();
    for (const cleanup of this.cleanups.reverse()) cleanup();
    scopes.delete(this);
  }
}
export function duration(token: string) {
  const s = getComputedStyle(document.documentElement)
    .getPropertyValue(`--motion-${token}`)
    .trim();
  return parseFloat(s) * (s.endsWith("ms") ? 1 : 1000);
}
export function easing() {
  return getComputedStyle(document.documentElement)
    .getPropertyValue("--ease-enter")
    .trim();
}
