import { PhotoGallery } from "@/components/gallery/photo-gallery";
import type { GalleryImage } from "@/content/gallery-preview";
import styles from "@/components/gallery/gallery.module.css";

export function VillaGallery({
  items,
  galleryKey,
}: {
  items: readonly GalleryImage[];
  galleryKey: string;
}) {
  return (
    <section id="gallery" data-villa-scene="A04" data-theme="dark" className={styles.section} aria-labelledby="gallery-title">
      <div className={styles.inner}>
        <p className={styles.chapter}>ثرا / دفتر الصور · معاينة خاصة</p>
        <PhotoGallery items={items} galleryKey={galleryKey} variant="detail" />
        <div className={styles.fallbackRegion}>
          <p>اختاروا صورة لعرضها كاملة.</p>
          <ul className={styles.fallback}>
            {items.slice(1).map((item) => (
              <li key={item.id}>
                <a href={item.expanded}>
                  {/* eslint-disable-next-line @next/next/no-img-element -- local no-JS fallback */}
                  <img src={item.mobileSmall} width="480" height="600" loading="lazy" alt={item.alt} />
                  <span>{item.title} · عرض الصورة كاملة</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div className={styles.coda}>
          <p>ننتقل من الصور<br /><span>إلى تفاصيل إقامتكم.</span></p>
          <a className="text-link" href="#inquiry">استفسروا عن الإقامة <span aria-hidden="true">←</span></a>
        </div>
      </div>
    </section>
  );
}
