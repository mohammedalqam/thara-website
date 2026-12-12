// Catalog facts use the current published listings. Confirm image assignments and facts before release.
export const villas = [
  {
    slug: "al-hudoo",
    name: "فيلا الهدوء",
    rooms: 3,
    capacity: 7,
    description: "إقامة عائلية في أريحا بمسبح خاص ومساحات للجلوس في الخارج.",
    features: ["مسبح خاص", "جلسات خارجية", "منطقة شواء", "مطبخ", "مواقف سيارات"],
    photos: [
      { file: "IMG_4596.webp", alt: "مسبح داخلي تحت سقف زجاجي مقوّس", width: 1428, height: 1904 },
      { file: "IMG_4622.webp", alt: "جلسة معيشة بجانب المطبخ", width: 2142, height: 2856 },
      { file: "IMG_4614.webp", alt: "غرفة نوم", width: 2142, height: 2856 },
    ],
  },
  {
    slug: "al-anaqa",
    name: "فيلا الأناقة",
    rooms: 4,
    capacity: 10,
    description: "مساحات داخلية وخارجية في أريحا تناسب العائلات والمجموعات، مع مسبح خاص وطاولة بلياردو.",
    features: ["مسبح خاص", "جلسات خارجية", "منطقة شواء", "مطبخ مجهز", "مواقف سيارات", "طاولة بلياردو"],
    photos: [
      { file: "IMG_4601.webp", alt: "مسبح داخلي مع جلسات إلى جانبه", width: 2142, height: 2856 },
      { file: "IMG_4597.webp", alt: "منطقة جلوس تطل على المسبح", width: 2142, height: 2856 },
      { file: "IMG_4600.webp", alt: "حافة المسبح والمنطقة المخصصة للجلوس", width: 2142, height: 2856 },
    ],
  },
  {
    slug: "al-reef",
    name: "فيلا الريف",
    rooms: 4,
    capacity: 4,
    description: "خيار للإقامة الهادئة في أريحا لمجموعة صغيرة، مع مسبح خاص ومساحات جلوس.",
    features: ["مسبح خاص", "جلسات", "مطبخ"],
    photos: [
      { file: "IMG_4623.webp", alt: "غرفة جلوس تتصل بمساحة الطعام", width: 2142, height: 2856 },
      { file: "IMG_4614.webp", alt: "غرفة نوم", width: 2142, height: 2856 },
      { file: "IMG_4622.webp", alt: "جلسة معيشة بجانب المطبخ", width: 2142, height: 2856 },
    ],
  },
];

export const featuredVilla = villas[0];
export const contacts = {
  bookings: { name: "مجد", number: "972584429998" },
  alternate: { name: "محمد", number: "972532121036" },
  support: { name: "نعيم", number: "972584003302" },
  owners: { name: "محمد", number: "972532121036" },
  instagram: "https://www.instagram.com/thararealestates/",
};
