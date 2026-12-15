import type { NextConfig } from "next";

if (process.env.THARA_PREVIEW_ONLY !== "1") {
  throw new Error(
    "This unreleased application requires THARA_PREVIEW_ONLY=1. No public deployment is authorized.",
  );
}

const config: NextConfig = {
  output: process.env.THARA_STATIC_EXPORT === "1" ? "export" : undefined,
  poweredByHeader: false,
  reactStrictMode: true,
  allowedDevOrigins: ["127.0.0.1"],
  turbopack: { root: process.cwd() },
  outputFileTracingRoot: process.cwd(),
  // This application is an authenticated Cloud preview, never the Pages build.
  async headers() {
    if (process.env.THARA_STATIC_EXPORT === "1") return [];
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Robots-Tag", value: "noindex, nofollow, noarchive" },
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "no-referrer" },
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=()",
          },
          {
            key: "Content-Security-Policy",
            value: `default-src 'self'; script-src 'self' 'unsafe-inline' ${process.env.NODE_ENV === "development" ? "'unsafe-eval'" : ""}; style-src 'self' 'unsafe-inline'; img-src 'self' data:; media-src 'self'; font-src 'self'; connect-src 'self' ${process.env.NODE_ENV === "development" ? "ws:" : ""}; object-src 'none'; base-uri 'none'; form-action 'none'; frame-ancestors 'none'`,
          },
        ],
      },
    ];
  },
};
export default config;
