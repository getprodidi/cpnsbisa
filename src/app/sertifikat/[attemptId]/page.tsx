import React from "react";
import Link from "next/link";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { requireUser } from "@/lib/auth";
import { AppShell } from "@/components/AppShell";
import { CpnsLogoMark, IconAward, IconShield } from "@/components/Icons";
import {
  buildCertificatePayload,
  generateCertificateQrDataUrl,
} from "@/lib/certificate";
import { CertificateActions } from "./CertificateActions";

export const dynamic = "force-dynamic";

const printStyles = `
  @page {
    size: A4 landscape;
    margin: 0;
  }

  @media print {
    html, body {
      background: #ffffff !important;
      margin: 0 !important;
      padding: 0 !important;
      -webkit-print-color-adjust: exact;
      print-color-adjust: exact;
    }
    .no-print,
    .fixed {
      display: none !important;
    }
    .cert-stage {
      padding: 0 !important;
      background: #ffffff !important;
      min-height: auto !important;
    }
    .cert-sheet {
      width: 297mm !important;
      min-height: 210mm !important;
      max-width: none !important;
      border-radius: 0 !important;
      box-shadow: none !important;
      margin: 0 !important;
    }
  }
`;

export default async function CertificatePage({
  params,
}: {
  params: Promise<{ attemptId: string }>;
}) {
  const user = await requireUser();
  const { attemptId } = await params;

  const attempt = await prisma.examAttempt.findUnique({
    where: { id: attemptId },
    include: {
      user: { select: { name: true } },
      package: {
        select: {
          id: true,
          title: true,
          slug: true,
          type: true,
        },
      },
    },
  });

  if (!attempt || (attempt.userId !== user.id && user.role !== "ADMIN")) {
    redirect("/dashboard");
  }

  if (attempt.status !== "SUBMITTED") {
    redirect(`/history/${attemptId}/result`);
  }

  const cert = buildCertificatePayload(attempt);

  if (!cert.isPassed) {
    const failedSubtests = cert.subtests.filter((s) => !s.passed);
    return (
      <AppShell user={user} mode="member" title="Sertifikat Kelulusan Tryout">
        <div className="max-w-2xl mx-auto bg-white dark:bg-[#111827] border border-[#DCE4F0] dark:border-[#263348] rounded-2xl p-6 sm:p-8 space-y-5">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-lg bg-[#FEF3C7] dark:bg-amber-950/60 text-[#92400E] dark:text-[#FACC15] text-xs font-extrabold">
            <IconAward className="w-4 h-4 shrink-0" />
            <span>BELUM MEMENUHI SYARAT SERTIFIKAT</span>
          </div>

          <div className="space-y-2">
            <h1 className="text-xl sm:text-2xl font-extrabold text-[#0F172A] dark:text-white">
              Sertifikat Kelulusan Terbuka Setelah Lulus Passing Grade
            </h1>
            <p className="text-sm text-[#475569] dark:text-[#94A3B8] leading-relaxed">
              Sertifikat digital CPNSbisa! khusus diterbitkan untuk percobaan yang memenuhi seluruh
              Nilai Ambang Batas pada <strong>{cert.packageTitle}</strong>.
            </p>
          </div>

          {failedSubtests.length > 0 && (
            <div className="rounded-xl bg-[#F4F7FB] dark:bg-[#1E293B] border border-[#DCE4F0] dark:border-[#263348] p-4 space-y-2">
              <p className="text-xs font-extrabold text-[#0F172A] dark:text-slate-100">
                Subtes yang perlu ditingkatkan:
              </p>
              <ul className="space-y-1.5 text-sm text-[#475569] dark:text-slate-300">
                {failedSubtests.map((st) => (
                  <li key={st.code} className="flex items-center justify-between gap-2 tabular-nums">
                    <span className="font-bold text-[#0F172A] dark:text-white">{st.code}</span>
                    <span>
                      Skor <strong>{st.score}</strong> / Ambang Batas <strong>{st.passingGrade}</strong>{" "}
                      (kurang {Math.max(1, st.passingGrade - st.score)} poin)
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <Link
              href={`/history/${attempt.id}/review`}
              className="inline-flex items-center justify-center min-h-[44px] px-5 rounded-lg bg-[#1D5CE5] hover:bg-[#174AC0] text-white text-sm font-semibold transition-colors"
            >
              Pelajari Pembahasan Soal
            </Link>
            <Link
              href={`/history/${attempt.id}/result`}
              className="inline-flex items-center justify-center min-h-[44px] px-4 rounded-lg border border-[#DCE4F0] dark:border-[#263348] text-sm font-semibold text-[#0F172A] dark:text-slate-100 hover:border-[#1D5CE5]"
            >
              Kembali ke Halaman Hasil
            </Link>
          </div>
        </div>
      </AppShell>
    );
  }

  const qrDataUrl = await generateCertificateQrDataUrl(cert.verifyUrl);
  const modeBadgeLabel = cert.isProctorVerified
    ? "TERVERIFIKASI MODE KETAT BKN"
    : cert.strictMode
      ? "SIMULASI CAT MODE KETAT BKN"
      : "SIMULASI CAT STANDAR";

  const subtestGridCols =
    cert.subtests.length <= 1
      ? "sm:grid-cols-1"
      : cert.subtests.length === 2
        ? "sm:grid-cols-2"
        : "sm:grid-cols-3";

  return (
    <div className="min-h-screen bg-[#F4F7FB] dark:bg-[#0B1120] text-[#0F172A] dark:text-[#F8FAFC]">
      <style>{printStyles}</style>

      <CertificateActions
        attemptId={cert.attemptId}
        fileName={cert.fileName}
        verifyUrl={cert.verifyUrl}
      />

      <main className="cert-stage max-w-5xl mx-auto px-3 sm:px-6 py-6 sm:py-8 space-y-4">
        {/* Printable Formal Certificate Sheet */}
        <article
          aria-label={`Sertifikat Kelulusan Tryout ${cert.userName}`}
          className="cert-sheet relative bg-white text-[#0F172A] rounded-2xl shadow-lg border border-[#DCE4F0] overflow-hidden"
        >
          {/* Left CPNSbisa! Signature Brand Motif */}
          <div
            aria-hidden="true"
            className="absolute inset-y-0 left-0 w-3 sm:w-5 bg-[#1D5CE5]"
          />
          <div
            aria-hidden="true"
            className="absolute inset-y-0 left-3 sm:left-5 w-1 bg-[#D9FA4D]"
          />

          {/* Inner Double Formal Frame */}
          <div className="pl-6 sm:pl-9 pr-3 sm:pr-6 py-3 sm:py-6">
            <div className="border-2 border-[#1D5CE5] p-1.5 sm:p-2">
              <div className="border border-[#DCE4F0] px-4 sm:px-8 py-5 sm:py-7 space-y-6">
                {/* Header */}
                <header className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 pb-4 border-b border-[#DCE4F0]">
                  <div className="flex items-center gap-3">
                    <CpnsLogoMark className="w-10 h-10 shrink-0" />
                    <div>
                      <p className="text-lg font-extrabold tracking-tight text-[#121728] leading-tight">
                        CPNSbisa!
                      </p>
                      <p className="text-[11px] font-bold tracking-wider uppercase text-[#475569]">
                        Platform Simulasi CAT CPNS Indonesia
                      </p>
                    </div>
                  </div>

                  <div className="sm:text-right space-y-1.5">
                    <div>
                      <p className="text-[10px] font-bold tracking-wider uppercase text-[#475569]">
                        No. Sertifikat
                      </p>
                      <p className="font-mono text-xs sm:text-sm font-extrabold text-[#1D5CE5] break-all">
                        {cert.certificateNo}
                      </p>
                    </div>
                    <span
                      className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-[11px] font-extrabold border ${
                        cert.isProctorVerified
                          ? "bg-[#DCFCE7] border-[#15803D]/30 text-[#15803D]"
                          : "bg-[#E8F1FD] border-[#1D5CE5]/30 text-[#1D5CE5]"
                      }`}
                    >
                      <IconShield className="w-3.5 h-3.5 shrink-0" />
                      <span>{modeBadgeLabel}</span>
                    </span>
                  </div>
                </header>

                {/* Hero Recipient Statement */}
                <section className="text-center space-y-3 py-1">
                  <div className="space-y-1.5">
                    <p className="text-xs sm:text-sm font-extrabold tracking-[0.18em] uppercase text-[#1D5CE5]">
                      Sertifikat Kelulusan Tryout
                    </p>
                    <div className="w-28 h-0.5 bg-[#B45309] mx-auto" />
                  </div>

                  <p className="text-xs sm:text-sm text-[#475569] pt-1">Diberikan kepada:</p>

                  <h1 className="text-2xl sm:text-4xl font-extrabold text-[#0F172A] tracking-tight pb-2 border-b border-[#DCE4F0] max-w-xl mx-auto break-words">
                    {cert.userName}
                  </h1>

                  <p className="text-xs sm:text-sm text-[#475569] max-w-2xl mx-auto leading-relaxed">
                    Telah menyelesaikan dan dinyatakan{" "}
                    <strong className="text-[#15803D]">
                      LULUS NILAI AMBANG BATAS (Passing Grade)
                    </strong>{" "}
                    pada:
                  </p>
                  <p className="text-sm sm:text-lg font-extrabold text-[#0F172A]">
                    {cert.packageTitle} (Percobaan #{cert.attemptNumber})
                  </p>
                </section>

                {/* Score Summary + Even Subtest Grid */}
                <section className="rounded-xl bg-[#F8FAFC] border border-[#DCE4F0] p-3.5 sm:p-4 grid grid-cols-1 lg:grid-cols-12 gap-3.5 items-stretch">
                  <div className="lg:col-span-4 rounded-xl bg-[#121728] text-white p-4 flex flex-col justify-between gap-3">
                    <p className="text-[11px] font-extrabold tracking-wider uppercase text-[#D9FA4D]">
                      Total Skor Akhir
                    </p>
                    <p className="text-3xl sm:text-4xl font-extrabold tabular-nums leading-none">
                      {cert.totalScore}
                      <span className="text-base font-bold text-slate-300"> / {cert.maxTotal}</span>
                    </p>
                    <span className="inline-flex items-center gap-1.5 self-start px-2.5 py-1 rounded-md bg-[#15803D] text-white text-[11px] font-extrabold">
                      <IconAward className="w-3.5 h-3.5 shrink-0" />
                      <span>LULUS AMBANG BATAS</span>
                    </span>
                  </div>

                  <div className={`lg:col-span-8 grid grid-cols-1 ${subtestGridCols} gap-3`}>
                    {cert.subtests.map((st) => (
                      <div
                        key={st.code}
                        className="rounded-xl bg-white border border-[#DCE4F0] border-t-4 border-t-[#15803D] p-3.5 flex flex-col justify-between gap-2"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-sm font-extrabold text-[#1D5CE5]">{st.code}</span>
                          <span className="px-2 py-0.5 rounded bg-[#DCFCE7] text-[#15803D] text-[10px] font-extrabold">
                            LULUS PG
                          </span>
                        </div>
                        <p className="text-2xl font-extrabold tabular-nums text-[#0F172A]">
                          {st.score}
                          <span className="text-xs font-semibold text-[#475569]">
                            {" "}
                            / {st.maxScore}
                          </span>
                        </p>
                        <p className="text-xs text-[#475569] tabular-nums">
                          Ambang Batas: <strong>{st.passingGrade}</strong>
                        </p>
                      </div>
                    ))}
                  </div>
                </section>

                {/* Official Footer: Date, Seal/Signature, QR Verification */}
                <footer className="pt-2 grid grid-cols-1 md:grid-cols-12 gap-5 items-end">
                  <div className="md:col-span-4 space-y-1">
                    <p className="text-[10px] font-bold uppercase tracking-wider text-[#475569]">
                      Diterbitkan Secara Digital
                    </p>
                    <p className="text-sm font-extrabold text-[#0F172A]">
                      {cert.submittedDateLabel}
                    </p>
                    <p className="text-xs text-[#475569] tabular-nums">
                      Durasi pengerjaan: <strong>{cert.durationLabel}</strong>
                    </p>
                    <p className="text-[11px] text-[#475569] pt-1 leading-snug">
                      Bukti hasil latihan mandiri di CPNSbisa!. Bukan dokumen resmi kelulusan
                      seleksi BKN.
                    </p>
                  </div>

                  <div className="md:col-span-4 flex items-center gap-3 md:justify-center">
                    <div
                      aria-hidden="true"
                      className="w-14 h-14 rounded-full bg-[#E8F1FD] border-2 border-[#1D5CE5] flex flex-col items-center justify-center shrink-0"
                    >
                      <span className="text-[8px] font-extrabold tracking-wider text-[#1D5CE5]">
                        CPNSBISA
                      </span>
                      <span className="text-[10px] font-extrabold text-[#15803D]">VALID</span>
                    </div>
                    <div className="min-w-0">
                      <div className="w-36 border-b border-[#0F172A] mb-1.5" />
                      <p className="text-xs font-extrabold text-[#0F172A]">
                        Tim Akademik CPNSbisa!
                      </p>
                      <p className="text-[11px] text-[#475569]">Penyelenggara Simulasi CAT</p>
                    </div>
                  </div>

                  <div className="md:col-span-4 flex items-center md:justify-end gap-3">
                    <div className="md:text-right space-y-0.5 min-w-0">
                      <p className="text-[10px] font-extrabold tracking-wider uppercase text-[#1D5CE5]">
                        Verifikasi Keaslian
                      </p>
                      <p className="text-[11px] text-[#475569] leading-snug">
                        Pindai QR untuk cek skor asli di server CPNSbisa!
                      </p>
                      <Link
                        href={`/sertifikat/verifikasi/${cert.attemptId}`}
                        className="no-print inline-block text-[11px] font-bold text-[#1D5CE5] hover:underline"
                      >
                        Buka halaman verifikasi
                      </Link>
                    </div>
                    <div className="p-1.5 rounded-lg bg-white border border-[#DCE4F0] shrink-0">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={qrDataUrl}
                        width={84}
                        height={84}
                        alt="Kode QR verifikasi keaslian sertifikat CPNSbisa"
                        className="block w-[84px] h-[84px]"
                      />
                    </div>
                  </div>
                </footer>
              </div>
            </div>
          </div>
        </article>

        <p className="no-print text-center text-xs text-[#475569] dark:text-[#94A3B8]">
          Gunakan tombol <strong>Unduh PDF (A4)</strong> di atas untuk mendapatkan dokumen PDF
          vektor siap cetak di HP maupun komputer.
        </p>
      </main>
    </div>
  );
}
