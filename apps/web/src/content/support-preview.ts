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
    action: "استفسار عن فيلا",
    kind: "guest",
  },
  {
    title: "تعاون الملاك",
    description: "ناقشوا معنا إمكانية تسويق وإدارة فيلتكم.",
    href: ownerInquiryHref,
    action: "التعاون مع ثرا",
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
    effectiveDate: null,
    sections: [
      { id: "controller", title: "الجهة المسؤولة", pending: "اعتماد الاسم القانوني للجهة المسؤولة وبيانات التواصل." },
      { id: "data", title: "البيانات وأغراض استخدامها", pending: "حصر البيانات التي تعالجها الاستضافة وقنوات التواصل وأي خدمات إضافية فعلية." },
      { id: "basis", title: "أساس المعالجة", pending: "تحديد الأساس المناسب لكل غرض وفق الممارسات والقواعد المنطبقة، ومراجعته قبل اعتماد النص." },
      { id: "external", title: "القنوات الخارجية", pending: "حصر الجهات المستلمة الفعلية ومراجعة انتقال الزائر إلى واتساب، دون افتراض اتفاقات أو ضمانات." },
      { id: "retention", title: "الاحتفاظ والأمان", pending: "اعتماد إجراءات الاحتفاظ والحذف والحماية وفق الممارسة الفعلية." },
      { id: "rights", title: "حقوق المستخدم", pending: "تحديد الحقوق وآلية تقديم الطلبات والرد عليها بحسب القواعد المنطبقة." },
      { id: "tracking", title: "الكوكيز والتحليلات", pending: "التحقق من تقنيات الاستضافة والتحليلات الفعلية قبل صياغة الإفصاح." },
    ],
  },
  terms: {
    title: "الشروط والأحكام",
    status: "awaiting-approval",
    approvedVersion: null,
    effectiveDate: null,
    sections: [
      { id: "scope", title: "نطاق الموقع", pending: "اعتماد نطاق العرض التسويقي والاستفسارات والجهة المقدمة للخدمات." },
      { id: "information", title: "المعلومات والصور", pending: "مراجعة مسؤولية تحديث المعلومات وحقوق نشر الأصول." },
      { id: "inquiries", title: "الاستفسارات والاتفاقات", pending: "توضيح الفرق بين الاستفسار والاتفاق الفعلي على الإقامة أو التعاون." },
      { id: "responsibilities", title: "المسؤوليات", pending: "اعتماد مسؤوليات الأطراف والشروط التي تنطبق على التعاملات الفعلية." },
      { id: "limits", title: "الحدود والشروط المطبقة", pending: "تحديد الحدود والشروط المناسبة للخدمات الفعلية بعد مراجعتها؛ لا توجد صياغة معتمدة في هذه المعاينة." },
      { id: "contact", title: "التواصل وتسوية الخلافات", pending: "اعتماد قناة التواصل والآلية والنطاق القانوني المناسب." },
    ],
  },
} as const;
export type LegalDraftKey = keyof typeof legalDrafts;
