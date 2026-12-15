import { Suspense } from "react";
import { FeaturedMotion } from "./featured-motion";
import Link from "next/link";
import { Icon } from "@/components/ui/icon";
import { featuredPreview as content } from "@/content/featured-preview";
import styles from "./featured.module.css";

/** R06.base: readable, complete server render; the image alone may be enhanced. */
export function FeaturedReveal() {
  return (
    <section
      id="featured"
      className={styles.featured}
      data-home-story="H04"
      aria-labelledby="featured-title"
    >
      <div className={`container ${styles.introduction}`}>
        <div>
          <p className={styles.kicker}>
            <span aria-hidden="true">٠١</span> من مجموعة ثرا
          </p>
          <h2 id="featured-title">
            <span className={styles.titlePrefix}>الفيلا</span>{" "}
            <span className={styles.titleName}>المميزة</span>
          </h2>
        </div>
        <div className={styles.introAside}>
          <p className={styles.lead}>
            بين الضوء والظل،
            <br />
            نكتشف المكان.
          </p>
          <p className={styles.chapter}>
            أريحا <span aria-hidden="true">/</span> مجموعة ثرا
          </p>
        </div>
      </div>
      <div
        className={styles.stage}
        data-featured-motion={content.motionEnabled ? "enabled" : "disabled"}
        data-featured-stage
        data-theme="dark"
        data-pin-eligible="false"
      >
        <div className={styles.sticky} data-featured-sticky>
          <div className={styles.frame} data-featured-frame>
            <span className={styles.frameEdge} aria-hidden="true" />
            <div className={styles.media} data-featured-media>
              <picture>
                <source
                  media="(min-width: 600px)"
                  srcSet={`${content.media.wideSmall} 960w, ${content.media.wide} 1440w`}
                  sizes="(min-width: 1300px) 1170px, calc(100vw - 80px)"
                  width="1440"
                  height="812"
                />
                <img
                  src={content.media.mobileSmall}
                  srcSet={`${content.media.mobileSmall} 576w, ${content.media.mobile} 780w`}
                  sizes="(min-width: 600px) 75vw, calc(100vw - 40px)"
                  width="780"
                  height="975"
                  loading="lazy"
                  decoding="async"
                  fetchPriority="low"
                  alt="صورة مؤقتة من عقار آخر: مسبح تحت سقف قوسي؛ لا تثبت هوية الفيلا المميزة."
                />
              </picture>
            </div>
          </div>
          <div className={styles.actions}>
            <p className={styles.mediaNote}>{content.mediaNotice}</p>
            <div className={styles.links}>
              <Link
                className={styles.discover}
                href="#featured-facts"
                prefetch={false}
              >
                اكتشف الفيلا <Icon name="arrow" />
              </Link>
              <Link className="button" href="#booking" prefetch={false}>
                استفسر عن الإقامة <Icon name="arrow" />
              </Link>
            </div>
          </div>
        </div>
      </div>
      <div className={styles.closingStatement} data-theme="dark">
        <div className={`container ${styles.statementInner}`}>
          <p>للمكان حضوره.</p>
          <span>
            الفيلا المميزة
            <br />
            <span className={styles.statementRule} aria-hidden="true" />
          </span>
        </div>
      </div>
      <Suspense>
        <FeaturedMotion />
      </Suspense>
    </section>
  );
}
