import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getSessionUser } from "@/lib/auth";
import { checkRateLimit } from "@/lib/rate-limit";
import { buildCertificatePayload, generateCertificatePdf } from "@/lib/certificate";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

export async function GET(
  req: Request,
  context: { params: Promise<{ attemptId: string }> }
) {
  const user = await getSessionUser();
  if (!user) {
    return NextResponse.json({ error: "Silakan login untuk mengunduh sertifikat." }, { status: 401 });
  }

  const rate = checkRateLimit({
    key: `cert-pdf:user:${user.id}`,
    limit: 20,
    windowMs: 60 * 1000,
  });
  if (!rate.allowed) {
    return NextResponse.json(
      { error: "Terlalu banyak permintaan unduhan sertifikat. Coba lagi sebentar lagi." },
      { status: 429, headers: { "Retry-After": String(rate.retryAfterSec) } }
    );
  }

  const { attemptId } = await context.params;
  if (!/^[a-zA-Z0-9_-]{8,64}$/.test(attemptId)) {
    return NextResponse.json({ error: "Sertifikat tidak ditemukan." }, { status: 404 });
  }
  const attempt = await prisma.examAttempt.findUnique({
    where: { id: attemptId },
    include: {
      user: { select: { name: true } },
      package: { select: { title: true, slug: true, type: true } },
    },
  });

  if (!attempt || (attempt.userId !== user.id && user.role !== "ADMIN")) {
    return NextResponse.json({ error: "Sertifikat tidak ditemukan." }, { status: 404 });
  }

  if (attempt.status !== "SUBMITTED" || !attempt.isPassed) {
    return NextResponse.json(
      {
        error:
          "Sertifikat kelulusan hanya tersedia untuk simulasi yang telah selesai dan memenuhi seluruh Nilai Ambang Batas (Passing Grade).",
      },
      { status: 403 }
    );
  }

  try {
    const cert = buildCertificatePayload(attempt);
    const pdfBytes = await generateCertificatePdf(cert);
    const url = new URL(req.url);
    const disposition = url.searchParams.get("view") === "1" ? "inline" : "attachment";

    return new NextResponse(Buffer.from(pdfBytes), {
      status: 200,
      headers: {
        "Content-Type": "application/pdf",
        "Content-Disposition": `${disposition}; filename="${cert.fileName}"`,
        "Cache-Control": "private, no-store",
        "X-Content-Type-Options": "nosniff",
      },
    });
  } catch (err) {
    console.error("Failed generating certificate PDF:", err);
    return NextResponse.json(
      { error: "Gagal membuat file PDF sertifikat. Silakan coba lagi." },
      { status: 500 }
    );
  }
}
