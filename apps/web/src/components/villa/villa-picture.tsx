import type { CSSProperties } from "react";
import type { DetailPhoto } from "@/content/villa-detail-preview";
import styles from "./villa-detail.module.css";

export function VillaPicture({
  photo,
  caption,
  priority = false,
  className,
  tabletPhoto,
  fullWidth = false,
  compactDesktop = false,
  responsiveSizes,
}: {
  photo: DetailPhoto;
  caption: string;
  priority?: boolean;
  className?: string;
  tabletPhoto?: DetailPhoto;
  fullWidth?: boolean;
  compactDesktop?: boolean;
  responsiveSizes?: { desktop: string; mobile: string };
}) {
  const prefix = `/preview-media/detail-${photo.key}`;
  return (
    <figure className={`${styles.figure} ${className ?? ""}`}>
      <div
        className={styles.photo}
        style={{
          "--detail-ratio": photo.desktopRatio.join(" / "),
          "--detail-mobile-ratio": photo.mobileRatio.join(" / "),
        } as CSSProperties}
        data-detail-image={photo.key}
      >
        <picture>
          <source
            media="(min-width: 1024px)"
            srcSet={`${compactDesktop ? `${prefix}-640.webp 640w, ` : ""}${prefix}-960.webp 960w, ${prefix}-1440.webp 1440w`}
            sizes={responsiveSizes?.desktop ?? (fullWidth ? "(min-width: 1920px) 1600px, (min-width: 1200px) calc(100vw - 160px), calc(100vw - 96px)" : "(min-width: 1440px) 860px, 65vw")}
            width={1440}
            height={Math.round(1440 * photo.desktopRatio[1] / photo.desktopRatio[0])}
          />
          {tabletPhoto && <source
            media="(min-width: 600px)"
            srcSet={`/preview-media/detail-${tabletPhoto.key}-800.webp 800w, /preview-media/detail-${tabletPhoto.key}-1440.webp 1440w`}
            sizes="(min-width: 900px) calc(100vw - 96px), calc(100vw - 64px)"
            width={800}
            height={Math.round(800 * tabletPhoto.mobileRatio[1] / tabletPhoto.mobileRatio[0])}
          />}
          {/* eslint-disable-next-line @next/next/no-img-element -- private, local responsive derivatives */}
          <img
            src={`${prefix}-480.webp`}
            srcSet={`${prefix}-480.webp 480w, ${prefix}-800.webp 800w`}
            sizes={responsiveSizes?.mobile ?? (fullWidth ? "(min-width: 390px) calc(100vw - 40px), calc(100vw - 32px)" : "(min-width: 600px) 85vw, calc(100vw - 40px)")}
            width={800}
            height={Math.round(800 * photo.mobileRatio[1] / photo.mobileRatio[0])}
            alt={photo.alt}
            loading={priority ? "eager" : "lazy"}
            fetchPriority={priority ? "high" : "low"}
            decoding="async"
          />
        </picture>
      </div>
      <figcaption>{caption}</figcaption>
    </figure>
  );
}
