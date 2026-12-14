/* eslint-disable @next/next/no-img-element -- private, pre-optimized art-directed derivatives with native srcset and reserved dimensions */
import { homeStory, placeMedia } from "@/content/home-ar";
import styles from "./home-story.module.css";

export function Place() {
  const copy = homeStory.place;
  return (
    <section
      id="place"
      className={`container ${styles.place}`}
      aria-labelledby="place-title"
      data-home-story="H03"
    >
      <p className={styles.placeLocation}>{copy.location}</p>
      <figure className={styles.placeMain} data-asset-slot="H03-place-wide">
        <div className={styles.placeWideFrame}>
          <picture>
            <source
              media="(min-width: 600px)"
              srcSet={placeMedia.wide.srcSet}
              sizes={placeMedia.wide.sizes}
              width={placeMedia.wide.width}
              height={placeMedia.wide.height}
            />
            <img
              src={placeMedia.mobile.src}
              srcSet={placeMedia.mobile.srcSet}
              sizes="calc(100vw - 2.5rem)"
              width={placeMedia.mobile.width}
              height={placeMedia.mobile.height}
              alt={placeMedia.wide.alt}
              loading="lazy"
              decoding="async"
              fetchPriority="low"
            />
          </picture>
        </div>
        <figcaption className={styles.placeCaption}>
          <span>{copy.caption}</span>
          <span className={styles.previewNote}>{copy.previewNote}</span>
        </figcaption>
      </figure>
      <div className={styles.placeCopy}>
        <h2 id="place-title">{copy.title}</h2>
        <p>{copy.body}</p>
      </div>
      <figure
        className={styles.placeDetail}
        data-story-detail
        data-asset-slot="H03-place-detail"
      >
        <div className={styles.detailVisual} data-story-detail-visual>
          <img
            src={placeMedia.detail.src}
            srcSet={placeMedia.detail.srcSet}
            sizes={placeMedia.detail.sizes}
            width={placeMedia.detail.width}
            height={placeMedia.detail.height}
            alt={placeMedia.detail.alt}
            loading="lazy"
            decoding="async"
            fetchPriority="low"
          />
        </div>
        <figcaption>{copy.detailCaption}</figcaption>
      </figure>
    </section>
  );
}
