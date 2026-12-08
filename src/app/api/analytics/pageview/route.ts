import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getSessionUser } from "@/lib/auth";
import { checkRateLimit, getClientIp, normalizeIpForRateLimit } from "@/lib/rate-limit";
import { stripUnsafeControlChars } from "@/lib/chat-moderation";

export async function POST(req: Request) {
  try {
    const ip = getClientIp(req);
    const rate = checkRateLimit({
      key: `pv:ip:${normalizeIpForRateLimit(ip)}`,
      limit: 60,
      windowMs: 60 * 1000,
    });
    if (!rate.allowed) {
      return NextResponse.json({ ok: true, throttled: true }, { status: 200 });
    }

    const body = await req.json();
    const rawPath = stripUnsafeControlChars(String(body.path || "/")).trim().slice(0, 200);
    const path = rawPath.startsWith("/") && !rawPath.startsWith("//") && !rawPath.includes("\\") ? rawPath : "/";
    const sessionHash = String(body.sessionHash || "anon")
      .replace(/[^a-zA-Z0-9_-]/g, "")
      .slice(0, 64) || "anon";
    const referrer = stripUnsafeControlChars(String(body.referrer || "Direct")).trim().slice(0, 100) || "Direct";
    const deviceType = body.deviceType === "MOBILE" ? "MOBILE" : "DESKTOP";
    const user = await getSessionUser();

    await prisma.pageViewEvent.create({
      data: {
        path,
        sessionHash,
        referrer,
        deviceType,
        ipAddress: ip,
        userId: user?.id ?? null,
      },
    });

    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ ok: false }, { status: 200 });
  }
}
