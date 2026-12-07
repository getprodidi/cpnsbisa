import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getSessionUser } from "@/lib/auth";
import { checkRateLimit } from "@/lib/rate-limit";
import { normalizeVideoStorageValue } from "@/lib/youtube";

const ALLOWED_CATEGORIES = new Set(["PANDUAN", "FORMASI", "TIU", "TWK", "TKP", "SKB"]);

export async function POST(req: Request) {
  const admin = await getSessionUser();
  if (!admin || admin.role !== "ADMIN") {
    return NextResponse.json({ error: "Akses admin diperlukan." }, { status: 403 });
  }

  const rl = checkRateLimit({ key: `admin:videos:post:${admin.id}`, limit: 30, windowMs: 60 * 1000 });
  if (!rl.allowed) {
    return NextResponse.json({ error: "Terlalu banyak permintaan." }, { status: 429 });
  }

  try {
    const body = await req.json();
    const title = String(body.title || "").trim().slice(0, 140);
    const description = String(body.description || "").trim().slice(0, 400);
    const duration = String(body.duration || "1 Menit").trim().slice(0, 24) || "1 Menit";
    const rawCat = String(body.category || "PANDUAN").trim().toUpperCase();
    const category = ALLOWED_CATEGORIES.has(rawCat) ? rawCat : "PANDUAN";
    const parsedSource = normalizeVideoStorageValue(
      String(body.youtubeUrl || body.youtubeId || "")
    );

    if (title.length < 4) {
      return NextResponse.json({ error: "Judul video minimal 4 karakter." }, { status: 400 });
    }
    if (!parsedSource) {
      return NextResponse.json(
        {
          error:
            "Link video tidak valid. Masukkan link YouTube atau link MP4 HTTPS langsung (Cloudflare R2, mis. https://media.cpnsbisa.web.id/bedah-tiu/eps-13.mp4).",
        },
        { status: 400 }
      );
    }

    const count = await prisma.tutorialVideo.count();
    const created = await prisma.tutorialVideo.create({
      data: {
        title,
        description,
        category,
        youtubeId: parsedSource.value,
        duration,
        orderNumber: count + 1,
        isActive: true,
      },
    });

    return NextResponse.json({ video: created });
  } catch (err) {
    console.error("Create tutorial video error:", err);
    return NextResponse.json({ error: "Gagal menyimpan video panduan." }, { status: 400 });
  }
}

export async function PATCH(req: Request) {
  const admin = await getSessionUser();
  if (!admin || admin.role !== "ADMIN") {
    return NextResponse.json({ error: "Akses admin diperlukan." }, { status: 403 });
  }

  const rl = checkRateLimit({ key: `admin:videos:patch:${admin.id}`, limit: 60, windowMs: 60 * 1000 });
  if (!rl.allowed) {
    return NextResponse.json({ error: "Terlalu banyak permintaan." }, { status: 429 });
  }

  try {
    const body = await req.json();
    const id = String(body.id || "").trim();
    if (!id) return NextResponse.json({ error: "ID video wajib diisi." }, { status: 400 });

    const updated = await prisma.tutorialVideo.update({
      where: { id },
      data: { isActive: Boolean(body.isActive) },
    });

    return NextResponse.json({ video: updated });
  } catch {
    return NextResponse.json({ error: "Video tidak ditemukan." }, { status: 404 });
  }
}

export async function DELETE(req: Request) {
  const admin = await getSessionUser();
  if (!admin || admin.role !== "ADMIN") {
    return NextResponse.json({ error: "Akses admin diperlukan." }, { status: 403 });
  }

  const rl = checkRateLimit({ key: `admin:videos:del:${admin.id}`, limit: 40, windowMs: 60 * 1000 });
  if (!rl.allowed) {
    return NextResponse.json({ error: "Terlalu banyak permintaan." }, { status: 429 });
  }

  try {
    const body = await req.json();
    const id = String(body.id || "").trim();
    if (!id) return NextResponse.json({ error: "ID video wajib diisi." }, { status: 400 });

    await prisma.tutorialVideo.delete({ where: { id } });
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: "Video tidak ditemukan." }, { status: 404 });
  }
}
