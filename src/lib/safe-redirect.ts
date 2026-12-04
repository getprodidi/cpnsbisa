const FALLBACK_PATH = "/dashboard";
// Only a parsing base so relative inputs resolve against a known origin.
const PARSE_ORIGIN = "https://cpnsbisa.web.id";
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
  if (!trimmed.startsWith("/") || CONTROL_CHARS_RE.test(trimmed)) {
    return FALLBACK_PATH;
  }
  try {
    const url = new URL(trimmed, PARSE_ORIGIN);
    if (url.origin !== PARSE_ORIGIN) return FALLBACK_PATH;
    return `${url.pathname}${url.search}${url.hash}`;
  } catch {
    return FALLBACK_PATH;
  }
}
