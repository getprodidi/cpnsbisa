import { NextRequest, NextResponse } from "next/server";

const MUTATING_METHODS = new Set(["POST", "PUT", "PATCH", "DELETE"]);

/**
 * 1. Blocks automated React Server Action probes (`Next-Action` header),
 *    since CPNSbisa uses zero Server Actions (all mutations go through /api/*).
 * 2. Defense-in-depth CSRF protection for all mutating /api/* requests.
 *    Complements SameSite=Lax session cookies by verifying Origin and Sec-Fetch-Site.
 */
export function middleware(req: NextRequest) {
  if (req.headers.has("next-action")) {
    return NextResponse.json(
      { error: "Server Actions tidak aktif di layanan ini." },
      { status: 400 }
    );
  }

  if (!req.nextUrl.pathname.startsWith("/api/")) {
    return NextResponse.next();
  }

  if (!MUTATING_METHODS.has(req.method)) {
    return NextResponse.next();
  }

  const secFetchSite = req.headers.get("sec-fetch-site");
  if (secFetchSite === "cross-site") {
    return NextResponse.json(
      { error: "Permintaan lintas situs (cross-site) tidak diizinkan." },
      { status: 403 }
    );
  }

  const origin = req.headers.get("origin");
  if (origin) {
    // Trust only Host (explicitly overwritten by Nginx `proxy_set_header Host $host`),
    // never client-spoofable X-Forwarded-Host.
    const host = (req.headers.get("host") || "").split(",")[0].trim().toLowerCase();

    try {
      const originHost = new URL(origin).host.toLowerCase();
      if (host && originHost !== host) {
        return NextResponse.json(
          { error: "Origin permintaan tidak cocok dengan host server." },
          { status: 403 }
        );
      }
    } catch {
      return NextResponse.json({ error: "Header Origin tidak valid." }, { status: 403 });
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico|robots.txt|sitemap.xml).*)"],
};
