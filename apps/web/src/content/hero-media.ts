/** Replace assets and focal points here after the original film/rights gate. No controller rewrite. */
export type HeroMediaVariant = {
  video: string;
  poster: string;
  width: number;
  height: number;
  focalX: string;
  focalY: string;
};
export type HeroMedia = {
  desktop: HeroMediaVariant;
  mobile: HeroMediaVariant;
  temporary: boolean;
  posterAlt: string;
};
export const heroMedia: HeroMedia = {
  temporary: true,
  posterAlt:
    "صورة مؤقتة من الأصول الأصلية: مسبح وسقف معماري، دون اعتماد هوية الفيلا.",
  desktop: {
    video: "/preview-media/opening-desktop.mp4",
    poster: "/preview-media/opening-desktop.webp",
    width: 1920,
    height: 1080,
    focalX: "50%",
    focalY: "50%",
  },
  mobile: {
    video: "/preview-media/opening-mobile.mp4",
    poster: "/preview-media/opening-mobile.webp",
    width: 720,
    height: 1280,
    focalX: "60%",
    focalY: "50%",
  },
};
