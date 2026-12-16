import { inquiryHref } from "./release";
import type { DetailPhoto } from "./villa-detail-preview";

// DEC-V1-STATIC-01. These are discussion topics, not approved service obligations.
export const ownerMessage = "مرحباً ثرا، أنا صاحب فيلا وأود مناقشة إمكانية التعاون في تسويق وإدارة فيلتي في أريحا.";
const ownerUrl = new URL(inquiryHref);
ownerUrl.searchParams.set("text", ownerMessage);
export const ownerInquiryHref = ownerUrl.toString();

export const ownerQuestions = [
  "هل تعكس الصور واقع المكان؟",
  "هل يجد الضيف المعلومات التي يحتاجها؟",
  "هل طريقة التعامل مع الاستفسارات واضحة؟",
] as const;

export const ownerTopics = [
  { title: "التسويق وعرض الفيلا", description: "ما الأصول والمعلومات والموافقات المتاحة؟ وما طريقة العرض والقنوات التي يمكن الاتفاق عليها؟" },
  { title: "الاستفسارات والتنسيق", description: "من يتلقى الاستفسارات ويتابع التواصل؟ ومن يؤكد التفاصيل للضيف؟" },
  { title: "التشغيل والمرافق", description: "ما المسؤوليات التي تبقى لدى المالك، وما الذي يمكن أن يشمله التعاون إن اتفق الطرفان؟" },
  { title: "الشروط التجارية", description: "كيف تُحدد الأسعار والتوفر والرسوم، وما حدود الاتفاق؟ تُناقش الشروط ولا تُفترض مسبقاً." },
] as const;

export const ownerSteps = [
  { number: "٠١", title: "عرّفونا بالمكان", description: "ابدؤوا باسم الفيلا والمنطقة وفكرة أولية عن احتياجاتكم.", actor: "المالك", outcome: "تعريف أولي بالمكان" },
  { number: "٠٢", title: "نتحدث معاً", description: "نناقش طبيعة المكان وأهدافكم من التعاون.", actor: "المالك وثرا", outcome: "فهم الاحتياجات والأولويات" },
  { number: "٠٣", title: "نتفق على النطاق", description: "تُحدد المسؤوليات والشروط قبل الالتزام.", actor: "المالك وثرا", outcome: "نطاق وشروط قابلة للمراجعة" },
  { number: "٠٤", title: "نبدأ باتفاق", description: "لا يبدأ التعاون إلا بعد موافقة الطرفين.", actor: "الطرفان", outcome: "اتفاق واضح إذا تم اعتماده" },
] as const;

export const ownerFaq = [
  { question: "أين تعمل ثرا؟", answer: "ينصب اهتمام ثرا على الفلل الخاصة في أريحا. تواصلوا معنا لمناقشة موقع فيلتكم." },
  { question: "ما الذي يشمله التعاون؟", answer: "نناقش نطاق التسويق والإدارة بحسب طبيعة الفيلا والاتفاق الممكن بين الطرفين." },
  { question: "كيف تحدد الأسعار والرسوم؟", answer: "تُناقش الشروط التجارية والمسؤوليات قبل البدء. لا توجد عمولة معلنة أو رسوم محددة في هذه المعاينة." },
  { question: "هل يبدأ التعاون بمجرد التواصل؟", answer: "لا. الاستفسار بداية للمناقشة وليس قبولاً للفيلا أو اتفاقاً تعاقدياً." },
] as const;

export const ownerMedia = {
  hero: {
    key: "owners-architecture",
    source: "IMG_4596.webp",
    alt: "أقواس معمارية فوق مساحة ماء وجلسات؛ أصل تاريخي للمعاينة وليس إثباتاً لعمل ثرا.",
    desktopRatio: [3, 2], mobileRatio: [4, 5], focalY: 0.48,
  },
  method: {
    key: "owners-method",
    source: "IMG_6884.webp",
    alt: "مظلة من القش ومقاعد بجوار جدار فاتح؛ صورة توضيحية من الأصول التاريخية.",
    desktopRatio: [3, 2], mobileRatio: [4, 5], focalY: 0.52,
  },
} as const satisfies Record<string, DetailPhoto>;

// O04 intentionally omitted until a genuine approved example of completed work exists.
export const ownerPreview = {
  publication: "preview-only",
  proof: null,
  serviceAgreement: null,
  processApproved: false,
  imageNotice: "صورة توضيحية للمعاينة فقط؛ لا تمثل دليلاً على خدمة نفذتها ثرا.",
} as const;

// R16-only derivatives; R17 About retains its original media contract.
export const ownerRefinementMedia = {
  hero: {...ownerMedia.hero, key:"owners-r16-architecture"},
  method: {...ownerMedia.method, key:"owners-r16-method"},
} as const satisfies Record<string, DetailPhoto>;
