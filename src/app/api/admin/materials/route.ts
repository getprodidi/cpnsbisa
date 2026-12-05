import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getSessionUser } from "@/lib/auth";
import { checkRateLimit } from "@/lib/rate-limit";

export async function POST(req: Request) {
  const user = await getSessionUser();
  if (!user || user.role !== "ADMIN") {
    return NextResponse.json({ error: "Akses admin diperlukan." }, { status: 403 });
  }

  const rl = checkRateLimit({ key: `admin:mat:post:${user.id}`, limit: 30, windowMs: 60 * 1000 });
  if (!rl.allowed) {
    return NextResponse.json({ error: "Terlalu banyak permintaan." }, { status: 429 });
  }

  try {
    const body = await req.json();
    const topicId = String(body.topicId || "").trim();
    const title = String(body.title || "").trim().slice(0, 200);
    const summary = String(body.summary || "").trim().slice(0, 500);
    const contentMarkdown = String(body.contentMarkdown || "").trim().slice(0, 100000);
    const estimatedReadMin = Math.max(1, Math.min(60, Math.round(Number(body.estimatedReadMin) || 5)));

    if (!topicId || title.length < 4 || contentMarkdown.length < 20) {
      return NextResponse.json(
        { error: "Topik, judul (min. 4 karakter), dan isi materi (min. 20 karakter) wajib diisi." },
        { status: 400 }
      );
    }

    const slug =
      title
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-|-$/g, "") +
      "-" +
      Date.now().toString(36).slice(-4);

    const maxOrder = await prisma.studyMaterial.aggregate({ _max: { orderNumber: true } });

    const created = await prisma.studyMaterial.create({
      data: {
        topicId,
        title,
        slug,
        summary: summary || title,
        contentMarkdown,
        estimatedReadMin,
        orderNumber: (maxOrder._max.orderNumber ?? 0) + 1,
        isPublished: true,
      },
    });

    return NextResponse.json({ material: created });
  } catch {
    return NextResponse.json({ error: "Gagal menyimpan materi. Periksa topik tujuan." }, { status: 400 });
  }
}

export async function PATCH(req: Request) {
  const user = await getSessionUser();
  if (!user || user.role !== "ADMIN") {
    return NextResponse.json({ error: "Akses admin diperlukan." }, { status: 403 });
  }

  const rl = checkRateLimit({ key: `admin:mat:patch:${user.id}`, limit: 60, windowMs: 60 * 1000 });
  if (!rl.allowed) {
    return NextResponse.json({ error: "Terlalu banyak permintaan." }, { status: 429 });
  }

  try {
    const body = await req.json();
    const id = String(body.id || "").trim();
    if (!id) return NextResponse.json({ error: "ID materi wajib diisi." }, { status: 400 });

    const updated = await prisma.studyMaterial.update({
      where: { id },
      data: { isPublished: Boolean(body.isPublished) },
    });

    return NextResponse.json({ material: updated });
  } catch {
    return NextResponse.json({ error: "Materi tidak ditemukan." }, { status: 404 });
  }
}
