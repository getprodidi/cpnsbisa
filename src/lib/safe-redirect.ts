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
      if (url.protocol !== "https:" || url.username || url.password) return null;
      return url.toString();
    } catch {
      return null;
    }
  }

  return null;
}
