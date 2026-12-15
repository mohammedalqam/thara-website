import { galleryPreview } from "@/content/gallery-preview";
import { PhotoGallery } from "@/components/gallery/photo-gallery";
import styles from "@/components/gallery/gallery.module.css";

export function HomeGallery() {
  return (
    <section
      id="gallery"
      data-home-story="H06"
      data-content-status="preview-fixture"
      className={styles.section}
      data-theme="dark"
      aria-labelledby="gallery-title"
    >
      <div className={styles.inner}>
        <div className={styles.chapter} aria-hidden="true">
          <span>ثرا / دفتر المكان</span>
          <span>الفيلا المميزة — تصور تجريبي</span>
        </div>
        <PhotoGallery
          items={galleryPreview}
          galleryKey="H06-featured-preview-v1"
        />
        <div className={styles.fallbackRegion}>
          <p>اختاروا صورة لعرضها كاملة.</p>
          <ul className={styles.fallback}>
            {galleryPreview.slice(1).map((item) => (
              <li key={item.id}>
                <a href={item.expanded}>
                  {/* eslint-disable-next-line @next/next/no-img-element -- no-JS private fallback */}
                  <img
                    src={item.mobileSmall}
                    width="480"
                    height="600"
                    loading="lazy"
                    alt={item.alt}
                  />
                  <span>{item.title} · عرض الصورة كاملة</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div className={styles.coda}>
          <p>
            مساحة تُرى.
            <br />
            <span>وإقامة تبدأ بسؤال.</span>
          </p>
          <a className="text-link" href="#booking">
            استفسروا عن الإقامة <span aria-hidden="true">←</span>
          </a>
        </div>
      </div>
    </section>
  );
}
