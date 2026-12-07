const YT_ID_REGEX = /^[a-zA-Z0-9_-]{11}$/;
const DIRECT_VIDEO_EXT_REGEX = /\.(mp4|webm|m4v)(\?.*)?$/i;

/**
 * Extracts and validates an 11-character YouTube video ID from standard watch URLs,
 * youtu.be short links, Shorts URLs, embed URLs, or a raw ID.
 */
export function extractYoutubeId(raw: string): string | null {
  const input = String(raw || "").trim();
  if (!input) return null;
  if (YT_ID_REGEX.test(input)) return input;

  try {
    const url = new URL(input.startsWith("http") ? input : `https://${input}`);
    const host = url.hostname.replace(/^www\./, "").toLowerCase();

    if (host === "youtu.be") {
      const id = url.pathname.split("/").filter(Boolean)[0] || "";
      return YT_ID_REGEX.test(id) ? id : null;
    }

    if (host === "youtube.com" || host === "m.youtube.com" || host === "youtube-nocookie.com") {
      const vParam = url.searchParams.get("v");
      if (vParam && YT_ID_REGEX.test(vParam)) return vParam;

      const parts = url.pathname.split("/").filter(Boolean);
      if (parts.length >= 2 && ["shorts", "embed", "live", "v"].includes(parts[0])) {
        return YT_ID_REGEX.test(parts[1]) ? parts[1] : null;
      }
    }
  } catch {
    return null;
  }

  return null;
}

/**
 * Validates a direct HTTPS MP4/WebM video URL (for Cloudflare R2 public buckets or custom CDN domains).
 * Rejects non-HTTPS schemes and local/private hostnames.
 */
export function extractDirectVideoUrl(raw: string): string | null {
  const input = String(raw || "").trim();
  if (!input || !/^https:\/\//i.test(input)) return null;

  try {
    const url = new URL(input);
    const host = url.hostname.toLowerCase();
    if (
      !host ||
      host === "localhost" ||
      host.endsWith(".local") ||
      /^(127\.|10\.|192\.168\.|169\.254\.|0\.)/.test(host)
    ) {
      return null;
    }
    if (!DIRECT_VIDEO_EXT_REGEX.test(url.pathname)) {
      return null;
    }
    return url.toString();
  } catch {
    return null;
  }
}

export function isDirectVideoUrl(value: string): boolean {
  return extractDirectVideoUrl(value) !== null;
}

export function normalizeVideoStorageValue(raw: string): {
  kind: "mp4" | "youtube";
  value: string;
} | null {
  const direct = extractDirectVideoUrl(raw);
  if (direct) return { kind: "mp4", value: direct };

  const yt = extractYoutubeId(raw);
  if (yt) return { kind: "youtube", value: yt };

  return null;
}
