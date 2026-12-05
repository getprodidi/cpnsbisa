import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getSessionUser } from "@/lib/auth";
import { checkRateLimit } from "@/lib/rate-limit";
import { stripUnsafeControlChars } from "@/lib/chat-moderation";

export async function POST(req: Request) {
  const user = await getSessionUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const rate = checkRateLimit({
    key: `report:user:${user.id}`,
    limit: 10,
    windowMs: 5 * 60 * 1000,
  });
  if (!rate.allowed) {
    return NextResponse.json(
      { error: "Terlalu banyak laporan dalam waktu singkat. Coba lagi nanti." },
      { status: 429, headers: { "Retry-After": String(rate.retryAfterSec) } }
    );
  }

  try {
    const body = await req.json();
    const questionId = String(body.questionId || "").trim();
    const reason = stripUnsafeControlChars(String(body.reason || "")).trim();

    if (!questionId || reason.length < 5) {
      return NextResponse.json(
        { error: "Tuliskan alasan laporan minimal 5 karakter." },
        { status: 400 }
      );
    }
    if (reason.length > 1000) {
      return NextResponse.json({ error: "Alasan laporan maksimal 1.000 karakter." }, { status: 400 });
    }

    const question = await prisma.question.findUnique({
      where: { id: questionId },
      select: { id: true, package: { select: { isPublished: true } } },
    });
    if (!question || (!question.package.isPublished && user.role !== "ADMIN")) {
      return NextResponse.json({ error: "Soal tidak ditemukan." }, { status: 404 });
    }

    const existingOpen = await prisma.questionReport.findFirst({
      where: { questionId, userId: user.id, status: "OPEN" },
      select: { id: true },
    });
    if (existingOpen) {
      return NextResponse.json(
        { error: "Laporan kamu untuk soal ini sudah masuk antrean dan sedang ditinjau Admin." },
        { status: 409 }
      );
    }

    const report = await prisma.questionReport.create({
      data: { questionId, userId: user.id, reason, status: "OPEN" },
    });

    return NextResponse.json({ report });
  } catch (err) {
    console.error("Report create error:", err);
    return NextResponse.json({ error: "Gagal mengirim laporan soal." }, { status: 400 });
  }
}
