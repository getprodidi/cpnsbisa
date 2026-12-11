const FALLBACK_PATH = "/dashboard";
// Only a parsing base so relative inputs resolve against a known origin.
const PARSE_ORIGIN = "https://cpnsbisa.com";
// Browsers strip tab/newline from URLs and trim leading/trailing control characters,
// which is how "/<tab>/evil.com" slips past a plain startsWith("//") check.
const CONTROL_CHARS_RE = /[\u0000-\u001F\u007F]/;

/**
 * Keeps post-login redirects (`?next=`) on this origin.
 *
 * Must go through the URL parser instead of string checks: the parser drops
 * tab/newline characters and treats "\" like "/", so "/\t/example.com" and
 * "/\example.com" both resolve to the external "//example.com".
 */
export function sanitizeInternalNextPath(raw?: string): string {
  if (typeof raw !== "string") return FALLBACK_PATH;
  const trimmed = raw.trim();
  if (!trimmed.startsWith("/") || trimmed.includes("\\") || CONTROL_CHARS_RE.test(trimmed)) {
    return FALLBACK_PATH;
  }
  try {
    const url = new URL(trimmed, PARSE_ORIGIN);
    if (
      url.origin !== PARSE_ORIGIN ||
      !url.pathname.startsWith("/") ||
      url.pathname.startsWith("//") ||
      url.pathname.includes("\\") ||
      url.pathname.startsWith("/api/auth/")
    ) {
      return FALLBACK_PATH;
    }
    return `${url.pathname}${url.search}${url.hash}`;
  } catch {
    return FALLBACK_PATH;
  }
}

function isPrivateOrLocalHostname(rawHost: string): boolean {
  const host = rawHost.toLowerCase().replace(/^\[|\]$/g, "");
  if (!host || host === "localhost" || host.endsWith(".local") || host.endsWith(".internal")) {
    return true;
  }
  const ipv4 = host.match(/^(\d{1,3})\.(\d{1,3})\.(\d{1,3})\.(\d{1,3})$/);
  if (ipv4) {
    const [a, b] = [Number(ipv4[1]), Number(ipv4[2])];
    if (a === 0 || a === 10 || a === 127) return true;
    if (a === 169 && b === 254) return true;
    if (a === 172 && b >= 16 && b <= 31) return true;
    if (a === 192 && b === 168) return true;
    if (a === 100 && b >= 64 && b <= 127) return true;
    if (a >= 224) return true;
    return false;
  }
  if (host.includes(":")) {
    return (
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
    );
  }
  return false;
}

/**
 * Validates CTA hrefs stored in announcements or external links:
 * allows only safe internal relative paths or clean https:// URLs.
 */
export function sanitizeSafeHref(raw?: string | null): string | null {
  if (typeof raw !== "string") return null;
  const trimmed = raw.trim().slice(0, 200);
  if (!trimmed || CONTROL_CHARS_RE.test(trimmed)) return null;

  if (trimmed.startsWith("/")) {
    if (trimmed.startsWith("//") || trimmed.includes("\\")) return null;
    try {
      const url = new URL(trimmed, PARSE_ORIGIN);
      if (
        url.origin !== PARSE_ORIGIN ||
        !url.pathname.startsWith("/") ||
        url.pathname.startsWith("//") ||
        url.pathname.includes("\\")
      ) {
        return null;
      }
      return `${url.pathname}${url.search}${url.hash}`;
    } catch {
      return null;
    }
  }

  if (trimmed.startsWith("https://")) {
    try {
      const url = new URL(trimmed);
      if (
        url.protocol !== "https:" ||
        url.username ||
        url.password ||
        isPrivateOrLocalHostname(url.hostname)
      ) {
        return null;
      }
      return url.toString();
    } catch {
      return null;
    }
  }

  return null;
}
