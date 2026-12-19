export const villaLinks = [
  { key: "featured", href: "/villas/preview-featured", label: "الفيلا المميزة" },
  { key: "reef", href: "/villas/preview-reef", label: "فيلا الريف" },
  { key: "anaqa", href: "/villas/preview-anaqa", label: "فيلا الأناقة" },
  { key: "hudoo", href: "/villas/preview-hudoo", label: "فيلا الهدوء" },
] as const;
export const primaryLinks = [
  { key: "home", href: "/", label: "الرئيسية" },
  { key: "collection", href: "/villas", label: "مجموعة الفلل" },
  { key: "owners", href: "/owners", label: "خدمات الملاك" },
  { key: "about", href: "/about", label: "عن ثرا" },
  { key: "contact", href: "/contact", label: "تواصل معنا" },
] as const;
export const legalLinks = [
  { key: "privacy", href: "/privacy", label: "الخصوصية (مسودة)" },
  { key: "terms", href: "/terms", label: "الشروط (مسودة)" },
] as const;
export const siteLinks = [...primaryLinks, ...villaLinks, ...legalLinks] as const;
export type SiteKey = (typeof siteLinks)[number]["key"];
