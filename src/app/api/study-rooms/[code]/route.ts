import { NextRequest, NextResponse } from "next/server";
import { getSessionUser } from "@/lib/auth";
import { checkRateLimit, getRateLimitIp } from "@/lib/rate-limit";
import { getStudyRoomStateForUser } from "@/lib/study-room";

export const dynamic = "force-dynamic";

export async function GET(
  request: NextRequest,
  context: { params: Promise<{ code: string }> }
) {
  const user = await getSessionUser();
  if (!user) {
    return NextResponse.json({ error: "Silakan masuk untuk mengakses ruang mabar." }, { status: 401 });
  }

  const ip = getRateLimitIp(request);
  const rate = checkRateLimit({
    key: `studyroom:get:${user.id}:${ip}`,
    limit: 90,
    windowMs: 60 * 1000,
  });
  if (!rate.allowed) {
    return NextResponse.json(
      { error: "Terlalu banyak permintaan ke ruang mabar. Coba sebentar lagi." },
      { status: 429, headers: { "Retry-After": String(rate.retryAfterSec) } }
    );
  }

  const { code } = await context.params;
  const state = await getStudyRoomStateForUser(code, user.id, user.role === "ADMIN");
  if (!state) {
    return NextResponse.json({ error: "Kode ruang mabar tidak ditemukan." }, { status: 404 });
  }

  return NextResponse.json(state);
}
