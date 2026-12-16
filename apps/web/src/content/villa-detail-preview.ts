import { featuredPreview } from "./featured-preview";
import { galleryPreview } from "./gallery-preview";

export type DetailPhoto = {
  readonly key: string;
  readonly source: string;
  readonly alt: string;
  readonly desktopRatio: readonly [number, number];
  readonly mobileRatio: readonly [number, number];
  readonly focalY: number;
};

const note = "صورة مؤقتة من عقار آخر؛ لا توثّق الفيلا المميزة.";
// Original assets visually inspected. None of these are approved A media.
export const featuredDetailPreview = {
  villa: featuredPreview.villa,
  path: "/villas/preview-featured",
  publication: "preview-only",
  fixtureNote: note,
  facts: featuredPreview.facts,
  gallery: galleryPreview,
  photos: {
    hero: {
      key: "a-hero", source: "IMG_4604.webp",
      alt: `واجهة مضاءة وجلسة بجوار الماء تحت أقواس معدنية. ${note}`,
      desktopRatio: [16, 10], mobileRatio: [4, 5], focalY: 0.56,
    },
    living: {
      key: "a-living", source: "IMG_4622.webp",
      alt: `مساحة جلوس ومطبخ وإضاءة داخلية. ${note}`,
      desktopRatio: [4, 3], mobileRatio: [4, 3], focalY: 0.59,
    },
    room: {
      key: "a-room", source: "IMG_4610.webp",
      alt: `سرير أمام ستائر فاتحة وإضاءة سقفية هندسية. ${note}`,
      desktopRatio: [3, 4], mobileRatio: [3, 4], focalY: 0.56,
    },
    water: {
      key: "a-water", source: "IMG_4600.webp",
      alt: `حافة مسبح وجلسات تحت سقف مقوّس. ${note}`,
      desktopRatio: [4, 3], mobileRatio: [4, 3], focalY: 0.63,
    },
  } satisfies Record<string, DetailPhoto>,
} as const;
