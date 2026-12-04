import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getSessionUser } from "@/lib/auth";

export async function PATCH(req: Request) {
  const user = await getSessionUser();
  if (!user || user.role !== "ADMIN") {
    return NextResponse.json({ error: "Akses admin diperlukan." }, { status: 403 });
  }

  try {
    const body = await req.json();
    const id = String(body.id || "").trim();
    if (!id) return NextResponse.json({ error: "ID komentar wajib diisi." }, { status: 400 });

    const updated = await prisma.questionComment.update({
      where: { id },
      data: { isPinned: Boolean(body.isPinned) },
    });

    return NextResponse.json({ comment: updated });
  } catch {
    return NextResponse.json({ error: "Komentar tidak ditemukan atau data tidak valid." }, { status: 404 });
  }
}

export async function DELETE(req: Request) {
  const user = await getSessionUser();
  if (!user || user.role !== "ADMIN") {
    return NextResponse.json({ error: "Akses admin diperlukan." }, { status: 403 });
  }

  try {
    const body = await req.json();
    const id = String(body.id || "").trim();
    if (!id) return NextResponse.json({ error: "ID komentar wajib diisi." }, { status: 400 });

    await prisma.questionComment.delete({ where: { id } });
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: "Komentar tidak ditemukan." }, { status: 404 });
  }
}
