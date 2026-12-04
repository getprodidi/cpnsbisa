import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getSessionUser } from "@/lib/auth";
import { ImportedQuestionRow } from "@/lib/csv";

export async function POST(req: Request) {
  const user = await getSessionUser();
  if (!user || user.role !== "ADMIN") {
    return NextResponse.json({ error: "Akses admin diperlukan." }, { status: 403 });
  }

  try {
    const body = await req.json();
    const packageId = String(body.packageId || "");
    const rows = (body.questions || []) as ImportedQuestionRow[];

    if (!packageId || !Array.isArray(rows) || rows.length === 0) {
      return NextResponse.json({ error: "Paket tujuan dan daftar soal wajib diisi." }, { status: 400 });
    }
    if (rows.length > 500) {
      return NextResponse.json(
        { error: "Maksimal 500 soal per batch import untuk menjaga stabilitas database." },
        { status: 400 }
      );
    }

    for (let i = 0; i < rows.length; i++) {
      const r = rows[i];
      if (!r?.content || !r?.explanation || !Array.isArray(r.options) || r.options.length < 2) {
        return NextResponse.json(
          { error: `Baris soal #${i + 1} tidak lengkap (konten, pembahasan, dan opsi wajib diisi).` },
          { status: 400 }
        );
      }
      for (const o of r.options) {
        const w = Number(o.scoreWeight);
        if (!Number.isFinite(w) || w < 0 || w > 5) {
          return NextResponse.json(
            { error: `Bobot nilai tidak valid pada baris #${i + 1} (harus 0 sampai 5).` },
            { status: 400 }
          );
        }
      }
    }

    const pkg = await prisma.examPackage.findUnique({ where: { id: packageId } });
    if (!pkg) return NextResponse.json({ error: "Paket tryout tidak ditemukan." }, { status: 404 });

    const topics = await prisma.topic.findMany();
    const topicMap = new Map(topics.map((t) => [t.slug, t.id]));

    const missingTopics = rows
      .map((r) => r.topicSlug)
      .filter((slug) => !topicMap.has(slug));
    if (missingTopics.length > 0) {
      return NextResponse.json(
        { error: `Topik slug tidak dikenal: ${Array.from(new Set(missingTopics)).join(", ")}` },
        { status: 400 }
      );
    }

    const currentMax = await prisma.question.aggregate({
      where: { packageId },
      _max: { orderNumber: true },
    });
    let nextOrder = (currentMax._max.orderNumber ?? 0) + 1;

    await prisma.$transaction(
      rows.map((q) =>
        prisma.question.create({
          data: {
            packageId,
            topicId: topicMap.get(q.topicSlug)!,
            orderNumber: nextOrder++,
            content: q.content,
            explanation: q.explanation,
            sourceNote: q.sourceNote || "Import Bank Soal Admin",
            options: {
              create: q.options.map((o) => ({
                label: o.label,
                content: o.content,
                scoreWeight: Number(o.scoreWeight),
              })),
            },
          },
        })
      )
    );

    return NextResponse.json({ importedCount: rows.length });
  } catch (err) {
    console.error("Bulk import error:", err);
    return NextResponse.json({ error: "Gagal mengimpor soal ke database." }, { status: 500 });
  }
}
