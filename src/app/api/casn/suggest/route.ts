import { NextRequest, NextResponse } from "next/server";
import { suggestCasnField } from "@/lib/casn-formasi";
import { checkRateLimit, getRateLimitIp } from "@/lib/rate-limit";

export const dynamic = "force-dynamic";

export async function GET(request: NextRequest) {
  const ip = getRateLimitIp(request);
  const rate = checkRateLimit({
    key: `casn:suggest:ip:${ip}`,
    limit: 80,
    windowMs: 60 * 1000,
  });
  if (!rate.allowed) {
    return NextResponse.json(
      { suggestions: [], error: "Terlalu banyak permintaan." },
      { status: 429, headers: { "Retry-After": String(rate.retryAfterSec) } }
    );
  }

  try {
    const { searchParams } = new URL(request.url);
    const eventId = searchParams.get("eventId");
    const fieldRaw = searchParams.get("field") || "jabatan";
    const q = (searchParams.get("q") || "").slice(0, 120);

    if (fieldRaw !== "jabatan" && fieldRaw !== "lokasi" && fieldRaw !== "pendidikan") {
      return NextResponse.json({ error: "Field tidak didukung." }, { status: 400 });
    }

    const suggestions = await suggestCasnField(eventId, fieldRaw, q);
    return NextResponse.json(
      { suggestions },
      { headers: { "Cache-Control": "public, max-age=120" } }
    );
  } catch {
    return NextResponse.json({ suggestions: [] }, { status: 200 });
  }
}
