import { featuredPreview as content } from "@/content/featured-preview";
import styles from "./featured.module.css";

export function VillaFacts() {
  return (
    <section
      id="featured-facts"
      className={`container ${styles.facts}`}
      data-home-story="H05"
      data-content-status={content.status}
      aria-labelledby="facts-title"
      aria-describedby="facts-fixture-note"
    >
      <div className={styles.factsHeading}>
        <div>
          <p className={styles.kicker}>عن قرب</p>
          <h2 id="facts-title">
            للإقامة،
            <br /> تفاصيلها.
          </h2>
        </div>
        <p id="facts-fixture-note" className={styles.fixtureNote}>
          {content.fixtureNotice}
        </p>
      </div>
      <div className={styles.factsImagery}>
        <figure className={styles.living}>
          {/* eslint-disable-next-line @next/next/no-img-element -- private pre-optimized derivatives, no external image service */}
          <img
            src={content.media.livingSmall}
            srcSet={`${content.media.livingSmall} 640w, ${content.media.living} 1000w`}
            sizes="(min-width: 1200px) 640px, (min-width: 600px) 60vw, 82vw"
            width="1000"
            height="750"
            loading="lazy"
            decoding="async"
            fetchPriority="low"
            alt="صورة مؤقتة لفراغ داخلي من عقار آخر، لا توثق مرافق الفيلا المميزة."
          />
          <figcaption>{content.mediaNotice}</figcaption>
        </figure>
        <figure className={styles.detail}>
          {/* eslint-disable-next-line @next/next/no-img-element -- private pre-optimized derivatives, explicit sizes and byte budgets */}
          <img
            src={content.media.detailSmall}
            srcSet={`${content.media.detailSmall} 320w, ${content.media.detail} 480w`}
            sizes="(min-width: 1100px) 230px, 34vw"
            width="480"
            height="640"
            loading="lazy"
            decoding="async"
            fetchPriority="low"
            alt="تفصيل مؤقت لمناشف من الأصول الحالية؛ ليس إثباتاً لخدمة أو مرفق في الفيلا المميزة."
          />
          <figcaption>تفصيل من الصور المؤقتة.</figcaption>
        </figure>
      </div>
      <dl className={styles.metrics} aria-describedby="facts-fixture-note">
        {content.facts.map((fact) => (
          <div key={fact.label}>
            <dt>{fact.label}</dt>
            <dd>
              <bdi>{fact.value}</bdi>
              <span>{fact.unit}</span>
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
