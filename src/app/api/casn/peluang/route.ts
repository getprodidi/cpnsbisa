import { NextResponse } from "next/server";
import { getCasnMajorOpportunity } from "@/lib/casn-formasi";
import { checkRateLimit, getRateLimitIp } from "@/lib/rate-limit";

export const dynamic = "force-dynamic";

export async function GET(req: Request) {
  try {
    const ip = getRateLimitIp(req);
    const rate = checkRateLimit({
      key: `casn:peluang:${ip}`,
      limit: 40,
      windowMs: 60 * 1000,
    });
    if (!rate.allowed) {
      return NextResponse.json(
        { error: "Terlalu banyak permintaan. Coba lagi sebentar lagi." },
        { status: 429 }
      );
    }

    const { searchParams } = new URL(req.url);
    const jurusan = (searchParams.get("jurusan") || "").trim().slice(0, 120);
    const eventId = searchParams.get("event") || undefined;

    if (jurusan.length < 2) {
      return NextResponse.json(
        { error: "Masukkan minimal 2 huruf nama jurusan." },
        { status: 400 }
      );
    }

    const data = await getCasnMajorOpportunity(jurusan, eventId);
    return NextResponse.json(data);
  } catch (err) {
    console.error("CASN peluang jurusan error:", err);
    return NextResponse.json(
      { error: "Gagal mengambil data peluang jurusan CASN." },
      { status: 502 }
    );
  }
}
