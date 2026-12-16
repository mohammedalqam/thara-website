import { villas, type InquiryVilla } from "./villas";
import type { GalleryImage } from "./gallery-preview";
import type { DetailPhoto } from "./villa-detail-preview";
import { villaPreviewPath } from "./villa-preview-routes";

export type OtherVillaKey = InquiryVilla["key"];
type Recipe = "horizon" | "edge" | "album";
type Source = {
  file: string;
  title: string;
  description: string;
  width: number;
  height: number;
  focalY: number;
};

export const historicalSources = {
  gathering: { file: "IMG_4623.webp", title: "اللقاء", description: "جلسة داخلية وطاولة وإضاءة سقفية", width: 2142, height: 2856, focalY: 0.62 },
  room: { file: "IMG_4614.webp", title: "السكون", description: "سرير وإضاءة هندسية أمام زجاج داكن", width: 2142, height: 2856, focalY: 0.60 },
  kitchen: { file: "IMG_4622.webp", title: "تفاصيل الداخل", description: "مطبخ ومساحة معيشة متجاورة", width: 2142, height: 2856, focalY: 0.60 },
  arches: { file: "IMG_4601.webp", title: "الأقواس", description: "ماء وأقواس معدنية وإضاءة محيطية", width: 2142, height: 2856, focalY: 0.57 },
  threshold: { file: "IMG_4597.webp", title: "العتبة", description: "إضاءة معلقة وجلسة قرب الماء", width: 2142, height: 2856, focalY: 0.48 },
  water: { file: "IMG_4600.webp", title: "حافة الماء", description: "حوض ماء وجلسات تحت سقف مقوس", width: 2142, height: 2856, focalY: 0.63 },
  courtyard: { file: "IMG_4596.webp", title: "اتساع الضوء", description: "سقف شفاف مقوس وماء وجلسات", width: 1428, height: 1904, focalY: 0.55 },
} as const satisfies Record<string, Source>;

type PhotoKey = keyof typeof historicalSources;
type Composition = {
  recipe: Recipe;
  scenePrefix: "B" | "C-V" | "D";
  index: string;
  hero: PhotoKey;
  detail: PhotoKey;
  story: PhotoKey;
  gallery: readonly PhotoKey[];
  headline: string;
  storyTitle: string;
};

// Historic groupings only (bbf093d). Several originals appear under more than one
// old property; their true identity and the final recipe assignments remain open.
const compositions = {
  reef: { recipe: "horizon", scenePrefix: "B", index: "٠٢", hero: "gathering", detail: "room", story: "kitchen", gallery: ["gathering", "room", "kitchen"], headline: "مساحة لوقتكم.", storyTitle: "من المشهد إلى التفاصيل." },
  anaqa: { recipe: "edge", scenePrefix: "C-V", index: "٠٣", hero: "arches", detail: "threshold", story: "water", gallery: ["arches", "threshold", "water"], headline: "من التفاصيل نعرف المكان.", storyTitle: "بين المساحة والتفصيل" },
  hudoo: { recipe: "album", scenePrefix: "D", index: "٠٤", hero: "courtyard", detail: "room", story: "kitchen", gallery: ["courtyard", "kitchen", "room"], headline: "لكل مساحة لحظتها.", storyTitle: "تفاصيل تصنع الإقامة" },
} as const satisfies Record<OtherVillaKey, Composition>;

const note = "صور تاريخية للمعاينة؛ هوية العقار والحقوق والمواصفات قيد التحقق.";
function detailPhoto(key: PhotoKey, desktopRatio: readonly [number, number], mobileRatio: readonly [number, number], album = false): DetailPhoto {
  const item = historicalSources[key];
  return {
    key: `r15-${album ? "d-" : ""}${key}-${desktopRatio.join("x")}-${mobileRatio.join("x")}`,
    source: item.file,
    alt: `${item.description}؛ ${note}`,
    desktopRatio,
    mobileRatio,
    focalY: item.focalY,
  };
}

function galleryPhoto(key: PhotoKey, recipe: Recipe): GalleryImage {
  const item = historicalSources[key];
  const originalPrefix = `/preview-media/r15-gallery-${key}`;
  const prefix = recipe === "horizon" ? `/preview-media/r15-b-gallery-${key}` : recipe === "edge" ? `/preview-media/r15-c-gallery-${key}` : `/preview-media/r15-d-gallery-${key}`;
  return {
    id: `r15-${key}`, title: item.title, source: item.file,
    alt: `${item.description}؛ ${note}`,
    original: { width: item.width, height: item.height },
    orientation: "portrait",
    focal: { x: 50, y: item.focalY * 100 },
    rights: "owner-authorized-preview-only",
    desktop: `${prefix}-1440.webp`, desktopSmall: `${prefix}-960.webp`,
    mobile: `${prefix}-800.webp`, mobileSmall: `${prefix}-480.webp`,
    thumbnail: `${originalPrefix}-thumb.webp`, expanded: `${originalPrefix}-expanded.webp`,
  };
}

export function otherVillaDetail(key: OtherVillaKey) {
  const villa = villas.find((item) => item.key === key)!;
  const art = compositions[key];
  return {
    villa,
    art,
    path: villaPreviewPath(key),
    publication: "preview-only" as const,
    fixtureNote: note,
    hero: detailPhoto(art.hero, art.recipe === "horizon" ? [16, 9] : art.recipe === "edge" ? [3, 4] : [4, 3], art.recipe === "edge" ? [4, 5] : [4, 3], key === "hudoo"),
    heroTablet: key === "reef" ? detailPhoto(art.hero, [16, 10], [16, 10]) : undefined,
    detail: detailPhoto(art.detail, key === "reef" ? [4, 3] : [3, 4], key === "reef" ? [4, 3] : [3, 4], key === "hudoo"),
    story: detailPhoto(art.story, [4, 3], [4, 3], key === "hudoo"),
    gallery: art.gallery.map(photo => galleryPhoto(photo, art.recipe)),
  };
}
export type OtherVillaDetail = ReturnType<typeof otherVillaDetail>;
