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

const IS_DEV = process.env.NODE_ENV !== "production";

const CONTENT_SECURITY_POLICY = [
  "default-src 'self'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
  "object-src 'none'",
  IS_DEV ? "script-src 'self' 'unsafe-inline' 'unsafe-eval'" : "script-src 'self' 'unsafe-inline'",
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
  { key: "Cross-Origin-Resource-Policy", value: "same-origin" },
  { key: "Strict-Transport-Security", value: "max-age=31536000; includeSubDomains" },
];

const SEO_BOT_UA_RE =
  /Googlebot|Bingbot|Slurp|DuckDuckBot|Baiduspider|YandexBot|facebookexternalhit|Twitterbot|WhatsApp|TelegramBot|LinkedInBot|Discordbot|Applebot|Pinterestbot|Slackbot|Embedly|ia_archiver|SemrushBot|AhrefsBot/i;

const nextConfig: NextConfig = {
  poweredByHeader: false,
  // Emit synchronous <head> metadata for SEO/social crawlers while keeping Streaming SSR enabled for browsers.
  htmlLimitedBots: SEO_BOT_UA_RE,
  experimental: {
    optimizePackageImports: ["@phosphor-icons/react"],
  },
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: SECURITY_HEADERS,
      },
      {
        source: "/soal-visuals/(.*)",
        headers: [
          { key: "Cache-Control", value: "public, max-age=31536000, immutable" },
        ],
      },
      {
        source: "/logos/(.*)",
        headers: [
          { key: "Cache-Control", value: "public, max-age=31536000, immutable" },
        ],
      },
    ];
  },
};

export default nextConfig;
