import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { prisma } from "@/lib/prisma";
import { setSessionCookie } from "@/lib/auth";
import { checkRateLimit, getClientIp, peekRateLimit, resetRateLimit } from "@/lib/rate-limit";

// Constant-time dummy bcrypt hash so invalid-email logins match valid-email timing
const DUMMY_PASSWORD_HASH =
  "$2b$10$C6UzMDM.H6dfI/f/IKcEeO6W4lE7Z1K8iV8vJ9B6r4p0oR9V5j7yS";

const LOGIN_WINDOW_MS = 15 * 60 * 1000;
// Failed passwords are counted per account *per IP*, so a stranger can never lock an
// account out. The wider per-account bucket is only a circuit breaker against
// distributed guessing, and even then it spares IPs with no failed attempt of their own.
const FAIL_LIMIT_PER_IP = 5;
const FAIL_LIMIT_PER_ACCOUNT = 50;

function tooManyAccountAttempts(retryAfterSec: number) {
  return NextResponse.json(
    { error: "Terlalu banyak percobaan pada akun ini. Tunggu beberapa menit sebelum mencoba lagi." },
    { status: 429, headers: { "Retry-After": String(retryAfterSec) } }
  );
}

export async function POST(req: Request) {
  try {
    const ip = getClientIp(req);
    const ipLimit = checkRateLimit({
      key: `login:ip:${ip}`,
      limit: 15,
      windowMs: LOGIN_WINDOW_MS,
    });
    if (!ipLimit.allowed) {
      return NextResponse.json(
        { error: "Terlalu banyak percobaan masuk. Coba lagi beberapa menit lagi." },
        { status: 429, headers: { "Retry-After": String(ipLimit.retryAfterSec) } }
      );
    }

    const body = await req.json().catch(() => null);
    if (!body || typeof body !== "object") {
      return NextResponse.json({ error: "Format permintaan tidak valid." }, { status: 400 });
    }
    const email = String(body.email || "").trim().toLowerCase().slice(0, 120);
    const password = String(body.password || "");

    if (!email || !password || password.length > 128) {
      return NextResponse.json({ error: "Email dan kata sandi wajib diisi." }, { status: 400 });
    }

    const ipFailKey = `login:fail-ip:${email}:${ip}`;
    const accountFailKey = `login:fail-account:${email}`;

    // Only clients that already failed on this account are held back; the correct
    // password from an IP with a clean record is always verified.
    const ipFails = peekRateLimit(ipFailKey);
    if (ipFails.count >= FAIL_LIMIT_PER_IP) {
      return tooManyAccountAttempts(ipFails.retryAfterSec);
    }
    const accountFails = peekRateLimit(accountFailKey);
    if (accountFails.count >= FAIL_LIMIT_PER_ACCOUNT && ipFails.count > 0) {
      return tooManyAccountAttempts(accountFails.retryAfterSec);
    }

    const user = await prisma.user.findUnique({ where: { email } });

    let ok = false;
    if (user) {
      ok = await bcrypt.compare(password, user.passwordHash);
    } else {
      await bcrypt.compare(password, DUMMY_PASSWORD_HASH);
    }

    if (!ok) {
      checkRateLimit({ key: ipFailKey, limit: FAIL_LIMIT_PER_IP, windowMs: LOGIN_WINDOW_MS });
      checkRateLimit({ key: accountFailKey, limit: FAIL_LIMIT_PER_ACCOUNT, windowMs: LOGIN_WINDOW_MS });
      return NextResponse.json({ error: "Email atau kata sandi tidak sesuai." }, { status: 401 });
    }

    resetRateLimit(ipFailKey);
    if (!user) {
      return NextResponse.json({ error: "Email atau kata sandi tidak sesuai." }, { status: 401 });
    }

    await prisma.user.update({
      where: { id: user.id },
      data: { lastLoginIp: ip },
    }).catch(() => {});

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
    console.error("Login error:", err);
    return NextResponse.json({ error: "Gagal memproses login." }, { status: 500 });
  }
}
