/** Owner-authorized private fixtures. This is an editorial sequence, NOT a verified tour of A. */
export type GalleryImage = {
  id: string;
  title: string;
  alt: string;
  source: string;
  original: { width: number; height: number };
  orientation: "portrait";
  focal: { x: number; y: number };
  rights: "owner-authorized-preview-only";
  desktop: string;
  desktopSmall: string;
  mobile: string;
  mobileSmall: string;
  thumbnail: string;
  expanded: string;
};
const entries = [
  [
    "threshold",
    "العتبة",
    "IMG_4597.webp",
    2142,
    2856,
    50,
    48,
    "جلسة تطل على الماء تحت سقف مقوّس",
  ],
  [
    "passage",
    "العبور",
    "IMG_4621.webp",
    2142,
    2856,
    50,
    54,
    "درج مضاء بين جدارين فاتحين",
  ],
  [
    "gathering",
    "اللقاء",
    "IMG_4623.webp",
    2142,
    2856,
    50,
    57,
    "طاولة وكراسٍ أمام مساحة جلوس",
  ],
  [
    "rest",
    "السكون",
    "IMG_4614.webp",
    2142,
    2856,
    50,
    58,
    "سرير أمام جدار داكن وإضاءة سقفية",
  ],
  [
    "detail",
    "الأثر",
    "IMG_6883.webp",
    1512,
    2016,
    50,
    44,
    "مرآة بيضاوية وتفصيل خشبي مضاء",
  ],
] as const;
export const galleryPreview: readonly GalleryImage[] = entries.map(
  ([id, title, source, width, height, x, y, description]) => ({
    id,
    title,
    source,
    original: { width, height },
    orientation: "portrait",
    focal: { x, y },
    rights: "owner-authorized-preview-only",
    alt: `${description}؛ صورة مؤقتة من الأصول الحالية، لا توثق الفيلا المميزة.`,
    desktop: `/preview-media/gallery-${id}-1440.webp`,
    desktopSmall: `/preview-media/gallery-${id}-960.webp`,
    mobile: `/preview-media/gallery-${id}-800.webp`,
    mobileSmall: `/preview-media/gallery-${id}-480.webp`,
    thumbnail: `/preview-media/gallery-${id}-thumb.webp`,
    expanded: `/preview-media/gallery-${id}-expanded.webp`,
  }),
);
export function galleryNumber(index: number) {
  return (index + 1).toLocaleString("ar", {
    minimumIntegerDigits: 2,
    numberingSystem: "arab",
  });
}
