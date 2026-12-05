import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getSessionUser } from "@/lib/auth";
import { checkRateLimit } from "@/lib/rate-limit";

export async function PATCH(req: Request) {
  const user = await getSessionUser();
  if (!user || user.role !== "ADMIN") {
    return NextResponse.json({ error: "Akses admin diperlukan." }, { status: 403 });
  }

  const rl = checkRateLimit({ key: `admin:reports:patch:${user.id}`, limit: 60, windowMs: 60 * 1000 });
  if (!rl.allowed) {
    return NextResponse.json({ error: "Terlalu banyak permintaan." }, { status: 429 });
  }

  try {
    const body = await req.json();
    const id = String(body.id || "").trim();
    if (!id) return NextResponse.json({ error: "ID laporan wajib diisi." }, { status: 400 });

    const status = body.status === "RESOLVED" ? "RESOLVED" : "OPEN";

    const updated = await prisma.questionReport.update({
      where: { id },
      data: { status },
    });

    return NextResponse.json({ report: updated });
  } catch {
    return NextResponse.json({ error: "Laporan tidak ditemukan." }, { status: 404 });
  }
}
