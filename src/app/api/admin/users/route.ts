import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { prisma } from "@/lib/prisma";
import { getSessionUser } from "@/lib/auth";
import { checkRateLimit } from "@/lib/rate-limit";

export async function PATCH(req: Request) {
  const admin = await getSessionUser();
  if (!admin || admin.role !== "ADMIN") {
    return NextResponse.json({ error: "Akses admin diperlukan." }, { status: 403 });
  }

  const rl = checkRateLimit({
    key: `admin:users:patch:${admin.id}`,
    limit: 30,
    windowMs: 60 * 1000,
  });
  if (!rl.allowed) {
    return NextResponse.json(
      { error: "Terlalu banyak aksi pengelolaan akun. Coba sebentar lagi." },
      { status: 429, headers: { "Retry-After": String(rl.retryAfterSec) } }
    );
  }

  try {
    const body = await req.json();
    const userId = String(body.userId || "").trim();
    const action = String(body.action || "").trim();

    if (!userId) {
      return NextResponse.json({ error: "userId wajib diisi." }, { status: 400 });
    }

    const target = await prisma.user.findUnique({ where: { id: userId } });
    if (!target) {
      return NextResponse.json({ error: "Akun tidak ditemukan." }, { status: 404 });
    }

    if (action === "resetPassword") {
      const newPassword = String(body.newPassword || "");
      if (newPassword.length < 8 || Buffer.byteLength(newPassword, "utf8") > 72) {
        return NextResponse.json(
          { error: "Kata sandi baru minimal 8 karakter (maks 72 byte)." },
          { status: 400 }
        );
      }
      const passwordHash = await bcrypt.hash(newPassword, 10);
      const now = new Date();
      await prisma.$transaction([
        prisma.user.update({
          where: { id: userId },
          data: { passwordHash },
        }),
        prisma.authEmailToken.updateMany({
          where: { userId, purpose: "RESET_PASSWORD", consumedAt: null },
          data: { consumedAt: now },
        }),
      ]);
      return NextResponse.json({ ok: true, message: "Kata sandi berhasil direset." });
    }

    if (action === "toggleRole") {
      if (userId === admin.id) {
        return NextResponse.json(
          { error: "Tidak dapat mengubah role akun admin yang sedang dipakai." },
          { status: 400 }
        );
      }
      const nextRole = target.role === "ADMIN" ? "USER" : "ADMIN";
      const updated = await prisma.user.update({
        where: { id: userId },
        data: { role: nextRole },
        select: { id: true, role: true },
      });
      return NextResponse.json({ ok: true, user: updated });
    }

    return NextResponse.json({ error: "Aksi tidak dikenali." }, { status: 400 });
  } catch (err) {
    console.error("Admin user PATCH error:", err);
    return NextResponse.json({ error: "Gagal memperbarui akun." }, { status: 500 });
  }
}

export async function DELETE(req: Request) {
  const admin = await getSessionUser();
  if (!admin || admin.role !== "ADMIN") {
    return NextResponse.json({ error: "Akses admin diperlukan." }, { status: 403 });
  }

  const rl = checkRateLimit({
    key: `admin:users:del:${admin.id}`,
    limit: 20,
    windowMs: 60 * 1000,
  });
  if (!rl.allowed) {
    return NextResponse.json(
      { error: "Terlalu banyak aksi penghapusan akun. Coba sebentar lagi." },
      { status: 429, headers: { "Retry-After": String(rl.retryAfterSec) } }
    );
  }

  try {
    const body = await req.json();
    const userId = String(body.userId || "").trim();
    if (!userId) {
      return NextResponse.json({ error: "userId wajib diisi." }, { status: 400 });
    }
    if (userId === admin.id) {
      return NextResponse.json(
        { error: "Tidak dapat menghapus akun admin yang sedang login." },
        { status: 400 }
      );
    }

    await prisma.user.delete({ where: { id: userId } });
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: "Akun tidak ditemukan atau gagal dihapus." }, { status: 404 });
  }
}
