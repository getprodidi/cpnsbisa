import { NextRequest, NextResponse } from "next/server";
import { getCasnFormasiDetail } from "@/lib/casn-formasi";
import { checkRateLimit, getRateLimitIp } from "@/lib/rate-limit";

export const dynamic = "force-dynamic";

export async function GET(
  request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const ip = getRateLimitIp(request);
  const rate = checkRateLimit({
    key: `casn:detail:ip:${ip}`,
    limit: 60,
    windowMs: 60 * 1000,
  });
  if (!rate.allowed) {
    return NextResponse.json(
      { error: "Terlalu banyak permintaan detail formasi. Coba lagi sebentar lagi." },
      { status: 429, headers: { "Retry-After": String(rate.retryAfterSec) } }
    );
  }

  try {
    const { id } = await context.params;
    const { searchParams } = new URL(request.url);
    const eventId = searchParams.get("eventId");

    if (!id || id.length > 80) {
      return NextResponse.json({ error: "ID formasi tidak valid." }, { status: 400 });
    }

    const detail = await getCasnFormasiDetail(eventId, id);
    if (!detail) {
      return NextResponse.json({ error: "Detail formasi tidak ditemukan." }, { status: 404 });
    }

    return NextResponse.json(
      { detail },
      { headers: { "Cache-Control": "public, max-age=180, stale-while-revalidate=600" } }
    );
  } catch (err) {
    console.error("[api/casn/formasi/[id]] error:", err);
    return NextResponse.json(
      { error: "Gagal memuat detail formasi." },
      { status: 502 }
    );
  }
}
