import crypto from "crypto";
import { SignJWT, jwtVerify } from "jose";
import { cookies, headers } from "next/headers";
import { redirect } from "next/navigation";
import { prisma } from "./prisma";

const COOKIE_NAME = "cpnsbisa_session";

function derivePwdVersion(passwordHash: string): string {
  return crypto.createHash("sha256").update(passwordHash).digest("hex").slice(0, 16);
}

function getSecretKey() {
  const envSecret = process.env.JWT_SECRET?.trim();
  if (process.env.NODE_ENV === "production") {
    if (!envSecret || envSecret.length < 32) {
      throw new Error("JWT_SECRET environment variable must be at least 32 characters in production.");
    }
    return new TextEncoder().encode(envSecret);
  }
  const secret = envSecret || "cpnsbisa-local-dev-secret-change-in-production-2026";
  return new TextEncoder().encode(secret);
}

export interface SessionPayload {
  userId: string;
  email: string;
  role: string;
  name: string;
  pwdVer?: string;
  sv?: number;
}

export async function createSessionToken(payload: SessionPayload): Promise<string> {
  return new SignJWT({ ...payload })
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime("7d")
    .sign(getSecretKey());
}

export async function verifySessionToken(token: string): Promise<SessionPayload | null> {
  try {
    const { payload } = await jwtVerify(token, getSecretKey(), {
      algorithms: ["HS256"],
    });
    if (!payload.userId || !payload.email || !payload.role) return null;
    return {
      userId: String(payload.userId),
      email: String(payload.email),
      role: String(payload.role),
      name: String(payload.name || ""),
      pwdVer: typeof payload.pwdVer === "string" ? payload.pwdVer : undefined,
      sv: typeof payload.sv === "number" && Number.isInteger(payload.sv) && payload.sv > 0 ? payload.sv : undefined,
    };
  } catch {
    return null;
  }
}

function isLoopbackHostHeader(rawHost: string | null): boolean {
  const first = (rawHost || "").split(",")[0]?.trim() || "";
  if (!first) return false;
  const hostname = first.startsWith("[")
    ? first.slice(1, first.indexOf("]") > 0 ? first.indexOf("]") : undefined)
    : first.split(":")[0] || "";
  const lower = hostname.toLowerCase();
  return lower === "localhost" || lower === "127.0.0.1" || lower === "::1";
}

async function resolveIsHttpsCookie(): Promise<boolean> {
  if (process.env.COOKIE_SECURE === "true") return true;
  if (process.env.COOKIE_SECURE === "false") return false;
  const hdrs = await headers();
  const proto = (hdrs.get("x-forwarded-proto") || "")
    .split(",")[0]
    ?.trim()
    .toLowerCase();
  if (proto === "https") return true;
  const host = hdrs.get("x-forwarded-host") || hdrs.get("host");
  if (proto === "http" && isLoopbackHostHeader(host)) return false;
  return process.env.NODE_ENV === "production" && !isLoopbackHostHeader(host);
}

export async function setSessionCookie(payload: SessionPayload) {
  let pwdVer = payload.pwdVer;
  let sv = payload.sv;
  if (!pwdVer || !sv) {
    const u = await prisma.user.findUnique({
      where: { id: payload.userId },
      select: { passwordHash: true, sessionVersion: true },
    });
    if (u?.passwordHash && !pwdVer) {
      pwdVer = derivePwdVersion(u.passwordHash);
    }
    if (u && !sv) {
      sv = u.sessionVersion;
    }
  }
  const token = await createSessionToken({ ...payload, pwdVer, sv: sv ?? 1 });
  const cookieStore = await cookies();
  const isHttps = await resolveIsHttpsCookie();

  cookieStore.set(COOKIE_NAME, token, {
    httpOnly: true,
    sameSite: "lax",
    secure: isHttps,
    path: "/",
    maxAge: 60 * 60 * 24 * 7,
  });
}

export async function revokeUserSessions(userId: string) {
  await prisma.user.update({
    where: { id: userId },
    data: { sessionVersion: { increment: 1 } },
    select: { id: true },
  });
}

export async function clearSessionCookie() {
  const cookieStore = await cookies();
  const isHttps = await resolveIsHttpsCookie();
  cookieStore.set(COOKIE_NAME, "", {
    httpOnly: true,
    sameSite: "lax",
    secure: isHttps,
    path: "/",
    maxAge: 0,
  });
}

export async function getSessionUser() {
  const cookieStore = await cookies();
  const token = cookieStore.get(COOKIE_NAME)?.value;
  if (!token) return null;
  const payload = await verifySessionToken(token);
  if (!payload || !payload.pwdVer) return null;

  const user = await prisma.user.findUnique({
    where: { id: payload.userId },
    select: {
      id: true,
      name: true,
      email: true,
      role: true,
      passwordHash: true,
      sessionVersion: true,
      targetInstansi: true,
      targetFormasiId: true,
      targetFormasi: {
        select: { id: true, name: true, slug: true },
      },
      dailyTargetQuestions: true,
      emailVerifiedAt: true,
      emailDigestEnabled: true,
      createdAt: true,
    },
  });

  if (!user) return null;
  const expectedBuf = Buffer.from(derivePwdVersion(user.passwordHash), "utf8");
  const actualBuf = Buffer.from(payload.pwdVer, "utf8");
  if (expectedBuf.length !== actualBuf.length || !crypto.timingSafeEqual(expectedBuf, actualBuf)) {
    return null;
  }
  // Server-side session revocation on logout:
  // new tokens must match sessionVersion; legacy pre-deploy tokens (no sv) are only valid while sessionVersion === 1.
  if (typeof payload.sv === "number") {
    if (payload.sv !== user.sessionVersion) return null;
  } else if (user.sessionVersion !== 1) {
    return null;
  }

  const { passwordHash: _omitted, sessionVersion: _omittedSv, ...safeUser } = user;
  void _omitted;
  void _omittedSv;
  return safeUser;
}

export async function requireUser() {
  const user = await getSessionUser();
  if (!user) {
    redirect("/login");
  }
  return user;
}

export async function requireAdmin() {
  const user = await getSessionUser();
  if (!user) {
    redirect("/login");
  }
  if (user.role !== "ADMIN") {
    redirect("/dashboard");
  }
  return user;
}
