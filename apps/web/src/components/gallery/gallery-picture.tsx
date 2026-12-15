import type { GalleryImage } from "@/content/gallery-preview";
import { gallerySizes } from "./gallery-media";
// Pre-optimized private fixture derivatives. Never send these through an external image service.
export function GalleryPicture({
  item,
  onError,
  onLoad,
}: {
  item: GalleryImage;
  onError?: () => void;
  onLoad?: () => void;
}) {
  return (
    <picture>
      <source
        media="(min-width: 900px)"
        srcSet={`${item.desktopSmall} 960w, ${item.desktop} 1440w`}
        sizes={gallerySizes.desktop}
      />
      <img
        src={item.mobileSmall}
        srcSet={`${item.mobileSmall} 480w, ${item.mobile} 800w`}
        sizes={gallerySizes.mobile}
        width="800"
        height="1000"
        alt={item.alt}
        loading="lazy"
        decoding="async"
        fetchPriority="low"
        onError={onError}
        onLoad={onLoad}
      />
    </picture>
  );
}
