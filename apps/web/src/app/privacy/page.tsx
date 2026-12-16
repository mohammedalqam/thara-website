import type { Metadata } from "next";
import { LegalPreview } from "@/components/support/legal-preview";

export const metadata: Metadata = {
  title: "سياسة الخصوصية | ثرا — مسودة غير معتمدة",
  robots: { index: false, follow: false, nocache: true },
};

export default function Page() {
  return <LegalPreview kind="privacy" />;
}
