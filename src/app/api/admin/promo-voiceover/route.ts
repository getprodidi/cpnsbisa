import { NextResponse } from "next/server";
import { getSessionUser } from "@/lib/auth";
import { checkRateLimit } from "@/lib/rate-limit";
import {
  DEFAULT_TTS_MODEL,
  PROMO_VOICES,
  synthesizePromoVoiceoverBuffer,
} from "@/lib/elevenlabs";

export async function POST(req: Request) {
  const user = await getSessionUser();
  if (!user || user.role !== "ADMIN") {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  const rl = checkRateLimit({
    key: `admin-promo-vo:${user.id}`,
    limit: 10,
    windowMs: 10 * 60 * 1000,
  });
  if (!rl.allowed) {
    return NextResponse.json(
      { error: "Terlalu banyak permintaan voiceover. Coba lagi beberapa menit lagi." },
      { status: 429 }
    );
  }

  try {
    const body = await req.json();
    const text = String(body.text || "").trim();
    if (!text) {
      return NextResponse.json({ error: "Teks narasi wajib diisi." }, { status: 400 });
    }
    if (text.length > 2000) {
      return NextResponse.json(
        { error: "Teks maksimal 2.000 karakter per request." },
        { status: 400 }
      );
    }

    const voice =
      typeof body.voice === "string" && body.voice.trim()
        ? body.voice.trim()
        : "george";
    const stability =
      typeof body.stability === "number" && Number.isFinite(body.stability)
        ? body.stability
        : 0.55;
    const similarityBoost =
      typeof body.similarityBoost === "number" && Number.isFinite(body.similarityBoost)
        ? body.similarityBoost
        : 0.75;

    const buffer = await synthesizePromoVoiceoverBuffer({
      text,
      voice,
      modelId: DEFAULT_TTS_MODEL,
      stability,
      similarityBoost,
    });

    return new NextResponse(new Uint8Array(buffer), {
      status: 200,
      headers: {
        "Content-Type": "audio/mpeg",
        "Content-Disposition": 'attachment; filename="cpnsbisa-promo-vo.mp3"',
        "Cache-Control": "no-store",
      },
    });
  } catch (err) {
    console.error("Promo voiceover error:", err);
    return NextResponse.json(
      { error: "Gagal menghasilkan audio voiceover ElevenLabs." },
      { status: 500 }
    );
  }
}

export async function GET() {
  const user = await getSessionUser();
  if (!user || user.role !== "ADMIN") {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  return NextResponse.json({
    configured: Boolean(process.env.ELEVENLABS_API_KEY),
    model: DEFAULT_TTS_MODEL,
    voices: PROMO_VOICES,
  });
}
