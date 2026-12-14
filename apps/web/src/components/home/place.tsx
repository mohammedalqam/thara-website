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
        <div className={styles.placeWideFrame} data-story-depth-frame>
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
              sizes={placeMedia.mobile.sizes}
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
        </figcaption>
      </figure>
      <div className={styles.placeCopy}>
        <h2 id="place-title" className={styles.placeTitle}>
          {copy.title}
        </h2>
        <p className={styles.placeBody}>{copy.body}</p>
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
      <p className={styles.previewNote}>{copy.previewNote}</p>
    </section>
  );
}
