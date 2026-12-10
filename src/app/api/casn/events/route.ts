import { NextResponse } from "next/server";
import { getCasnEvents } from "@/lib/casn-formasi";
import { checkRateLimit, getRateLimitIp } from "@/lib/rate-limit";

export const dynamic = "force-dynamic";

export async function GET(req: Request) {
  const rate = checkRateLimit({
    key: `casn-events:ip:${getRateLimitIp(req)}`,
    limit: 60,
    windowMs: 60 * 1000,
  });
  if (!rate.allowed) {
    return NextResponse.json(
      { error: "Terlalu banyak permintaan. Coba lagi sebentar lagi." },
      { status: 429, headers: { "Retry-After": String(rate.retryAfterSec) } }
    );
  }

  try {
    const events = await getCasnEvents();
    return NextResponse.json(
      { events },
      { headers: { "Cache-Control": "public, max-age=300, stale-while-revalidate=600" } }
    );
  } catch {
    return NextResponse.json(
      { error: "Gagal memuat daftar event seleksi CASN." },
      { status: 502 }
    );
  }
}
