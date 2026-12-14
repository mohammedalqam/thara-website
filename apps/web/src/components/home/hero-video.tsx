"use client";
import { useEffect, useRef, useState } from "react";
import { MotionScope, duration, easing } from "@/components/motion/scope";
import { readPolicy, watchPolicy } from "@/components/motion/policy";

type Network = {
  saveData?: boolean;
  effectiveType?: string;
  addEventListener?: EventTarget["addEventListener"];
  removeEventListener?: EventTarget["removeEventListener"];
};
type HeroSession = { seen: boolean; userPaused: boolean };
const memorySession: HeroSession = { seen: false, userPaused: false };
function readSession(): HeroSession {
  try {
    return {
      seen: sessionStorage.getItem("thara:h01:seen") === "true",
      userPaused: sessionStorage.getItem("thara:h01:userPaused") === "true",
    };
  } catch {
    return { ...memorySession };
  }
}
function remember(key: keyof HeroSession, value: boolean) {
  memorySession[key] = value;
  try {
    sessionStorage.setItem(`thara:h01:${key}`, String(value));
  } catch {
    /* Functional preferences still work in memory when storage is unavailable. */
  }
}
export function HeroVideo() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const toggleRef = useRef<() => void>(() => {});
  const [playing, setPlaying] = useState(false);
  const [ready, setReady] = useState(false);
  const [failed, setFailed] = useState(false);
  useEffect(() => {
    const video = videoRef.current,
      hero = document.getElementById("opening");
    const poster = document.getElementById(
      "opening-poster",
    ) as HTMLImageElement | null;
    if (!video || !hero || !poster) return;
    const scope = new MotionScope("H01-S01");
    const session = readSession();
    let policy = readPolicy(),
      ratio = 0,
      inView = false,
      manualPause = session.userPaused,
      manualPlay = false,
      firstSeen = session.seen,
      source = "",
      epoch = 0,
      criticalReady = false,
      idle = 0,
      frame = 0,
      failedSource = false,
      wantsPlay = false;
    const connection = (navigator as Navigator & { connection?: Network })
      .connection;
    const economical = () =>
      !!connection?.saveData ||
      /^(slow-)?2g$/.test(connection?.effectiveType ?? "");
    const settle = () => {
      for (const animation of [...scope.animations]) animation.cancel();
      video.style.clipPath = "inset(0 0 0 0%)";
    };
    const choose = () =>
      matchMedia("(min-width: 900px)").matches ? "desktop" : "mobile";
    const stop = () => {
      epoch++;
      wantsPlay = false;
      video.pause();
      setPlaying(false);
      settle();
    };
    const permitted = () =>
      criticalReady &&
      inView &&
      policy.visible &&
      !policy.suspended &&
      !policy.paused &&
      !manualPause &&
      !failedSource &&
      (manualPlay || (!policy.reduced && !economical()));
    const reconcile = () => {
      const selected = `/preview-media/opening-${choose()}.mp4`;
      if (source && source !== selected) {
        stop();
        video.removeAttribute("src");
        video.load();
        source = "";
        setReady(false);
      }
      if (!permitted()) {
        stop();
        return;
      }
      if (source !== selected) {
        source = selected;
        video.src = source;
        video.muted = true;
        video.load();
      }
      if (!video.paused || wantsPlay) return;
      const intent = ++epoch;
      wantsPlay = true;
      video
        .play()
        .then(() => {
          if (scope.disposed || intent !== epoch || !permitted()) {
            if (!wantsPlay) video.pause();
            return;
          }
          wantsPlay = false;
          setFailed(false);
          setPlaying(true);
        })
        .catch(() => {
          if (scope.disposed || intent !== epoch) return;
          wantsPlay = false;
          manualPause = true;
          firstSeen = true;
          remember("seen", true);
          setPlaying(false);
          setFailed(true);
          settle();
        });
    };
    const present = () => {
      if (
        scope.disposed ||
        video.readyState < 2 ||
        video.paused ||
        !permitted()
      )
        return;
      setReady(true);
      hero.dataset.video = "ready";
      if (firstSeen) return;
      firstSeen = true;
      remember("seen", true);
      if (ratio < 0.5 || policy.reduced) {
        settle();
        return;
      }
      const ms = duration(innerWidth >= 900 ? "signature" : "reveal");
      scope.animate(
        video,
        [{ clipPath: "inset(0 0 0 8%)" }, { clipPath: "inset(0 0 0 0%)" }],
        { duration: ms, easing: easing() },
        settle,
      );
      hero.dataset.revealDuration = String(ms);
    };
    const onPlaying = () => {
      if (!permitted()) {
        stop();
        return;
      }
      setPlaying(true);
      if ("requestVideoFrameCallback" in video) {
        frame = video.requestVideoFrameCallback(present);
      } else present();
    };
    scope.listen(video, "playing", onPlaying);
    scope.listen(video, "loadeddata", () => {
      present();
    });
    scope.listen(video, "pause", () => setPlaying(false));
    scope.listen(video, "error", () => {
      failedSource = true;
      stop();
      setReady(false);
      setFailed(true);
      hero.dataset.video = "failed";
    });
    scope.listen(poster, "error", () => {
      hero.dataset.poster = "failed";
    });
    if (poster.complete && poster.naturalWidth === 0)
      hero.dataset.poster = "failed";
    const observer = new IntersectionObserver(
      ([entry]) => {
        ratio = entry.intersectionRatio;
        if (ratio >= 0.5) inView = true;
        else if (ratio < 0.25) inView = false;
        if (ratio < 0.5 && !firstSeen) {
          firstSeen = true;
          remember("seen", true);
        } // Never introduce a late reveal after the visitor has left.
        reconcile();
      },
      { threshold: [0, 0.25, 0.5, 1] },
    );
    observer.observe(hero);
    scope.observe(observer);
    watchPolicy(scope, (next) => {
      if (next.reduced && !policy.reduced) {
        manualPlay = false;
        manualPause = true;
      }
      policy = next;
      reconcile();
    });
    const critical = async () => {
      await Promise.allSettled([poster.decode(), document.fonts.ready]);
      if (document.readyState !== "complete")
        await new Promise<void>((resolve) =>
          scope.listen(window, "load", () => resolve(), { once: true }),
        );
      if (scope.disposed) return;
      scope.frame(() =>
        scope.frame(() => {
          const start = () => {
            if (scope.disposed) return;
            criticalReady = true;
            reconcile();
          };
          if ("requestIdleCallback" in window)
            idle = window.requestIdleCallback(start, { timeout: 1000 });
          else start();
        }),
      );
    };
    void critical();
    toggleRef.current = () => {
      if (!video.paused || wantsPlay) {
        manualPause = true;
        remember("userPaused", true);
        manualPlay = false;
        stop();
      } else {
        manualPause = false;
        remember("userPaused", false);
        manualPlay = true;
        failedSource = false;
        setFailed(false);
        reconcile();
      }
    };
    scope.cleanups.push(() => {
      epoch++;
      toggleRef.current = () => {};
      if (idle) window.cancelIdleCallback?.(idle);
      if (frame) video.cancelVideoFrameCallback?.(frame);
      video.pause();
      video.removeAttribute("src");
      video.load();
    });
    return () => scope.dispose();
  }, []);
  return (
    <>
      <video
        ref={videoRef}
        className="opening-film"
        muted
        playsInline
        loop
        preload="none"
        aria-hidden="true"
        tabIndex={-1}
        data-ready={ready}
      />
      <div className="opening-playback" data-theme="dark">
        <button
          type="button"
          className="opening-play-button"
          onClick={() => toggleRef.current()}
          aria-label={playing ? "إيقاف الفيديو" : "تشغيل الفيديو"}
          aria-pressed={playing}
        >
          <svg
            width="20"
            height="20"
            viewBox="0 0 20 20"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            aria-hidden="true"
          >
            {playing ? (
              <path d="M7 4v12M13 4v12" />
            ) : (
              <path d="m6 3 10 7-10 7Z" />
            )}
          </svg>
          <span>{playing ? "إيقاف الفيديو" : "تشغيل الفيديو"}</span>
        </button>
        <span className="opening-film-note">
          {failed ? "الصورة الثابتة متاحة" : "مونتاج صور مؤقت"}
        </span>
      </div>
    </>
  );
}
