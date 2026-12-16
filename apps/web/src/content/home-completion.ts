import { villas } from "./villas";
import { whatsappContact } from "./release";
export function whatsappMessage(message: string) {
  return `https://wa.me/${whatsappContact.digits}?text=${encodeURIComponent(message)}`;
}
export const homeVillas = villas
  .filter((v) => v.key !== "featured")
  .map((v, i) => ({
    ...v,
    number: ["٠١", "٠٢", "٠٣"][i],
    image: `/preview-media/home-index-${v.key}-1200.webp`,
    small: `/preview-media/home-index-${v.key}-640.webp`,
    alt: "صورة أصلية مؤقتة للتكوين، لا تثبت هوية هذه الفيلا.",
    href: whatsappMessage(`مرحباً ثرا، أود الاستفسار عن ${v.name} في أريحا.`),
  }));
export const ownerInquiry = whatsappMessage(
  "مرحباً ثرا، أنا مالك فيلا وأود الاستفسار عن خدمات التسويق والإدارة وآلية التعاون.",
);
export const homeQuestions = [
  {
    question: "كيف أستفسر عن التوفّر؟",
    answer:
      "اختاروا الفيلا، وافتحوا محادثة ثرا عبر واتساب. أضيفوا موعد الإقامة وعدد الضيوف داخل المحادثة للسؤال عن التفاصيل. الموقع لا يعرض إتاحة آنية.",
  },
  {
    question: "هل فتح واتساب يعني تأكيد الإقامة؟",
    answer:
      "فتح الرابط يجهّز رسالة فقط؛ راجعوها وأرسلوها داخل واتساب. الاستفسار لا يُعدّ تأكيداً للحجز.",
  },
  {
    question: "أين أعرف السعر وشروط الإقامة؟",
    answer:
      "اسألوا ثرا عن السعر وشروط الإقامة الخاصة بالفيلا والموعد قبل الاتفاق. لا يعرض هذا الإصدار أسعاراً أو سياسة دفع وإلغاء غير معتمدة.",
  },
];
