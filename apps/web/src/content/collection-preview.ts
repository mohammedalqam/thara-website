import { villas, type Villa } from "./villas";
import { inquiryHref } from "./release";

type CollectionArt = {
  scene: "C02" | "C03" | "C04" | "C05";
  anchor: string;
  number: string;
  source: string;
  alt: string;
  caption: string;
  desktopRatio: readonly [number, number];
  mobileRatio: readonly [number, number];
  legacyPath: string | null;
};

// Historical photo assignments are preview references, not verified property records.
// A deliberately uses a photo from another property, as in the accepted private preview.
// The approved villa record remains the single source of identity.
const art = {
  featured: {
    scene: "C02",
    anchor: "collection-featured",
    number: "٠١",
    source: "IMG_4597.webp",
    alt: "جلسة تطل على الماء تحت سقف مقوّس؛ صورة تجريبية لا توثق الفيلا المميزة.",
    caption: "صورة من عقار آخر · للمعاينة فقط",
    desktopRatio: [16, 10],
    mobileRatio: [4, 5],
    legacyPath: null,
  },
  reef: {
    scene: "C03",
    anchor: "collection-reef",
    number: "٠٢",
    source: "IMG_4623.webp",
    alt: "غرفة جلوس تتصل بمساحة الطعام؛ صورة تاريخية قيد التحقق.",
    caption: "صورة تاريخية · هوية العقار قيد التحقق",
    desktopRatio: [4, 3],
    mobileRatio: [4, 3],
    legacyPath: "/villas/al-reef/",
  },
  anaqa: {
    scene: "C04",
    anchor: "collection-anaqa",
    number: "٠٣",
    source: "IMG_4601.webp",
    alt: "مسبح داخلي مع جلسات إلى جانبه؛ صورة تاريخية قيد التحقق.",
    caption: "صورة تاريخية · هوية العقار قيد التحقق",
    desktopRatio: [3, 4],
    mobileRatio: [4, 5],
    legacyPath: "/villas/al-anaqa/",
  },
  hudoo: {
    scene: "C05",
    anchor: "collection-hudoo",
    number: "٠٤",
    source: "IMG_4596.webp",
    alt: "مسبح تحت سقف زجاجي مقوّس؛ صورة تاريخية قيد التحقق.",
    caption: "صورة تاريخية · هوية العقار قيد التحقق",
    desktopRatio: [16, 9],
    mobileRatio: [4, 3],
    legacyPath: "/villas/al-hudoo/",
  },
} as const satisfies Record<Villa["key"], CollectionArt>;

export const collectionPreview = villas.map((villa) => ({
  villa,
  art: art[villa.key],
  media: {
    desktop: `/preview-media/collection-${villa.key}-1440.webp`,
    desktopSmall: `/preview-media/collection-${villa.key}-960.webp`,
    mobile: `/preview-media/collection-${villa.key}-800.webp`,
    mobileSmall: `/preview-media/collection-${villa.key}-480.webp`,
  },
}));

export type CollectionEntry = (typeof collectionPreview)[number];

export function villaInquiryLink(villa: Villa) {
  const url = new URL(inquiryHref);
  url.searchParams.set("text", `مرحباً ثرا، أود الاستفسار عن الإقامة في ${villa.name} في أريحا.`);
  return url.toString();
}
