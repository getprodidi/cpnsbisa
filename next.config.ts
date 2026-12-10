import type { NextConfig } from "next";

function resolveExtraHttpsR2Origin(): string {
  const raw = (process.env.NEXT_PUBLIC_R2_PUBLIC_URL || process.env.R2_PUBLIC_URL || "").trim();
  if (!raw || !raw.startsWith("https://")) return "";
  try {
    return new URL(raw).origin;
  } catch {
    return "";
  }
}

const EXTRA_R2_ORIGIN = resolveExtraHttpsR2Origin();
const R2_MEDIA_ORIGINS = [
  "https://*.cpnsbisa.com",
  ...(EXTRA_R2_ORIGIN && EXTRA_R2_ORIGIN !== "https://cpnsbisa.com" ? [EXTRA_R2_ORIGIN] : []),
].join(" ");

const CONTENT_SECURITY_POLICY = [
  "default-src 'self'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
  "object-src 'none'",
  "script-src 'self' 'unsafe-inline'",
  "style-src 'self' 'unsafe-inline'",
  `img-src 'self' data: blob: https://i.ytimg.com ${R2_MEDIA_ORIGINS}`,
  "font-src 'self' data:",
  "connect-src 'self'",
  `media-src 'self' blob: ${R2_MEDIA_ORIGINS}`,
  "frame-src 'self' blob: https://www.youtube-nocookie.com",
  "worker-src 'self'",
  "manifest-src 'self'",
  "upgrade-insecure-requests",
].join("; ");

const SECURITY_HEADERS = [
  { key: "Content-Security-Policy", value: CONTENT_SECURITY_POLICY },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  {
    key: "Permissions-Policy",
    value: "camera=(self), microphone=(), geolocation=(), payment=(), usb=(), interest-cohort=()",
  },
  { key: "Cross-Origin-Opener-Policy", value: "same-origin" },
  { key: "Strict-Transport-Security", value: "max-age=31536000; includeSubDomains" },
];

const nextConfig: NextConfig = {
  poweredByHeader: false,
  // Emit <title>, <meta description>, <link rel="canonical">, and OpenGraph synchronously inside <head>.
  htmlLimitedBots: /.*/,
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: SECURITY_HEADERS,
      },
    ];
  },
};

export default nextConfig;
