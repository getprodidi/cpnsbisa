import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getSessionUser } from "@/lib/auth";
import { checkRateLimit } from "@/lib/rate-limit";

export async function PATCH(req: Request) {
  const admin = await getSessionUser();
  if (!admin || admin.role !== "ADMIN") {
    return NextResponse.json({ error: "Akses admin diperlukan." }, { status: 403 });
  }

  const rl = checkRateLimit({ key: `admin:contact:patch:${admin.id}`, limit: 60, windowMs: 60 * 1000 });
  if (!rl.allowed) {
    return NextResponse.json({ error: "Terlalu banyak permintaan." }, { status: 429 });
  }

  try {
    const body = await req.json();
    const id = String(body.id || "").trim();
    const status = body.status === "RESOLVED" ? "RESOLVED" : "NEW";
    if (!id) {
      return NextResponse.json({ error: "ID pesan wajib diisi." }, { status: 400 });
    }

    const updated = await prisma.contactMessage.update({
      where: { id },
      data: { status },
    });

    return NextResponse.json({ item: updated });
  } catch {
    return NextResponse.json({ error: "Pesan tidak ditemukan." }, { status: 404 });
  }
}

export async function DELETE(req: Request) {
  const admin = await getSessionUser();
  if (!admin || admin.role !== "ADMIN") {
    return NextResponse.json({ error: "Akses admin diperlukan." }, { status: 403 });
  }

  const rl = checkRateLimit({ key: `admin:contact:del:${admin.id}`, limit: 60, windowMs: 60 * 1000 });
  if (!rl.allowed) {
    return NextResponse.json({ error: "Terlalu banyak permintaan." }, { status: 429 });
  }

  try {
    const body = await req.json();
    const id = String(body.id || "").trim();
    if (!id) {
      return NextResponse.json({ error: "ID pesan wajib diisi." }, { status: 400 });
    }

    await prisma.contactMessage.delete({ where: { id } });
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: "Pesan tidak ditemukan." }, { status: 404 });
  }
}
