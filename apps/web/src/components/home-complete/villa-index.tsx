/* eslint-disable @next/next/no-img-element -- private pre-optimized preview photos */
import { homeVillas } from "@/content/home-completion";
import { IndexMotion } from "./index-motion";
import { integratedHomeHref } from "@/content/home-link-contract";
import { Icon } from "@/components/ui/icon";
import styles from "./home-complete.module.css";
export function VillaIndex() {
  return (
    <section
      id="preview-collection"
      className={styles.index}
      data-home-story="H08"
      aria-labelledby="index-title"
    >
      <div className="container">
        <div className={styles.chapter}>
          <span>مجموعة ثرا</span>
          <span>المميزة · وثلاث إقامات أخرى</span>
        </div>
        <div className={styles.indexHeading}>
          <p className={styles.eyebrow}>أسماء مختلفة، واختياركم واحد.</p>
          <h2 id="index-title">
            لكل إقامة،
            <br /> <span>مكانها.</span>
          </h2>
        </div>
        <IndexMotion />
        <div className={styles.indexLayout} data-villa-index>
          <div className={styles.indexList}>
            {homeVillas.map((v, i) => (
              <article
                key={v.key}
                id={`villa-${v.key}`}
                className={styles.villa}
              >
                <div className={styles.villaTitle}>
                  <span className={styles.number}>{v.number}</span>
                  <h3>{v.name}</h3>
                  <span className={styles.activeFlag} aria-hidden="true">
                    المعاينة الحالية
                  </span>
                  <button
                    type="button"
                    className={styles.previewButton}
                    data-villa-select={v.key}
                    aria-pressed={i === 0}
                    aria-label={`معاينة ${v.name}`}
                  >
                    <Icon name="arrow" />
                  </button>
                </div>
                <figure className={styles.mobileVilla}>
                  <img
                    src={v.small}
                    width="640"
                    height="480"
                    loading="lazy"
                    decoding="async"
                    alt={v.alt}
                  />
                  <figcaption>صورة مؤقتة · مطابقة هوية الفيلا لاحقاً</figcaption>
                </figure>
                <div className={styles.villaActions}>
                  {integratedHomeHref(v.key) ? (
                    <a
                      href={integratedHomeHref(v.key)!}
                      data-home-destination={v.key}
                    >
                      اكتشف الفيلا <Icon name="arrow" />
                    </a>
                  ) : (
                    <details data-home-destination={v.key}>
                      <summary>اكتشف الفيلا</summary>
                      <p>
                        {v.name} إحدى فلل مجموعة ثرا في أريحا. تعرّفوا إلى صورها
                        ومواصفاتها المتوفرة عبر فريق ثرا قبل اختيار الإقامة.
                      </p>
                    </details>
                  )}
                  <a href={v.href} target="_blank" rel="noopener noreferrer">
                    استفسر عن الفيلا <Icon name="arrow" />
                  </a>
                </div>
              </article>
            ))}
          </div>
          <figure
            className={styles.indexStage}
            data-index-stage
            aria-labelledby="committed-villa-name"
          >
            <div className={styles.indexPlate} aria-hidden="true">
              <span>من فهرس ثرا</span>
              <span>
                <bdi data-villa-number>٠١</bdi> / ٠٣
              </span>
            </div>
            <div className={styles.indexFrame} data-index-frame>
              <img
                data-villa-image
                src={homeVillas[0].small}
                srcSet={`${homeVillas[0].small} 640w, ${homeVillas[0].image} 1200w`}
                sizes="(min-width:1200px) 56vw, 1px"
                width="1200"
                height="900"
                loading="lazy"
                decoding="async"
                alt={homeVillas[0].alt}
              />
            </div>
            <figcaption>
              <span id="committed-villa-name" data-villa-name>
                {homeVillas[0].name}
              </span>
              <span>مادة مؤقتة للتكوين · غير منسوبة للعقار</span>
            </figcaption>
          </figure>
        </div>
        <p
          className={styles.indexStatus}
          data-villa-status
          role="status"
          aria-live="polite"
        />
        <div className={styles.indexEnd} id="collection-overview">
          <div>
            <p>أربع فلل، ضمن مجموعة واحدة.</p>
            <small>المميزة · الريف · الأناقة · الهدوء</small>
            <a className="text-link" data-home-destination="featured" href="/villas/preview-featured">اكتشف الفيلا المميزة <Icon name="arrow" /></a>
          </div>
          <a
            className="text-link"
            href={integratedHomeHref("collection") ?? "#featured"}
            data-home-destination="collection"
          >
            {integratedHomeHref("collection")
              ? "جميع الفلل"
              : "اكتشف الفيلا المميزة"}{" "}
            <Icon name="arrow" />
          </a>
        </div>
      </div>
    </section>
  );
}
