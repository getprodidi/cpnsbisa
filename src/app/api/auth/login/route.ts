import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { prisma } from "@/lib/prisma";
import { setSessionCookie } from "@/lib/auth";
import {
  checkRateLimit,
  getClientIp,
  normalizeIpForRateLimit,
  peekRateLimit,
  resetRateLimit,
} from "@/lib/rate-limit";

// Constant-time dummy bcrypt hash so invalid-email logins match valid-email timing
const DUMMY_PASSWORD_HASH =
  "$2b$10$C6UzMDM.H6dfI/f/IKcEeO6W4lE7Z1K8iV8vJ9B6r4p0oR9V5j7yS";

const LOGIN_WINDOW_MS = 15 * 60 * 1000;
// Failed passwords are counted per account *per IP/prefix* (5 attempts) and capped globally
// per account (50 attempts / 15m) so rotating proxies cannot brute-force an account indefinitely.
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
    const rlIp = normalizeIpForRateLimit(ip);
    const ipLimit = checkRateLimit({
      key: `login:ip:${rlIp}`,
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

    if (!email || !password || Buffer.byteLength(password, "utf8") > 72) {
      return NextResponse.json(
        { error: "Email dan kata sandi wajib diisi (maksimal 72 karakter)." },
        { status: 400 }
      );
    }

    const ipFailKey = `login:fail-ip:${email}:${rlIp}`;
    const accountFailKey = `login:fail-account:${email}`;

    const ipFails = peekRateLimit(ipFailKey);
    if (ipFails.count >= FAIL_LIMIT_PER_IP) {
      return tooManyAccountAttempts(ipFails.retryAfterSec);
    }
    const accountFails = peekRateLimit(accountFailKey);
    if (accountFails.count >= FAIL_LIMIT_PER_ACCOUNT) {
      return tooManyAccountAttempts(accountFails.retryAfterSec);
    }

    const user = await prisma.user.findUnique({ where: { email } });

    let ok = false;
    if (user && user.passwordHash.startsWith("$2")) {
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
    resetRateLimit(accountFailKey);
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
