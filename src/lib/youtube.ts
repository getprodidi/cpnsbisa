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

function isPrivateOrLocalVideoHost(rawHost: string): boolean {
  const host = rawHost.toLowerCase().replace(/^\[|\]$/g, "");
  if (
    !host ||
    host === "localhost" ||
    host.endsWith(".local") ||
    host.endsWith(".internal")
  ) {
    return true;
  }

  const ipv4Match = host.match(/^(\d{1,3})\.(\d{1,3})\.(\d{1,3})\.(\d{1,3})$/);
  if (ipv4Match) {
    const [a, b] = [Number(ipv4Match[1]), Number(ipv4Match[2])];
    if (a === 0 || a === 10 || a === 127) return true;
    if (a === 169 && b === 254) return true;
    if (a === 172 && b >= 16 && b <= 31) return true;
    if (a === 192 && b === 168) return true;
    if (a === 100 && b >= 64 && b <= 127) return true;
    if (a >= 224) return true;
    return false;
  }

  // Reject any IPv6 loopback, unspecified, ULA, link-local, multicast, or IPv4-mapped host literals
  if (host.includes(":")) {
    if (
      host === "::" ||
      host === "::1" ||
      host.startsWith("fc") ||
      host.startsWith("fd") ||
      host.startsWith("fe8") ||
      host.startsWith("fe9") ||
      host.startsWith("fea") ||
      host.startsWith("feb") ||
      host.startsWith("ff") ||
      host.startsWith("::ffff:") ||
      host.startsWith("0:0:0:0:")
    ) {
      return true;
    }
  }

  return false;
}

/**
 * Validates a direct HTTPS MP4/WebM video URL (for Cloudflare R2 public buckets or custom CDN domains).
 * Rejects non-HTTPS schemes, embedded credentials, and local/private/CGNAT hostnames.
 */
export function extractDirectVideoUrl(raw: string): string | null {
  const input = String(raw || "").trim();
  if (!input || !/^https:\/\//i.test(input)) return null;

  try {
    const url = new URL(input);
    if (url.protocol !== "https:" || url.username || url.password) {
      return null;
    }
    if (isPrivateOrLocalVideoHost(url.hostname)) {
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
