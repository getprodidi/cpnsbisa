import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getSessionUser } from "@/lib/auth";
import { checkRateLimit } from "@/lib/rate-limit";

export async function PATCH(
  req: Request,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const user = await getSessionUser();
    if (!user || user.role !== "ADMIN") {
      return NextResponse.json({ error: "Khusus Admin." }, { status: 403 });
    }

    const rate = checkRateLimit({
      key: `chat-mod:admin:${user.id}`,
      limit: 60,
      windowMs: 60 * 1000,
    });
    if (!rate.allowed) {
      return NextResponse.json(
        { error: "Terlalu banyak aksi moderasi. Coba lagi sebentar lagi." },
        { status: 429, headers: { "Retry-After": String(rate.retryAfterSec) } }
      );
    }

    const { id } = await context.params;
    const payload = await req.json().catch(() => null);
    const action = typeof payload?.action === "string" ? payload.action : "";

    const msg = await prisma.communityChatMessage.findUnique({
      where: { id },
      include: { user: { select: { id: true, role: true } } },
    });
    if (!msg || msg.isDeleted) {
      return NextResponse.json({ error: "Pesan tidak ditemukan." }, { status: 404 });
    }

    if (action === "pin" || action === "unpin") {
      const nextPinned = action === "pin";
      await prisma.communityChatMessage.update({
        where: { id },
        data: { isPinned: nextPinned },
      });
      return NextResponse.json({ ok: true, isPinned: nextPinned });
    }

    if (action === "mute") {
      if (msg.user.role === "ADMIN") {
        return NextResponse.json({ error: "Tidak dapat membisukan akun Admin." }, { status: 400 });
      }
      const mutedUntil = new Date(Date.now() + 24 * 60 * 60 * 1000);
      await prisma.$transaction([
        prisma.user.update({
          where: { id: msg.user.id },
          data: { chatMutedUntil: mutedUntil },
        }),
        prisma.communityChatMessage.update({
          where: { id },
          data: { isDeleted: true, isPinned: false },
        }),
      ]);
      return NextResponse.json({ ok: true, mutedUntil: mutedUntil.toISOString() });
    }

    return NextResponse.json({ error: "Aksi tidak valid." }, { status: 400 });
  } catch (err) {
    console.error("PATCH /api/chat/[id] error:", err);
    return NextResponse.json({ error: "Gagal memproses aksi moderasi." }, { status: 500 });
  }
}

export async function DELETE(
  _req: Request,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const user = await getSessionUser();
    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const rate = checkRateLimit({
      key: `chat-del:user:${user.id}`,
      limit: 30,
      windowMs: 60 * 1000,
    });
    if (!rate.allowed) {
      return NextResponse.json(
        { error: "Terlalu banyak permintaan hapus pesan. Coba lagi sebentar lagi." },
        { status: 429, headers: { "Retry-After": String(rate.retryAfterSec) } }
      );
    }

    const { id } = await context.params;
    const msg = await prisma.communityChatMessage.findUnique({
      where: { id },
      select: { id: true, userId: true, isDeleted: true },
    });
    if (!msg || msg.isDeleted) {
      return NextResponse.json({ error: "Pesan tidak ditemukan." }, { status: 404 });
    }

    if (user.role !== "ADMIN" && msg.userId !== user.id) {
      return NextResponse.json({ error: "Kamu hanya bisa menghapus pesanmu sendiri." }, { status: 403 });
    }

    await prisma.communityChatMessage.update({
      where: { id },
      data: { isDeleted: true, isPinned: false },
    });

    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("DELETE /api/chat/[id] error:", err);
    return NextResponse.json({ error: "Gagal menghapus pesan." }, { status: 500 });
  }
}
