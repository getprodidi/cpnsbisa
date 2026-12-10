import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { Prisma } from "@prisma/client";
import { prisma } from "@/lib/prisma";
import { setSessionCookie } from "@/lib/auth";
import { checkRateLimit, getClientIp, normalizeIpForRateLimit } from "@/lib/rate-limit";
import { isReservedDisplayName, stripUnsafeControlChars } from "@/lib/chat-moderation";
import { normalizeTargetInstansi } from "@/lib/normalize-instansi";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export async function POST(req: Request) {
  try {
    const ip = getClientIp(req);
    const rlIp = normalizeIpForRateLimit(ip);
    const ipLimit = checkRateLimit({
      key: `register:ip:${rlIp}`,
      limit: 5,
      windowMs: 15 * 60 * 1000,
    });
    if (!ipLimit.allowed) {
      return NextResponse.json(
        { error: "Terlalu banyak percobaan pendaftaran dari jaringan ini. Coba lagi nanti." },
        { status: 429, headers: { "Retry-After": String(ipLimit.retryAfterSec) } }
      );
    }

    const body = await req.json().catch(() => null);
    if (!body || typeof body !== "object") {
      return NextResponse.json({ error: "Format permintaan tidak valid." }, { status: 400 });
    }
    const name = stripUnsafeControlChars(String(body.name || "")).trim().slice(0, 80);
    const email = String(body.email || "").trim().toLowerCase().slice(0, 120);
    const password = String(body.password || "");
    const rawInstansi = body.targetInstansi
      ? stripUnsafeControlChars(String(body.targetInstansi)).trim().slice(0, 120)
      : null;
    const targetInstansi = normalizeTargetInstansi(rawInstansi);
    const rawFormasiId = body.targetFormasiId ? String(body.targetFormasiId).trim() : null;
    const dailyTargetQuestions = Math.min(
      110,
      Math.max(5, Math.round(Number(body.dailyTargetQuestions) || 20))
    );

    if (name.length < 2) {
      return NextResponse.json({ error: "Nama lengkap minimal 2 karakter." }, { status: 400 });
    }
    if (isReservedDisplayName(name)) {
      return NextResponse.json(
        { error: "Nama tersebut dicadangkan untuk tim pengelola CPNSbisa. Gunakan nama asli atau panggilan lain." },
        { status: 400 }
      );
    }
    if (!EMAIL_REGEX.test(email)) {
      return NextResponse.json({ error: "Format email tidak valid." }, { status: 400 });
    }
    if (password.length < 8 || Buffer.byteLength(password, "utf8") > 72) {
      return NextResponse.json(
        { error: "Kata sandi harus antara 8 hingga 72 karakter." },
        { status: 400 }
      );
    }

    let validFormasiId: string | null = null;
    if (rawFormasiId) {
      const f = await prisma.formasi.findUnique({
        where: { id: rawFormasiId },
        select: { id: true },
      });
      validFormasiId = f?.id ?? null;
    }

    const existing = await prisma.user.findUnique({ where: { email } });
    if (existing) {
      return NextResponse.json(
        { error: "Email sudah terdaftar. Silakan masuk dengan akun tersebut." },
        { status: 409 }
      );
    }

    const passwordHash = await bcrypt.hash(password, 10);
    const user = await prisma.user.create({
      data: {
        name,
        email,
        passwordHash,
        role: "USER",
        targetInstansi,
        targetFormasiId: validFormasiId,
        dailyTargetQuestions,
        registeredIp: ip,
        lastLoginIp: ip,
      },
    });

    await setSessionCookie({
      userId: user.id,
      email: user.email,
      role: user.role,
      name: user.name,
    });

    return NextResponse.json({
      user: { id: user.id, name: user.name, email: user.email, role: user.role },
    });
  } catch (err) {
    if (err instanceof Prisma.PrismaClientKnownRequestError && err.code === "P2002") {
      return NextResponse.json(
        { error: "Email sudah terdaftar. Silakan masuk dengan akun tersebut." },
        { status: 409 }
      );
    }
    console.error("Register error:", err);
    return NextResponse.json({ error: "Gagal mendaftarkan akun. Coba lagi." }, { status: 500 });
  }
}
