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
    if (
      req.nextUrl.pathname === "/verify-email" ||
      req.nextUrl.pathname === "/reset-password"
    ) {
      const res = NextResponse.next();
      res.headers.set("Cache-Control", "no-store, no-cache, must-revalidate");
      res.headers.set("Pragma", "no-cache");
      res.headers.set("Referrer-Policy", "no-referrer");
      return res;
    }
    return NextResponse.next();
  }

  if (!MUTATING_METHODS.has(req.method)) {
    return NextResponse.next();
  }

  const secFetchSite = req.headers.get("sec-fetch-site")?.toLowerCase() ?? "";
  if (secFetchSite && secFetchSite !== "same-origin" && secFetchSite !== "none") {
    return NextResponse.json(
      { error: "Permintaan lintas situs (cross-site) tidak diizinkan." },
      { status: 403 }
    );
  }

  // Trust only Host (explicitly overwritten by Nginx `proxy_set_header Host $host`),
  // never client-spoofable X-Forwarded-Host.
  const host = (req.headers.get("host") || "").split(",")[0].trim().toLowerCase();
  const forwardedProto = (req.headers.get("x-forwarded-proto") || "")
    .split(",")[0]
    .trim()
    .toLowerCase();
  const origin = req.headers.get("origin");
  const referer = req.headers.get("referer");

  if (origin) {
    try {
      const originUrl = new URL(origin);
      const originHost = originUrl.host.toLowerCase();
      if (!host || originHost !== host) {
        return NextResponse.json(
          { error: "Origin permintaan tidak cocok dengan host server." },
          { status: 403 }
        );
      }
      if (forwardedProto === "https" && originUrl.protocol !== "https:") {
        return NextResponse.json(
          { error: "Protokol Origin tidak sesuai dengan koneksi HTTPS server." },
          { status: 403 }
        );
      }
    } catch {
      return NextResponse.json({ error: "Header Origin tidak valid." }, { status: 403 });
    }
  } else if (referer) {
    try {
      const refererUrl = new URL(referer);
      const refererHost = refererUrl.host.toLowerCase();
      if (!host || refererHost !== host) {
        return NextResponse.json(
          { error: "Referer permintaan tidak cocok dengan host server." },
          { status: 403 }
        );
      }
      if (forwardedProto === "https" && refererUrl.protocol !== "https:") {
        return NextResponse.json(
          { error: "Protokol Referer tidak sesuai dengan koneksi HTTPS server." },
          { status: 403 }
        );
      }
    } catch {
      return NextResponse.json({ error: "Header Referer tidak valid." }, { status: 403 });
    }
  } else if (req.cookies.has("cpnsbisa_session") && secFetchSite !== "same-origin") {
    return NextResponse.json(
      { error: "Header asal permintaan (Origin/Referer) diperlukan untuk sesi terautentikasi." },
      { status: 403 }
    );
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico|robots.txt|sitemap.xml).*)"],
};
