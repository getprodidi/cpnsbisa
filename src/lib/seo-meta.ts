import type { Metadata } from "next";

export const SITE_URL = "https://cpnsbisa.com";

export function trimMetaText(raw: string, maxLen: number): string {
  const clean = raw.replace(/\s+/g, " ").trim();
  if (clean.length <= maxLen) return clean;
  const slice = clean.slice(0, maxLen - 1);
  const lastSpace = slice.lastIndexOf(" ");
  const cut = lastSpace > Math.floor(maxLen * 0.65) ? slice.slice(0, lastSpace) : slice;
  return `${cut.replace(/[,;:\-–—]+$/, "").trim()}…`;
}

export function buildPublicMetadata(opts: {
  path: string;
  title: string;
  description: string;
  type?: "website" | "article";
  keywords?: string[];
}): Metadata {
  const normalizedPath = opts.path === "/" ? "/" : `/${opts.path.replace(/^\/+|\/+$/g, "")}`;
  const fullUrl = normalizedPath === "/" ? SITE_URL : `${SITE_URL}${normalizedPath}`;
  const description = trimMetaText(opts.description, 158);
  const ogTitle = `${opts.title} | CPNSbisa!`;

  return {
    title: opts.title,
    description,
    ...(opts.keywords ? { keywords: opts.keywords } : {}),
    alternates: { canonical: normalizedPath },
    openGraph: {
      type: opts.type ?? "website",
      locale: "id_ID",
      siteName: "CPNSbisa!",
      url: fullUrl,
      title: ogTitle,
      description,
    },
    twitter: {
      card: "summary_large_image",
      title: ogTitle,
      description,
    },
  };
}
