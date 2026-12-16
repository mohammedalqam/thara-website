import { whatsappContact } from "@/content/release";

/** Editorial prompts, never availability, pricing, a receipt or visitor data. */
export const inquiryTopics = [
  {
    id: "stay",
    number: "01",
    title: "الموعد والتوفّر",
    detail: "لنبدأ بالسؤال عن الإقامة.",
    phrase: "الإقامة والتوفّر في الفيلا المميزة",
  },
  {
    id: "place",
    number: "02",
    title: "تفاصيل الفيلا",
    detail: "ما الذي تودّون معرفته عن المكان؟",
    phrase: "تفاصيل الفيلا المميزة",
  },
  {
    id: "arrangements",
    number: "03",
    title: "ترتيبات الإقامة",
    detail: "لنتحدث عن التفاصيل التي تهمّكم.",
    phrase: "ترتيبات الإقامة في الفيلا المميزة",
  },
] as const;

export type InquiryTopic = (typeof inquiryTopics)[number]["id"];

export function inquiryMessage(topic: InquiryTopic) {
  const choice =
    inquiryTopics.find((item) => item.id === topic) ?? inquiryTopics[0];
  return `مرحباً ثرا، أود الاستفسار عن ${choice.phrase}.`;
}

export function inquiryLink(topic: InquiryTopic) {
  return `https://wa.me/${whatsappContact.digits}?text=${encodeURIComponent(inquiryMessage(topic))}`;
}
