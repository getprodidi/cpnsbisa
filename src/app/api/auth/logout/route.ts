import { NextResponse } from "next/server";
import { clearSessionCookie, getSessionUser, revokeUserSessions } from "@/lib/auth";
import { checkRateLimit, getRateLimitIp } from "@/lib/rate-limit";

export async function POST(req: Request) {
  const rl = checkRateLimit({
    key: `logout:ip:${getRateLimitIp(req)}`,
    limit: 30,
    windowMs: 60 * 1000,
  });
  if (!rl.allowed) {
    return NextResponse.json(
      { error: "Terlalu banyak permintaan keluar." },
      { status: 429, headers: { "Retry-After": String(rl.retryAfterSec) } }
    );
  }

  const user = await getSessionUser();
  if (user) {
    await revokeUserSessions(user.id).catch(() => {});
  }
  await clearSessionCookie();
  return NextResponse.json({ ok: true });
}
