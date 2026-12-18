import { whatsappContact } from "@/content/release";

/** Static fallback: no SDK, sending, collection or external request. */
export function InquiryRecovery({ className }: { className?: string }) {
  return (
    <p className={className} data-inquiry-recovery>
      إذا لم يفتح واتساب، ابحثوا عن الرقم{" "}
      <bdi dir="ltr">{whatsappContact.display}</bdi>{" "}
      داخل التطبيق وأضيفوا تفاصيل استفساركم.
    </p>
  );
}
