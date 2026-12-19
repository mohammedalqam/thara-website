import type { Metadata, Viewport } from "next";
import { readColorToken } from "@/styles/read-token";
import "@/styles/tokens.css";
import "@/styles/fonts.css";
import "@/styles/globals.css";

export const metadata: Metadata = {
  title: "ثرا — فلل خاصة في أريحا",
  description:
    "معاينة خاصة لمجموعة ثرا. لا حجز أو إرسال فعلي.",
  robots: { index: false, follow: false, nocache: true },
  icons: { icon: "data:," },
};
export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: readColorToken("stone"),
};
export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ar" dir="rtl">
      <head>
        <link
          rel="preload"
          href="/fonts/amiri-regular.woff2"
          as="font"
          type="font/woff2"
          crossOrigin="anonymous"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
