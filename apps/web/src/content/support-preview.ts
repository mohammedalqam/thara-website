import { inquiryHref } from "./release";
import { ownerInquiryHref } from "./owners-preview";
import { collectionPreview, villaInquiryLink } from "./collection-preview";

export const contactOptions = [
  {
    title: "الفيلا المميزة",
    description: "استفسروا عن تفاصيل الإقامة والموعد الذي ترغبون فيه.",
    href: villaInquiryLink(collectionPreview[0].villa),
    action: "استفسار عن الفيلا المميزة",
    kind: "featured",
  },
  {
    title: "مجموعة الفلل",
    description: "تحدثوا معنا عن المكان الذي يناسب احتياجاتكم.",
    href: inquiryHref,
    action: "استفسار عن الفلل",
    kind: "guest",
  },
  {
    title: "تعاون الملاك",
    description: "ناقشوا معنا إمكانية تسويق وإدارة فيلتكم.",
    href: ownerInquiryHref,
    action: "استفسار مالك",
    kind: "owner",
  },
] as const;

// Editorial review checklist, never an approved legal policy.
// The public release must replace these drafts with approved content.
export const legalDrafts = {
  privacy: {
    title: "سياسة الخصوصية",
    status: "awaiting-approval",
    approvedVersion: null,
    sections: [
      { id: "controller", title: "الجهة المسؤولة", pending: "اعتماد الاسم القانوني للجهة المسؤولة وبيانات التواصل." },
      { id: "data", title: "البيانات وأغراض استخدامها", pending: "حصر البيانات التي تعالجها الاستضافة وقنوات التواصل وأي خدمات إضافية فعلية." },
      { id: "external", title: "القنوات الخارجية", pending: "مراجعة انتقال الزائر إلى واتساب والجهات المستلمة للبيانات." },
      { id: "retention", title: "الاحتفاظ والأمان", pending: "اعتماد إجراءات الاحتفاظ والحذف والحماية وفق الممارسة الفعلية." },
      { id: "rights", title: "حقوق المستخدم", pending: "تحديد الحقوق وآلية تقديم الطلبات والرد عليها بحسب القواعد المنطبقة." },
      { id: "tracking", title: "الكوكيز والتحليلات", pending: "التحقق من تقنيات الاستضافة والتحليلات الفعلية قبل صياغة الإفصاح." },
    ],
  },
  terms: {
    title: "الشروط والأحكام",
    status: "awaiting-approval",
    approvedVersion: null,
    sections: [
      { id: "scope", title: "نطاق الموقع", pending: "اعتماد نطاق العرض التسويقي والاستفسارات والجهة المقدمة للخدمات." },
      { id: "information", title: "المعلومات والصور", pending: "مراجعة مسؤولية تحديث المعلومات وحقوق نشر الأصول." },
      { id: "inquiries", title: "الاستفسارات والاتفاقات", pending: "توضيح الفرق بين الاستفسار والاتفاق الفعلي على الإقامة أو التعاون." },
      { id: "responsibilities", title: "المسؤوليات", pending: "اعتماد مسؤوليات الأطراف والشروط التي تنطبق على التعاملات الفعلية." },
      { id: "contact", title: "التواصل وتسوية الخلافات", pending: "اعتماد قناة التواصل والآلية والنطاق القانوني المناسب." },
    ],
  },
} as const;
export type LegalDraftKey = keyof typeof legalDrafts;
