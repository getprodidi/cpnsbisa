import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getSessionUser } from "@/lib/auth";
import { checkRateLimit, getRateLimitIp } from "@/lib/rate-limit";

export async function GET(req: Request) {
  const rate = checkRateLimit({
    key: `formasi-list:ip:${getRateLimitIp(req)}`,
    limit: 60,
    windowMs: 60 * 1000,
  });
  if (!rate.allowed) {
    return NextResponse.json(
      { error: "Terlalu banyak permintaan. Coba lagi sebentar lagi." },
      { status: 429, headers: { "Retry-After": String(rate.retryAfterSec) } }
    );
  }

  const formasi = await prisma.formasi.findMany({
    include: { _count: { select: { packages: { where: { isPublished: true } } } } },
    orderBy: { name: "asc" },
  });
  return NextResponse.json({ formasi });
}

export async function POST(req: Request) {
  const user = await getSessionUser();
  if (!user || user.role !== "ADMIN") {
    return NextResponse.json({ error: "Akses admin diperlukan." }, { status: 403 });
  }

  const rate = checkRateLimit({
    key: `formasi-create:admin:${user.id}`,
    limit: 20,
    windowMs: 60 * 1000,
  });
  if (!rate.allowed) {
    return NextResponse.json(
      { error: "Terlalu banyak permintaan pembuatan formasi. Coba lagi sebentar lagi." },
      { status: 429, headers: { "Retry-After": String(rate.retryAfterSec) } }
    );
  }
  const body = await req.json().catch(() => null);
  if (!body || typeof body !== "object") {
    return NextResponse.json({ error: "Format permintaan tidak valid." }, { status: 400 });
  }
  const name = String(body.name || "").trim().slice(0, 120);
  const description = String(body.description || "").trim().slice(0, 500);
  if (name.length < 3) {
    return NextResponse.json({ error: "Nama formasi minimal 3 karakter." }, { status: 400 });
  }
  const slug = name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

  try {
    const created = await prisma.formasi.create({
      data: { name, slug, description: description || `Latihan SKB formasi ${name}` },
    });
    return NextResponse.json({ formasi: created });
  } catch {
    return NextResponse.json({ error: "Slug formasi sudah digunakan." }, { status: 409 });
  }
}
