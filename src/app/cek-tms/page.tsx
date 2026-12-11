import React from "react";
import type { Metadata } from "next";
import { getSessionUser } from "@/lib/auth";
import { LandingNavbar } from "@/components/LandingNavbar";
import { AppShell } from "@/components/AppShell";
import { GoogleOneClickBanner } from "@/components/GoogleOneClickBanner";
import { SscasnCountdownBar } from "@/components/SscasnCountdownBar";
import { SiteFooter } from "@/components/SiteFooter";
import {
  JsonLd,
  buildBreadcrumbJsonLd,
  buildFaqJsonLd,
  buildWebAppJsonLd,
} from "@/components/JsonLd";
import { CekTmsClient } from "./CekTmsClient";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Cek Risiko TMS 60 Detik: Audit Pra-Submit SSCASN CPNS 2026",
  description:
    "Audit cepat 10 titik rawan Tidak Memenuhi Syarat (TMS) sebelum klik Akhiri Pendaftaran di SSCASN CPNS 2026. Dapatkan skor kesiapan 0-100%, daftar merah perbaikan, dan Kartu Siap Submit PNG.",
  alternates: { canonical: "/cek-tms" },
};

const FAQS = [
  {
    question: "Kenapa perlu cek risiko TMS sebelum klik Akhiri Pendaftaran di SSCASN?",
    answer:
      "Setelah tombol Akhiri Proses Pendaftaran diklik di portal SSCASN, seluruh data, pilihan instansi, dan dokumen unggahan terkunci permanen dan tidak bisa diganti lagi. Pemeriksaan 60 detik ini membantu menangkap kesalahan fatal seperti akreditasi beda tanggal lulus atau tanda tangan menimpa QR e-Meterai sebelum terlambat.",
  },
  {
    question: "Apakah hasil audit dan data instansi saya disimpan di server CPNSbisa!?",
    answer:
      "Tidak. Seluruh audit risiko TMS dan pembuatan Kartu Status PNG berjalan 100% secara lokal di browser perangkat kamu tanpa mengirim dokumen atau data pribadi ke server.",
  },
  {
    question: "Bagaimana jika saya sudah terlanjur submit lalu nanti dinyatakan TMS?",
    answer:
      "Jika penyebab TMS berasal dari kekeliruan verifikator (padahal berkas yang kamu unggah sudah benar), kamu dapat memanfaatkan Masa Sanggah 9-11 Januari 2027 lewat fitur Generator Sanggah Administrasi di /sanggah-administrasi.",
  },
];

export default async function CekTmsPage({
  searchParams,
}: {
  searchParams: Promise<{ instansi?: string }>;
}) {
  const [sp, user] = await Promise.all([searchParams, getSessionUser()]);
  const initialInstansi =
    (typeof sp.instansi === "string" ? sp.instansi.trim().slice(0, 120) : "") ||
    user?.targetInstansi ||
    "";

  if (user) {
    return (
      <AppShell user={user} mode="member" title="Cek Risiko TMS 60 Detik">
        <div className="max-w-6xl space-y-5">
          <section className="rounded-2xl bg-[#EBF3EF] dark:bg-[#172420] border border-[#C6DED4] dark:border-[#2A423A] p-5 sm:p-6 space-y-1.5">
            <p className="text-xs font-semibold text-[#0F6855] dark:text-[#7FD9C8]">
              Audit Pra-Submit SSCASN • Tutup Pendaftaran 21 Desember 2026
            </p>
            <h1 className="font-editorial text-2xl sm:text-3xl font-bold tracking-[-0.015em] text-[#101A17] dark:text-[#F2F7F4]">
              Cek Risiko TMS 60 Detik Sebelum Akhiri Pendaftaran
            </h1>
            <p className="text-xs sm:text-sm text-[#3B4A45] dark:text-[#B3C3BC] max-w-2xl">
              Uji 10 titik paling sering menggugurkan pelamar di seleksi administrasi CPNS 2026,
              perbaiki daftar merah yang ditemukan, lalu unduh Kartu Status Siap Submit PNG.
            </p>
          </section>
          <SscasnCountdownBar isLoggedIn={true} contextInstansi={initialInstansi || undefined} />
          <CekTmsClient initialInstansi={initialInstansi} isLoggedIn={true} />
        </div>
      </AppShell>
    );
  }

  return (
    <div className="min-h-screen bg-[#FAF9F5] dark:bg-[#0C100F] text-[#101A17] dark:text-[#F2F7F4]">
      <JsonLd
        data={[
          buildWebAppJsonLd({
            name: "Cek Risiko TMS 60 Detik: Audit Pra-Submit SSCASN CPNS 2026",
            description:
              "Audit cepat 10 titik rawan TMS CPNS 2026 sebelum klik Akhiri Pendaftaran SSCASN lengkap dengan skor kesiapan 0-100%, panduan perbaikan, dan Kartu Siap Submit PNG.",
            path: "/cek-tms",
            category: "UtilitiesApplication",
          }),
          buildBreadcrumbJsonLd([
            { name: "Beranda", path: "/" },
            { name: "Cek Risiko TMS 2026", path: "/cek-tms" },
          ]),
          buildFaqJsonLd(FAQS),
        ]}
      />
      <LandingNavbar isLoggedIn={false} isAdmin={false} />
      <section className="bg-[#FCFBF8] dark:bg-[#101514] border-b border-[#E5E3DB] dark:border-[#25302C]">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-7 sm:py-10">
          <div className="max-w-3xl space-y-2.5">
            <p className="text-xs font-semibold text-[#0F6855] dark:text-[#6EE0CC]">
              Gratis tanpa login • 100% Lokal di Browser • Pra-Submit SSCASN 2026
            </p>
            <h1 className="font-editorial text-3xl sm:text-[42px] font-bold tracking-[-0.02em] leading-[1.12] text-[#101A17] dark:text-[#F2F7F4]">
              Cek Risiko TMS 60 Detik Sebelum Klik Akhiri Pendaftaran
            </h1>
            <p className="text-[15.5px] sm:text-base text-[#3B4A45] dark:text-[#B3C3BC] leading-[1.72] max-w-[64ch]">
              Jangan sampai gagal administrasi karena detail kecil yang terlewat. Periksa 10 titik
              rawan TMS CPNS 2026, ketahui skor kesiapan submit kamu (0-100%), dan bereskan poin
              berisiko sebelum deadline 21 Desember 2026.
            </p>
          </div>
        </div>
      </section>

      <main
        id="main-content"
        className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-6 pb-16 space-y-8"
      >
        <SscasnCountdownBar isLoggedIn={false} contextInstansi={initialInstansi || undefined} />
        <CekTmsClient initialInstansi={initialInstansi} isLoggedIn={false} />

        <section className="rounded-2xl bg-white dark:bg-[#131917] border border-[#E5E3DB] dark:border-[#25302C] p-5 sm:p-7 space-y-4">
          <h2 className="font-editorial text-xl sm:text-2xl font-bold">
            Pertanyaan Umum Audit Pra-Submit SSCASN 2026
          </h2>
          <div className="divide-y divide-[#E5E3DB] dark:divide-[#25302C]">
            {FAQS.map((faq) => (
              <div key={faq.question} className="py-4 first:pt-1 last:pb-0 space-y-1.5">
                <h3 className="font-bold text-[15px] text-[#101A17] dark:text-[#F2F7F4]">
                  {faq.question}
                </h3>
                <p className="text-sm text-[#3B4A45] dark:text-[#B3C3BC] leading-relaxed">
                  {faq.answer}
                </p>
              </div>
            ))}
          </div>
        </section>

        <GoogleOneClickBanner
          nextPath="/tryouts/skd"
          title="Berkas sudah beres? Langsung amankan skor SKD sebelum CAT Feb 2027"
          description="Masuk 1 klik lewat Google untuk akses Tryout Akbar SKD 2026 HOTS Ekstrem Seri 3 (110 soal), latihan Matriks Figural 3x3, dan radar topik terlemah gratis."
        />
      </main>
      <SiteFooter />
    </div>
  );
}
