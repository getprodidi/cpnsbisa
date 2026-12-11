import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getSessionUser } from "@/lib/auth";
import { checkRateLimit } from "@/lib/rate-limit";
import { isReservedDisplayName, stripUnsafeControlChars } from "@/lib/chat-moderation";
import { normalizeTargetInstansi } from "@/lib/normalize-instansi";

export async function PATCH(req: Request) {
  const user = await getSessionUser();
  if (!user) {
    return NextResponse.json({ error: "Silakan login terlebih dahulu." }, { status: 401 });
  }

  const rate = checkRateLimit({
    key: `profile:patch:user:${user.id}`,
    limit: 20,
    windowMs: 10 * 60 * 1000,
  });
  if (!rate.allowed) {
    return NextResponse.json(
      { error: "Terlalu sering mengubah profil. Coba lagi sebentar lagi." },
      { status: 429, headers: { "Retry-After": String(rate.retryAfterSec) } }
    );
  }

  try {
    const body = await req.json();
    const hasInstansi = Object.prototype.hasOwnProperty.call(body, "targetInstansi");
    const hasFormasi = Object.prototype.hasOwnProperty.call(body, "targetFormasiId");
    const hasDaily = Object.prototype.hasOwnProperty.call(body, "dailyTargetQuestions");
    const hasDigest = Object.prototype.hasOwnProperty.call(body, "emailDigestEnabled");
    const emailDigestEnabled = hasDigest
      ? Boolean(body.emailDigestEnabled)
      : user.emailDigestEnabled;

    const name = stripUnsafeControlChars(String(body.name || user.name)).trim().slice(0, 80);
    const rawInstansi = hasInstansi
      ? body.targetInstansi
        ? stripUnsafeControlChars(String(body.targetInstansi)).trim().slice(0, 120)
        : null
      : user.targetInstansi;
    const targetInstansi = hasInstansi ? normalizeTargetInstansi(rawInstansi) : user.targetInstansi;
    const rawFormasiId = hasFormasi
      ? body.targetFormasiId
        ? String(body.targetFormasiId).trim()
        : null
      : user.targetFormasiId;
    const dailyTargetQuestions = Math.min(
      110,
      Math.max(
        5,
        Math.round(
          Number(hasDaily ? body.dailyTargetQuestions : user.dailyTargetQuestions) || 20
        )
      )
    );

    if (name.length < 2) {
      return NextResponse.json({ error: "Nama minimal 2 karakter." }, { status: 400 });
    }
    if (user.role !== "ADMIN" && isReservedDisplayName(name)) {
      return NextResponse.json(
        { error: "Nama tersebut dicadangkan untuk tim pengelola CPNSbisa." },
        { status: 400 }
      );
    }

    let validFormasiId: string | null = hasFormasi ? null : user.targetFormasiId ?? null;
    if (hasFormasi && rawFormasiId) {
      const f = await prisma.formasi.findUnique({
        where: { id: rawFormasiId },
        select: { id: true },
      });
      validFormasiId = f?.id ?? null;
    }

    const updated = await prisma.user.update({
      where: { id: user.id },
      data: {
        name,
        targetInstansi,
        targetFormasiId: validFormasiId,
        dailyTargetQuestions,
        emailDigestEnabled,
      },
      select: {
        id: true,
        name: true,
        email: true,
        targetInstansi: true,
        targetFormasiId: true,
        dailyTargetQuestions: true,
        emailDigestEnabled: true,
      },
    });

    return NextResponse.json({ user: updated }, { headers: { "Cache-Control": "no-store" } });
  } catch (err) {
    console.error("Profile update error:", err);
    return NextResponse.json({ error: "Gagal menyimpan profil." }, { status: 500 });
  }
}
