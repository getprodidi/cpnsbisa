import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { checkRateLimit, getRateLimitIp } from "@/lib/rate-limit";
import { stripUnsafeControlChars } from "@/lib/chat-moderation";

const ALLOWED_CATEGORIES = new Set(["SARAN", "BUG", "PERTANYAAN", "LAINNYA"]);

export async function POST(req: Request) {
  try {
    const ip = getRateLimitIp(req);
    const rate = checkRateLimit({
      key: `contact:ip:${ip}`,
      limit: 5,
      windowMs: 10 * 60 * 1000,
    });
    if (!rate.allowed) {
      return NextResponse.json(
        { error: `Terlalu banyak pesan dikirim. Coba lagi dalam ${rate.retryAfterSec} detik.` },
        { status: 429 }
      );
    }

    const body = await req.json();

    // Anti-spam honeypot field (hidden from humans)
    if (String(body.website || "").trim().length > 0) {
      return NextResponse.json({ ok: true });
    }

    const name = stripUnsafeControlChars(String(body.name || "")).trim().slice(0, 80);
    const contact = stripUnsafeControlChars(String(body.contact || "")).trim().slice(0, 120);
    const rawCat = String(body.category || "SARAN").trim().toUpperCase();
    const category = ALLOWED_CATEGORIES.has(rawCat) ? rawCat : "SARAN";
    const message = stripUnsafeControlChars(String(body.message || "")).trim().slice(0, 1500);
    const rawPath = stripUnsafeControlChars(String(body.pagePath || "/")).trim().slice(0, 200);
    const pagePath = rawPath.startsWith("/") && !rawPath.startsWith("//") && !rawPath.includes("\\") ? rawPath : "/";

    if (name.length < 2) {
      return NextResponse.json({ error: "Nama minimal 2 karakter." }, { status: 400 });
    }
    if (message.length < 10) {
      return NextResponse.json(
        { error: "Isi pesan minimal 10 karakter agar kami mudah memahaminya." },
        { status: 400 }
      );
    }

    await prisma.contactMessage.create({
      data: {
        name,
        contact,
        category,
        message,
        pagePath,
        ipAddress: ip,
        status: "NEW",
      },
    });

    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("Contact submit error:", err);
    return NextResponse.json({ error: "Gagal mengirim pesan. Coba lagi." }, { status: 400 });
  }
}
