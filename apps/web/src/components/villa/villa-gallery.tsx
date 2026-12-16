import { PhotoGallery } from "@/components/gallery/photo-gallery";
import type { GalleryImage } from "@/content/gallery-preview";
import styles from "@/components/gallery/gallery.module.css";

export function VillaGallery({
  items,
  galleryKey,
  scene = "A04",
  fixtureLabel,
}: {
  items: readonly GalleryImage[];
  galleryKey: string;
  scene?: "A04" | "B04" | "C-V04" | "D04";
  fixtureLabel?: string;
}) {
  return (
    <section id="gallery" data-villa-scene={scene} data-theme="dark" className={styles.section} aria-labelledby="gallery-title">
      <div className={styles.inner}>
        <p className={styles.chapter}>ثرا / دفتر الصور · معاينة خاصة</p>
        <PhotoGallery items={items} galleryKey={galleryKey} variant="detail" fixtureLabel={fixtureLabel} detailTransition={scene === "A04" || scene === "B04" || scene === "C-V04"} editorialTitle={scene === "B04" ? "شاهدوا المكان" : scene === "C-V04" ? "جولة في المكان" : undefined} />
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
