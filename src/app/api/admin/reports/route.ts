import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getSessionUser } from "@/lib/auth";

export async function PATCH(req: Request) {
  const user = await getSessionUser();
  if (!user || user.role !== "ADMIN") {
    return NextResponse.json({ error: "Akses admin diperlukan." }, { status: 403 });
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
