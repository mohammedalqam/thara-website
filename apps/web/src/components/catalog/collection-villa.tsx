/* eslint-disable @next/next/no-html-link-for-pages -- R13 native document navigation preserves fragment history across private detail routes. */
import type { CSSProperties } from "react";
import { Icon } from "@/components/ui/icon";
import { villaInquiryLink, type CollectionEntry } from "@/content/collection-preview";
import { villaPreviewPath } from "@/content/villa-preview-routes";
import styles from "./collection.module.css";

export function CollectionVilla({
  entry,
  priority,
}: {
  entry: CollectionEntry;
  priority: boolean;
}) {
  const { villa, art, media } = entry;
  const desktopHeight = Math.round(1440 * art.desktopRatio[1] / art.desktopRatio[0]);
  const mobileHeight = Math.round(800 * art.mobileRatio[1] / art.mobileRatio[0]);
  return (
    <article
      id={art.anchor}
      data-collection-scene={art.scene}
      data-villa-key={villa.key}
      className={styles.villa}
      aria-labelledby={`${art.anchor}-title`}
    >
      <div className={styles.rowRule} aria-hidden="true">
        <bdi>{art.number}</bdi><span />
      </div>
      <div className={styles.villaGrid}>
        <figure className={styles.figure}>
          <a
            href={villaPreviewPath(villa.key)}
            className={styles.photoLink}
            data-collection-photo-link={villa.key}
            aria-label={`معاينة صور ${villa.name} — صفحة التفاصيل`}
            aria-describedby={`${art.anchor}-photo-note`}
          >
            <div
              className={styles.frame}
              data-collection-visual={art.scene}
              style={{
                "--collection-ratio": art.desktopRatio.join(" / "),
                "--collection-mobile-ratio": art.mobileRatio.join(" / "),
              } as CSSProperties}
            >
              <picture>
                <source
                  media="(min-width: 1024px)"
                  srcSet={`${media.desktopSmall} 960w, ${media.desktop} 1440w`}
                  sizes={art.scene === "C05" ? "(min-width: 1440px) 1064px, 75vw" : art.scene === "C02" ? "(min-width: 1440px) 845px, 62vw" : art.scene === "C03" ? "(min-width: 1440px) 737px, 55vw" : "(min-width: 1440px) 628px, 48vw"}
                  width={1440}
                  height={desktopHeight}
                />
                {/* eslint-disable-next-line @next/next/no-img-element -- local optimized private preview derivatives */}
                <img
                  src={media.mobileSmall}
                  srcSet={`${media.mobileSmall} 480w, ${media.mobile} 800w`}
                  sizes={art.scene === "C05" ? "(min-width: 600px) calc(100vw - 64px), (min-width: 390px) calc(100vw - 40px), calc(100vw - 32px)" : "(min-width: 720px) 46vw, (min-width: 600px) calc(100vw - 64px), (min-width: 390px) calc(100vw - 40px), calc(100vw - 32px)"}
                  width={800}
                  height={mobileHeight}
                  alt={art.alt}
                  loading={priority ? "eager" : "lazy"}
                  decoding="async"
                  fetchPriority={priority ? "high" : "low"}
                />
              </picture>
            </div>
          </a>
          <figcaption id={`${art.anchor}-photo-note`}>{art.caption}</figcaption>
        </figure>
        <div className={styles.villaCopy} data-collection-copy={art.scene}>
          <p className={styles.kicker}>{villa.key === "featured" ? "من مجموعة ثرا · المميزة" : "من مجموعة ثرا"}</p>
          <h2 id={`${art.anchor}-title`}>{villa.name}</h2>
          <p className={styles.location}>أريحا · فلسطين</p>
          {/* No speculative facilities, capacities, prices or availability. */}
          <div className={styles.actions}>
            <a className="button" href={villaPreviewPath(villa.key)} aria-label={`اكتشف الفيلا: ${villa.name}`}>
              <span>اكتشف الفيلا</span> <Icon name="arrow" />
            </a>
            <a
              className="text-link"
              data-villa-inquiry={villa.key}
              aria-label={`استفسر عن هذه الفيلا: ${villa.name}`}
              href={villaInquiryLink(villa)}
              target="_blank"
              rel="noopener noreferrer"
            >
              <span>استفسر عن هذه الفيلا</span> <Icon name="arrow" />
            </a>
          </div>
          <p className={styles.detailPending}>المواصفات والصور في صفحة التفاصيل قيد التحقق.</p>
        </div>
      </div>
    </article>
  );
}
