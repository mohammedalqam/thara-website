"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { mountReveal } from "./reveal";
import { mountIndex } from "./index-preview";
import { mountPin } from "./pin";
import { setPaused } from "./policy";
import { Dialog } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
export function LabControls() {
  const [paused, setPause] = useState(false);
  const [open, setOpen] = useState(false);
  const trigger = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    const root = document.getElementById("motion-lab")!;
    const cleanups = [
      ...root.querySelectorAll<HTMLElement>("[data-reveal]"),
    ].map((el) => mountReveal(el, el.dataset.reveal as "S01" | "S04"));
    cleanups.push(
      mountIndex(
        root.querySelector("[data-motion-index]")!,
        async (key, signal) => {
          const host = root.querySelector<HTMLElement>("[data-motion-index]")!;
          await new Promise<void>((resolve, reject) => {
            const timer = setTimeout(
              () => {
                signal.removeEventListener("abort", abort);
                if (host.dataset.readinessError === key)
                  reject(new Error("fixture readiness failure"));
                else resolve();
              },
              Number(host.dataset.readinessDelay ?? 0),
            );
            const abort = () => {
              clearTimeout(timer);
              reject(new DOMException("Cancelled preview", "AbortError"));
            };
            signal.addEventListener("abort", abort, { once: true });
          });
          const image = new Image();
          image.src = `/preview-media/lab-index-${key}.webp`;
          const cancelImage = () => {
            image.src = "";
          };
          signal.addEventListener("abort", cancelImage, { once: true });
          try {
            await image.decode();
          } finally {
            signal.removeEventListener("abort", cancelImage);
          }
          if (signal.aborted)
            throw new DOMException("Cancelled preview", "AbortError");
          return {
            release: () => {
              image.src = "";
            },
            commit: () => {
              const incoming = host.querySelector<HTMLImageElement>(
                  "[data-index-panel] img",
                )!,
                previous = host.querySelector<HTMLImageElement>(
                  "[data-index-previous] img",
                )!;
              previous.src = incoming.currentSrc || incoming.src;
              incoming.src = image.src;
            },
          };
        },
      ),
      mountPin(root.querySelector("[data-motion-pin]")!),
    );
    return () => {
      for (const cleanup of cleanups) cleanup();
      setPaused(false);
    };
  }, []);
  return (
    <div className="lab-controls">
      <Button
        variant="secondary"
        onClick={() => {
          setPause(!paused);
          setPaused(!paused);
        }}
        aria-pressed={paused}
      >
        {paused ? "استئناف الحركة" : "إيقاف الحركة"}
      </Button>
      <Button ref={trigger} variant="secondary" onClick={() => setOpen(true)}>
        اختبار الحوار والتنقل
      </Button>
      <Link className="text-link" href="/design-system" prefetch={false}>
        نظام التصميم ←
      </Link>
      <Dialog
        open={open}
        onClose={() => setOpen(false)}
        title="التنقل من حوار مفتوح"
        returnFocusRef={trigger}
      >
        <p>
          التنقل ينظّف موارد المختبر ويغلق الحوار ويحرر الصفحة. لا ينتظر حركة
          خروج.
        </p>
        <Link className="text-link" href="/design-system" prefetch={false}>
          انتقل إلى نظام التصميم ←
        </Link>
      </Dialog>
    </div>
  );
}
