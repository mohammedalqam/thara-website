/** Document 04/08 v1.0 + owner-confirmed business/location; editorial preview copy. */
export const homeStory = {
  manifesto: {
    definition: "ثرا، مجموعة فلل خاصة في أريحا.",
    title: ["المكان ليس", "مجرّد عنوان."],
    body: "من الصورة إلى المعلومة، تبدأ معرفة المكان قبل الوصول إليه.",
    link: "اقترب من المكان",
  },
  place: {
    location: "أريحا، فلسطين",
    title: "للضوء هنا طريقته.",
    body: "في أريحا، يبدأ اختيار مكان الإقامة من تفاصيله الصغيرة.",
    caption: "ضوء على حافة الماء.",
    detailCaption: "والظل، من قرب.",
    previewNote: "صور أصلية من أريحا · مواد مؤقتة للمعاينة",
  },
} as const;

/** Sources and use in Jericho confirmed by the owner; final art/crop approval pending. */
export const placeMedia = {
  status: "temporary-preview",
  locationConfirmed: true,
  wide: {
    src: "/preview-media/place-wide-1440.webp",
    srcSet:
      "/preview-media/place-wide-960.webp 960w, /preview-media/place-wide-1440.webp 1440w",
    sizes: "(min-width: 900px) 70vw, 100vw",
    width: 1440,
    height: 900,
    alt: "خطوط ضوء فوق ماء المسبح وحافته، ومقعدان أبيضان في مقدمة الصورة، في أريحا.",
  },
  mobile: {
    src: "/preview-media/place-mobile-780.webp",
    srcSet:
      "/preview-media/place-mobile-576.webp 576w, /preview-media/place-mobile-780.webp 780w",
    width: 780,
    height: 975,
  },
  detail: {
    src: "/preview-media/place-detail-480.webp",
    srcSet:
      "/preview-media/place-detail-320.webp 320w, /preview-media/place-detail-480.webp 480w",
    sizes: "(min-width: 900px) 25vw, 60vw",
    width: 480,
    height: 640,
    alt: "تفصيل مظلّة بلون القش أمام جدار فاتح وداكن في أريحا.",
  },
} as const;
