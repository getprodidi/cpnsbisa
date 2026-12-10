import { NextResponse } from "next/server";
import { getCasnLowCompetitionOpportunities } from "@/lib/casn-formasi";
import { checkRateLimit, getRateLimitIp } from "@/lib/rate-limit";

export const dynamic = "force-dynamic";

export async function GET(req: Request) {
  const ip = getRateLimitIp(req);
  const rate = checkRateLimit({
    key: `casn:formasi-sepi:${ip}`,
    limit: 60,
    windowMs: 60 * 1000,
  });
  if (!rate.allowed) {
    return NextResponse.json(
      { error: "Terlalu banyak permintaan. Coba lagi dalam beberapa detik." },
      { status: 429, headers: { "Retry-After": String(rate.retryAfterSec) } }
    );
  }

  try {
    const url = new URL(req.url);
    const jurusan = (url.searchParams.get("jurusan") || "").slice(0, 120);
    const jenis = (url.searchParams.get("jenis") || "semua").slice(0, 40);
    const skbMode = (url.searchParams.get("skbMode") || "").slice(0, 32);
    const sort = (url.searchParams.get("sort") || "peluang").slice(0, 30);
    const limitRaw = Number(url.searchParams.get("limit") || 20);
    const limit = Number.isFinite(limitRaw) ? Math.min(30, Math.max(5, Math.round(limitRaw))) : 20;

    const data = await getCasnLowCompetitionOpportunities({
      jurusan,
      jenis,
      skbMode,
      sort,
      limit,
    });

    return NextResponse.json(data);
  } catch (err) {
    console.error("formasi-sepi api error:", err);
    return NextResponse.json(
      { error: "Gagal memuat rekomendasi formasi paling longgar. Silakan coba lagi." },
      { status: 500 }
    );
  }
}
