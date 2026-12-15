"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import type { GalleryImage } from "@/content/gallery-preview";
import { gallerySizes } from "./gallery-media";

export type Direction = "next" | "previous";
export type PendingImage = {
  index: number;
  direction: Direction;
  src: string;
  token: number;
};
type State = {
  current: number;
  pending: PendingImage | null;
  status: "ready" | "loading" | "revealing" | "error";
};
// Per-document navigation memory: identifiers only, no media objects, storage, or visitor data.
// A reload creates a new document; a client-side Back restores the last committed photograph.
const selections = new Map<string, string>();

/** One bounded, abortable request. Decode, not just download, is the readiness boundary. */
export function decodeGalleryImage(
  item: GalleryImage,
  expanded: boolean,
  signal: AbortSignal,
): Promise<string> {
  return new Promise((resolve, reject) => {
    if (signal.aborted) {
      reject(new DOMException("Superseded gallery intent", "AbortError"));
      return;
    }
    const image = new Image();
    const picture = document.createElement("picture");
    const source = expanded ? null : document.createElement("source");
    const release = () => {
      image.onload = null;
      image.onerror = null;
      signal.removeEventListener("abort", abort);
      // Connected picture ownership lets the browser unregister responsive viewport
      // listeners on removal. A detached Image with srcset is retained by Chromium's
      // MediaQueryMatcher even after decode. The current URL is captured before release.
      source?.removeAttribute("srcset");
      image.removeAttribute("srcset");
      image.removeAttribute("sizes");
      image.removeAttribute("src");
      picture.remove();
    };
    const abort = () => {
      release();
      reject(new DOMException("Superseded gallery intent", "AbortError"));
    };
    signal.addEventListener("abort", abort, { once: true });
    image.onload = async () => {
      try {
        await image.decode();
        if (signal.aborted) return;
        const source = image.currentSrc || image.src;
        release();
        resolve(source);
      } catch (error) {
        release();
        reject(error);
      }
    };
    image.onerror = () => {
      release();
      reject(new Error("Gallery image unavailable"));
    };
    image.decoding = "async";
    image.fetchPriority = expanded ? "auto" : "low";
    picture.hidden = true;
    picture.setAttribute("aria-hidden", "true");
    picture.style.display = "none";
    if (source) picture.append(source);
    picture.append(image);
    document.body.append(picture);
    if (expanded) image.src = item.expanded;
    else {
      source!.media = "(min-width: 900px)";
      source!.sizes = gallerySizes.desktop;
      source!.srcset = `${item.desktopSmall} 960w, ${item.desktop} 1440w`;
      image.alt = "";
      image.sizes = gallerySizes.mobile;
      image.srcset = `${item.mobileSmall} 480w, ${item.mobile} 800w`;
      image.src = item.mobileSmall;
    }
  });
}

/** Shared selection contract for H06 and future galleries; no route, booking, or scroll ownership. */
export function useGallery(
  items: readonly GalleryImage[],
  near: boolean,
  galleryKey: string,
) {
  const [state, setState] = useState<State>(() => ({
    current: Math.max(
      0,
      items.findIndex((item) => item.id === selections.get(galleryKey)),
    ),
    pending: null,
    status: "ready",
  }));
  const committed = useRef(state.current);
  const intent = useRef(state.current);
  const sequence = useRef(0);
  const request = useRef<AbortController | null>(null);
  const lastExpanded = useRef(false);
  const complete = useCallback(
    (token: number, index: number) => {
      if (sequence.current !== token) return;
      committed.current = index;
      selections.set(galleryKey, items[index].id);
      setState({ current: index, pending: null, status: "ready" });
    },
    [galleryKey, items],
  );
  const cancel = useCallback(() => {
    sequence.current++;
    request.current?.abort();
    request.current = null;
    intent.current = committed.current;
    setState((old) => ({ ...old, pending: null, status: "ready" }));
  }, []);
  const select = useCallback(
    async (index: number, direction: Direction, expanded = false) => {
      const token = ++sequence.current;
      request.current?.abort();
      intent.current = index;
      lastExpanded.current = expanded;
      if (index === committed.current) {
        setState((old) => ({ ...old, pending: null, status: "ready" }));
        return;
      }
      const abort = new AbortController();
      request.current = abort;
      setState((old) => ({ ...old, pending: null, status: "loading" }));
      try {
        const src = await decodeGalleryImage(
          items[index],
          expanded,
          abort.signal,
        );
        if (token !== sequence.current) return;
        if (
          expanded ||
          document.documentElement.dataset.motion === "paused" ||
          document.hidden ||
          window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
          !Element.prototype.animate
        )
          complete(token, index);
        else
          setState((old) => ({
            ...old,
            pending: { index, direction, src, token },
            status: "revealing",
          }));
      } catch (error) {
        if (
          token !== sequence.current ||
          (error instanceof DOMException && error.name === "AbortError")
        )
          return;
        setState((old) => ({ ...old, pending: null, status: "error" }));
      }
    },
    [items, complete],
  );
  const move = useCallback(
    (direction: Direction, expanded = false) => {
      const index =
        (intent.current + (direction === "next" ? 1 : -1) + items.length) %
        items.length;
      void select(index, direction, expanded);
    },
    [items.length, select],
  );
  const retry = useCallback(
    () => void select(intent.current, "next", lastExpanded.current),
    [select],
  );
  useEffect(
    () => () => {
      sequence.current++;
      request.current?.abort();
    },
    [galleryKey, items],
  );
  const { current, status, pending } = state;
  useEffect(() => {
    if (!near || status === "loading" || pending) return;
    // Exactly one neighbor. No expanded originals, gallery-wide preload, interval, or idle carousel.
    const abort = new AbortController();
    void decodeGalleryImage(
      items[(current + 1) % items.length],
      false,
      abort.signal,
    ).catch(() => {});
    return () => abort.abort();
  }, [near, current, status, pending, items]);
  return { ...state, select, move, complete, cancel, retry };
}
