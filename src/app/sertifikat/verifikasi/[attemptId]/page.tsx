import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { CpnsLogoMark, IconAward, IconCheckCircle, IconShield } from "@/components/Icons";
import { ThemeToggle } from "@/components/ThemeToggle";
import { buildCertificatePayload } from "@/lib/certificate";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Verifikasi Sertifikat Tryout | CPNSbisa!",
  description: "Verifikasi keaslian sertifikat kelulusan simulasi CAT CPNSbisa!.",
  robots: { index: false, follow: false },
};

export default async function CertificateVerificationPage({
  params,
}: {
  params: Promise<{ attemptId: string }>;
}) {
  const { attemptId } = await params;

  const isValidIdFormat = /^[a-zA-Z0-9_-]{8,64}$/.test(attemptId);
  const attempt = isValidIdFormat
    ? await prisma.examAttempt.findUnique({
        where: { id: attemptId },
        include: {
          user: { select: { name: true } },
          package: {
            select: {
              title: true,
              slug: true,
              type: true,
            },
          },
        },
      })
    : null;

  const isValid = Boolean(attempt && attempt.status === "SUBMITTED" && attempt.isPassed);
  const cert = isValid && attempt ? buildCertificatePayload(attempt) : null;

  return (
    <div className="min-h-screen bg-[#F5F8F6] dark:bg-[#08110F] text-[#0D1F1B] dark:text-[#F8FAF9] flex flex-col">
      <header className="bg-white dark:bg-[#101b18] border-b border-[#DDE6E0] dark:border-[#223630]">
        <div className="max-w-4xl mx-auto px-3.5 sm:px-6 h-16 flex items-center justify-between gap-2 sm:gap-3">
          <Link href="/" className="flex items-center gap-2 sm:gap-2.5 min-w-0">
            <CpnsLogoMark className="w-8 h-8 shrink-0" />
            <div className="min-w-0">
              <p className="text-sm sm:text-base font-extrabold tracking-tight leading-tight">CPNSbisa!</p>
              <p className="text-[11px] font-semibold text-[#49605a] dark:text-[#95ADA5] truncate">
                <span className="sm:hidden">Verifikasi QR</span>
                <span className="hidden sm:inline">Verifikasi Sertifikat Digital</span>
              </p>
            </div>
          </Link>

          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            <ThemeToggle compact />
            <Link
              href="/register"
              className="inline-flex items-center justify-center min-h-[44px] px-3 sm:px-4 rounded-xl sm:rounded-lg bg-[#117560] hover:bg-[#0A5042] text-white text-xs sm:text-sm font-bold transition-colors whitespace-nowrap"
            >
              <span className="sm:hidden">Coba Gratis</span>
              <span className="hidden sm:inline">Coba Tryout Gratis</span>
            </Link>
          </div>
        </div>
      </header>

      <main className="flex-1 max-w-4xl w-full mx-auto px-4 sm:px-6 py-8 sm:py-10">
        {!cert ? (
          <section className="bg-white dark:bg-[#101b18] border border-[#DDE6E0] dark:border-[#223630] rounded-2xl p-6 sm:p-8 text-center space-y-4">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md bg-[#FEE2E2] dark:bg-red-950/60 text-[#B91C1C] dark:text-[#F87171] text-xs font-extrabold">
              SERTIFIKAT TIDAK VALID
            </span>
            <h1 className="text-xl sm:text-2xl font-extrabold">
              Data Sertifikat Tidak Ditemukan
            </h1>
            <p className="text-sm text-[#49605a] dark:text-[#95ADA5] max-w-lg mx-auto leading-relaxed">
              Nomor atau tautan sertifikat yang dipindai tidak terdaftar di server CPNSbisa!, atau
              percobaan terkait belum memenuhi seluruh Nilai Ambang Batas (Passing Grade).
            </p>
            <div className="pt-2">
              <Link
                href="/"
                className="inline-flex items-center justify-center min-h-[44px] px-5 rounded-lg bg-[#117560] hover:bg-[#0A5042] text-white text-sm font-semibold transition-colors"
              >
                Kembali ke Beranda CPNSbisa!
              </Link>
            </div>
          </section>
        ) : (
          <div className="space-y-5">
            {/* Verified Authentic Banner */}
            <section className="rounded-2xl bg-[#DCFCE7] dark:bg-green-950/40 border border-green-300 dark:border-green-800 p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="space-y-1.5">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-[#15803D] text-white text-xs font-extrabold">
                  <IconCheckCircle className="w-4 h-4 shrink-0" />
                  <span>SERTIFIKAT TERVERIFIKASI ASLI</span>
                </div>
                <h1 className="text-xl sm:text-2xl font-extrabold text-[#0D1F1B] dark:text-white">
                  {cert.userName}
                </h1>
                <p className="text-sm text-[#49605a] dark:text-slate-300">
                  Terdaftar resmi di basis data CPNSbisa! untuk paket{" "}
                  <strong>{cert.packageTitle}</strong>.
                </p>
              </div>

              <div className="sm:text-right shrink-0">
                <p className="text-xs font-semibold text-[#49605a] dark:text-slate-300">
                  No. Sertifikat
                </p>
                <p className="font-mono text-sm font-extrabold text-[#15803D] dark:text-[#4ADE80]">
                  {cert.certificateNo}
                </p>
              </div>
            </section>

            {/* Certificate Details Card */}
            <section className="bg-white dark:bg-[#101b18] border border-[#DDE6E0] dark:border-[#223630] rounded-2xl p-5 sm:p-6 space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pb-5 border-b border-[#DDE6E0] dark:border-[#223630]">
                <div className="rounded-xl bg-[#F5F8F6] dark:bg-[#182723] p-4 space-y-1">
                  <p className="text-xs font-semibold text-[#49605a] dark:text-[#95ADA5]">
                    Total Skor Akhir
                  </p>
                  <p className="text-3xl font-extrabold tabular-nums">
                    {cert.totalScore}
                    <span className="text-sm font-semibold text-[#49605a] dark:text-[#95ADA5]">
                      {" "}
                      / {cert.maxTotal}
                    </span>
                  </p>
                </div>

                <div className="rounded-xl bg-[#F5F8F6] dark:bg-[#182723] p-4 space-y-1">
                  <p className="text-xs font-semibold text-[#49605a] dark:text-[#95ADA5]">
                    Tanggal &amp; Durasi
                  </p>
                  <p className="text-sm font-extrabold">{cert.submittedDateLabel}</p>
                  <p className="text-xs text-[#49605a] dark:text-[#95ADA5] tabular-nums">
                    Durasi {cert.durationLabel} (Percobaan #{cert.attemptNumber})
                  </p>
                </div>

                <div className="rounded-xl bg-[#F5F8F6] dark:bg-[#182723] p-4 space-y-1.5">
                  <p className="text-xs font-semibold text-[#49605a] dark:text-[#95ADA5]">
                    Mode Pengawasan
                  </p>
                  <span
                    className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-extrabold ${
                      cert.isProctorVerified
                        ? "bg-[#DCFCE7] dark:bg-green-950/60 text-[#15803D] dark:text-[#4ADE80]"
                        : "bg-[#E6F4F0] dark:bg-[#102b25] text-[#117560] dark:text-[#5EEAD4]"
                    }`}
                  >
                    <IconShield className="w-3.5 h-3.5 shrink-0" />
                    <span>
                      {cert.isProctorVerified
                        ? "Terverifikasi Mode Ketat BKN"
                        : cert.strictMode
                          ? "Mode Ketat BKN"
                          : "Simulasi CAT Standar"}
                    </span>
                  </span>
                </div>
              </div>

              <div className="space-y-3">
                <h2 className="text-sm font-extrabold flex items-center gap-2">
                  <IconAward className="w-4 h-4 text-[#117560] dark:text-[#5EEAD4] shrink-0" />
                  <span>Rincian Skor per Subtes</span>
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {cert.subtests.map((st) => (
                    <div
                      key={st.code}
                      className="rounded-xl border border-[#DDE6E0] dark:border-[#223630] p-4 space-y-1.5"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-sm font-extrabold text-[#117560] dark:text-[#5EEAD4]">
                          {st.code}
                        </span>
                        <span className="px-2 py-0.5 rounded bg-[#DCFCE7] dark:bg-green-950/60 text-[#15803D] dark:text-[#4ADE80] text-[11px] font-bold">
                          Lulus PG
                        </span>
                      </div>
                      <p className="text-2xl font-extrabold tabular-nums">
                        {st.score}
                        <span className="text-xs font-semibold text-[#49605a] dark:text-[#95ADA5]">
                          {" "}
                          / {st.maxScore}
                        </span>
                      </p>
                      <p className="text-xs text-[#49605a] dark:text-[#95ADA5] tabular-nums">
                        Ambang Batas: {st.passingGrade}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <p className="text-xs text-[#49605a] dark:text-[#95ADA5] pt-2 border-t border-[#DDE6E0] dark:border-[#223630] leading-relaxed">
                Catatan: Sertifikat ini merupakan bukti hasil latihan mandiri pada platform simulasi
                CAT CPNSbisa! dan bukan dokumen kelulusan resmi dari BKN.
              </p>
            </section>
          </div>
        )}
      </main>
    </div>
  );
}
