import { villas } from "./villas";
/** Explicitly authorized design fixtures, never merged into real villa facts or booking data. */
export const featuredPreview = {
  villa: villas.find((villa) => villa.key === "featured")!,
  status: "preview-fixture",
  motionEnabled: true,
  fixtureNotice: "بيانات وصور تجريبية للتصميم؛ لا تصف الفيلا المميزة.",
  mediaNotice: "صورة مؤقتة من عقار آخر · للمعاينة فقط",
  title: "الفيلا المميزة",
  intro: "تعرّفوا إلى المساحات التي ستقيمون فيها.",
  facts: [
    { label: "الضيوف", value: "١٢", unit: "ضيفاً" },
    { label: "غرف النوم", value: "٤", unit: "غرف" },
    { label: "الحمّامات", value: "٣", unit: "حمّامات" },
    { label: "المسبح", value: "خارجي", unit: "مساحة للماء" },
  ],
  media: {
    wide: "/preview-media/featured-wide-1440.webp",
    wideSmall: "/preview-media/featured-wide-960.webp",
    mobile: "/preview-media/featured-mobile-780.webp",
    mobileSmall: "/preview-media/featured-mobile-576.webp",
    living: "/preview-media/featured-living-1000.webp",
    livingSmall: "/preview-media/featured-living-640.webp",
    detail: "/preview-media/featured-detail-480.webp",
    detailSmall: "/preview-media/featured-detail-320.webp",
  },
} as const;
