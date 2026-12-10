import { NextResponse } from "next/server";
import { getBknTahapanData } from "@/lib/bkn-tahapan";
import { checkRateLimit, getRateLimitIp } from "@/lib/rate-limit";

export const dynamic = "force-dynamic";

export async function GET(req: Request) {
  const ip = getRateLimitIp(req);
  const rate = checkRateLimit({
    key: `casn:tahapan:${ip}`,
    limit: 40,
    windowMs: 60 * 1000,
  });
  if (!rate.allowed) {
    return NextResponse.json(
      { error: "Terlalu banyak permintaan. Coba lagi sebentar lagi." },
      { status: 429 }
    );
  }

  const data = await getBknTahapanData();
  return NextResponse.json(data);
}
