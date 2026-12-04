import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getSessionUser } from "@/lib/auth";
import { checkRateLimit } from "@/lib/rate-limit";

const SAFE_ID_RE = /^[a-zA-Z0-9_-]{8,64}$/;

export async function PATCH(req: Request) {
  const admin = await getSessionUser();
  if (!admin || admin.role !== "ADMIN") {
    return NextResponse.json({ error: "Akses admin diperlukan." }, { status: 403 });
  }

  const rl = checkRateLimit({
    key: `admin:reviews:patch:${admin.id}`,
    limit: 60,
    windowMs: 60 * 1000,
  });
  if (!rl.allowed) {
    return NextResponse.json(
      { error: "Terlalu banyak permintaan moderasi." },
      { status: 429, headers: { "Retry-After": String(rl.retryAfterSec) } }
    );
  }

  try {
    const body = await req.json();
    const id = String(body.id || "").trim();
    if (!SAFE_ID_RE.test(id)) {
      return NextResponse.json({ error: "ID ulasan tidak valid." }, { status: 400 });
    }

    const wantApproved = Boolean(body.isApproved);
    const existing = await prisma.tryoutReview.findUnique({
      where: { id },
      select: { id: true, allowPublic: true },
    });
    if (!existing) {
      return NextResponse.json({ error: "Ulasan tidak ditemukan." }, { status: 404 });
    }

    if (wantApproved && !existing.allowPublic) {
      return NextResponse.json(
        { error: "Peserta memilih ulasan ini tetap privat (tidak ditampilkan di beranda)." },
        { status: 400 }
      );
    }

    const updated = await prisma.tryoutReview.update({
      where: { id },
      data: { isApproved: wantApproved },
      select: { id: true, isApproved: true },
    });

    return NextResponse.json({ review: updated });
  } catch (err) {
    console.error("Admin update review error:", err);
    return NextResponse.json({ error: "Gagal memperbarui status ulasan." }, { status: 400 });
  }
}

export async function DELETE(req: Request) {
  const admin = await getSessionUser();
  if (!admin || admin.role !== "ADMIN") {
    return NextResponse.json({ error: "Akses admin diperlukan." }, { status: 403 });
  }

  const rl = checkRateLimit({
    key: `admin:reviews:delete:${admin.id}`,
    limit: 40,
    windowMs: 60 * 1000,
  });
  if (!rl.allowed) {
    return NextResponse.json(
      { error: "Terlalu banyak permintaan hapus." },
      { status: 429, headers: { "Retry-After": String(rl.retryAfterSec) } }
    );
  }

  try {
    const body = await req.json();
    const id = String(body.id || "").trim();
    if (!SAFE_ID_RE.test(id)) {
      return NextResponse.json({ error: "ID ulasan tidak valid." }, { status: 400 });
    }

    await prisma.tryoutReview.delete({ where: { id } });
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: "Ulasan tidak ditemukan." }, { status: 404 });
  }
}
