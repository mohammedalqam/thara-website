import type { Metadata } from "next";
import { OtherVillaPage } from "@/components/villa/other-villa-page";
import { otherVillaDetail } from "@/content/other-villa-preview";

const detail = otherVillaDetail("hudoo");
export const metadata: Metadata = {
  title: "فيلا الهدوء | ثرا — معاينة R15",
  description: "معاينة خاصة للتكوين الفني؛ الصور والمواصفات قيد التحقق.",
  robots: { index: false, follow: false, nocache: true },
};
export default function Page() {
  return <OtherVillaPage detail={detail} />;
}
