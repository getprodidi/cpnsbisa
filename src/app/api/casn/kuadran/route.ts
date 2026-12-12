import { NextResponse } from "next/server";
import { getCasnQuadrantData } from "@/lib/casn-formasi";
import { checkRateLimit, getRateLimitIp } from "@/lib/rate-limit";

export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  const ip = getRateLimitIp(request);
  const rl = checkRateLimit({
    key: `casn-kuadran:${ip}`,
    limit: 60,
    windowMs: 60_000,
  });
  if (!rl.allowed) {
    return NextResponse.json(
      { error: "Terlalu banyak permintaan. Coba lagi dalam satu menit." },
      { status: 429 }
    );
  }

  try {
    const { searchParams } = new URL(request.url);
    const jurusan = (searchParams.get("jurusan") || "").trim().slice(0, 100);
    const data = await getCasnQuadrantData({ jurusan });
    return NextResponse.json(data, {
      headers: {
        "Cache-Control": "public, s-maxage=300, stale-while-revalidate=600",
      },
    });
  } catch (err) {
    console.error("[GET /api/casn/kuadran] error:", err);
    return NextResponse.json(
      { error: "Gagal memuat data peta kuadran formasi BKN." },
      { status: 500 }
    );
  }
}
