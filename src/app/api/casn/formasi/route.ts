import { NextRequest, NextResponse } from "next/server";
import { queryCasnFormasi } from "@/lib/casn-formasi";
import { checkRateLimit, getRateLimitIp } from "@/lib/rate-limit";

export const dynamic = "force-dynamic";

export async function GET(request: NextRequest) {
  const ip = getRateLimitIp(request);
  const rate = checkRateLimit({
    key: `casn:list:ip:${ip}`,
    limit: 45,
    windowMs: 60 * 1000,
  });
  if (!rate.allowed) {
    return NextResponse.json(
      { error: "Terlalu banyak permintaan pencarian formasi. Coba lagi sebentar lagi." },
      { status: 429, headers: { "Retry-After": String(rate.retryAfterSec) } }
    );
  }

  try {
    const { searchParams } = new URL(request.url);
    const idsRaw = searchParams.get("ids");
    const ids = idsRaw
      ? idsRaw
          .split(",")
          .map((s) => s.trim())
          .filter((s) => s.length > 0 && s.length <= 80)
          .slice(0, 100)
      : null;

    const result = await queryCasnFormasi({
      eventId: searchParams.get("eventId"),
      instansi: searchParams.get("instansi")?.slice(0, 160),
      jabatan: searchParams.get("jabatan")?.slice(0, 160),
      lokasi: searchParams.get("lokasi")?.slice(0, 200),
      jenisFormasi: searchParams.get("jenisFormasi")?.slice(0, 80),
      skbMode: searchParams.get("skbMode")?.slice(0, 32),
      pendidikan: searchParams.get("pendidikan")?.slice(0, 160),
      jenjang: searchParams.get("jenjang")?.slice(0, 80),
      q: searchParams.get("q")?.slice(0, 120),
      sort: searchParams.get("sort")?.slice(0, 32),
      ids,
      page: Number(searchParams.get("page") || "1") || 1,
      limit: Number(searchParams.get("limit") || "20") || 20,
      includeFacets: searchParams.get("includeFacets") === "1",
    });

    return NextResponse.json(result, {
      headers: { "Cache-Control": "public, max-age=60, stale-while-revalidate=300" },
    });
  } catch (err) {
    console.error("[api/casn/formasi] error:", err);
    return NextResponse.json(
      { error: "Gagal mengambil data formasi dari server BKN. Silakan coba beberapa saat lagi." },
      { status: 502 }
    );
  }
}
