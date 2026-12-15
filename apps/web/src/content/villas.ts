/** Owner-confirmed names only. Keys are editorial preview keys, NOT engine IDs. */
type BaseVilla = {
  readonly name: string;
  readonly facts: null;
  readonly media: readonly [];
  readonly publication: "preview-only";
  readonly engineId: null;
  readonly approvedSlug: null;
};
export type FeaturedVilla = BaseVilla & {
  readonly key: "featured";
  readonly intent: "inquiry";
};
export type InquiryVilla = BaseVilla & {
  readonly key: "reef" | "anaqa" | "hudoo";
  readonly intent: "inquiry";
};
export type Villa = FeaturedVilla | InquiryVilla;
const pending = {
  facts: null,
  media: [],
  publication: "preview-only",
  engineId: null,
  approvedSlug: null,
} as const;
export const villas = [
  { ...pending, key: "featured", name: "الفيلا المميزة", intent: "inquiry" },
  { ...pending, key: "reef", name: "فيلا الريف", intent: "inquiry" },
  { ...pending, key: "anaqa", name: "فيلا الأناقة", intent: "inquiry" },
  { ...pending, key: "hudoo", name: "فيلا الهدوء", intent: "inquiry" },
] as const satisfies readonly Villa[];
