import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getSessionUser } from "@/lib/auth";
import { checkRateLimit } from "@/lib/rate-limit";

const ALLOWED_PASSING_KEYS = new Set(["TWK", "TIU", "TKP", "SKB"]);

function sanitizePassingGrade(raw: unknown, type: string): Record<string, number> {
  const fallback: Record<string, number> =
    type === "SKD" ? { TWK: 65, TIU: 80, TKP: 166 } : { SKB: 30 };
  if (!raw || typeof raw !== "object" || Array.isArray(raw)) return fallback;
  const out: Record<string, number> = {};
  for (const [k, v] of Object.entries(raw as Record<string, unknown>)) {
    const key = k.trim().toUpperCase();
    const num = Number(v);
    if (ALLOWED_PASSING_KEYS.has(key) && Number.isFinite(num) && num >= 0 && num <= 550) {
      out[key] = Math.round(num);
    }
  }
  return Object.keys(out).length > 0 ? out : fallback;
}

export async function POST(req: Request) {
  const user = await getSessionUser();
  if (!user || user.role !== "ADMIN") {
    return NextResponse.json({ error: "Akses admin diperlukan." }, { status: 403 });
  }

  const rl = checkRateLimit({
    key: `admin:pkg:post:${user.id}`,
    limit: 30,
    windowMs: 60 * 1000,
  });
  if (!rl.allowed) {
    return NextResponse.json(
      { error: "Terlalu banyak permintaan." },
      { status: 429, headers: { "Retry-After": String(rl.retryAfterSec) } }
    );
  }

  try {
    const body = await req.json();
    const title = String(body.title || "").trim().slice(0, 200);
    const description = String(body.description || "").trim().slice(0, 1000);
    const type = ["SKD", "SKB", "MINI_DRILL"].includes(body.type) ? body.type : "SKD";
    const formasiId = type === "SKB" && body.formasiId ? String(body.formasiId).trim() : null;
    const durationMinutes = Math.max(5, Math.min(180, Math.round(Number(body.durationMinutes) || 35)));
    const passingGrade = sanitizePassingGrade(body.passingGrade, type);

    if (title.length < 4) {
      return NextResponse.json({ error: "Judul paket minimal 4 karakter." }, { status: 400 });
    }

    const slug =
      title
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-|-$/g, "") +
      "-" +
      Date.now().toString(36).slice(-4);

    const created = await prisma.examPackage.create({
      data: {
        title,
        slug,
        description: description || "Paket latihan CAT CPNS gratis.",
        type,
        formasiId,
        durationMinutes,
        passingGradeJson: JSON.stringify(passingGrade),
        isPublished: Boolean(body.isPublished ?? true),
      },
    });

    return NextResponse.json({ package: created });
  } catch {
    return NextResponse.json({ error: "Gagal membuat paket tryout." }, { status: 400 });
  }
}

export async function PATCH(req: Request) {
  const user = await getSessionUser();
  if (!user || user.role !== "ADMIN") {
    return NextResponse.json({ error: "Akses admin diperlukan." }, { status: 403 });
  }

  const rl = checkRateLimit({
    key: `admin:pkg:patch:${user.id}`,
    limit: 60,
    windowMs: 60 * 1000,
  });
  if (!rl.allowed) {
    return NextResponse.json(
      { error: "Terlalu banyak permintaan." },
      { status: 429, headers: { "Retry-After": String(rl.retryAfterSec) } }
    );
  }

  try {
    const body = await req.json();
    const id = String(body.id || "").trim();
    if (!id) return NextResponse.json({ error: "ID paket wajib diisi." }, { status: 400 });

    const updated = await prisma.examPackage.update({
      where: { id },
      data: {
        ...(typeof body.isPublished === "boolean" ? { isPublished: body.isPublished } : {}),
      },
    });

    return NextResponse.json({ package: updated });
  } catch {
    return NextResponse.json({ error: "Paket tidak ditemukan." }, { status: 404 });
  }
}
