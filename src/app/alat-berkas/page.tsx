import React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import { buildPublicMetadata } from "@/lib/seo-meta";
import { getSessionUser } from "@/lib/auth";
import { LandingNavbar } from "@/components/LandingNavbar";
import { AppShell } from "@/components/AppShell";
import { GoogleOneClickBanner } from "@/components/GoogleOneClickBanner";
import { SiteFooter } from "@/components/SiteFooter";
import { JsonLd, buildBreadcrumbJsonLd, buildFaqJsonLd, buildWebAppJsonLd } from "@/components/JsonLd";
import { AlatBerkasClient, type AlatBerkasTabId } from "./AlatBerkasClient";

export const dynamic = "force-dynamic";

const ALAT_BERKAS_FAQS = [
  {
    question: "Berapa ukuran maksimal pasfoto untuk pendaftaran SSCASN CPNS 2026?",
    answer:
      "Standar pasfoto portal SSCASN BKN menggunakan rasio 3x4 atau 4x6 berformat JPG/JPEG dengan ukuran file maksimal 200 KB hingga 500 KB (tergantung ketentuan masing-masing instansi) serta latar belakang polos merah atau biru.",
  },
  {
    question: "Apakah pasfoto dan dokumen PDF yang diproses di CPNSbisa diunggah ke server?",
    answer:
      "Tidak. Seluruh proses kompresi pasfoto, ganti background, pratinjau e-Meterai, dan pembuatan PDF Surat Lamaran dijalankan 100% secara lokal di browser perangkat kamu sehingga data KTP, foto, dan berkas pribadi tetap aman.",
  },
  {
    question: "Bagaimana aturan posisi tanda tangan dan e-Meterai agar tidak gugur TMS?",
    answer:
      "Tempelkan e-Meterai di sebelah kiri tanda tangan atau area kosong yang ditentukan, pastikan QR code e-Meterai tidak tertimpa coretan tanda tangan maupun teks surat, dan gunakan satu e-Meterai unik untuk setiap dokumen terpisah.",
  },
];

export const metadata: Metadata = buildPublicMetadata({
  path: "/alat-berkas",
  title: "Alat Berkas SSCASN CPNS 2026 & Pasfoto",
  description:
    "Kompres pasfoto 3x4 & 4x6 di bawah 200 KB, ganti background merah/biru, simulasi e-Meterai anti-TMS, dan buat PDF Surat Lamaran lokal di browser.",
});

const VALID_TABS: readonly AlatBerkasTabId[] = ["image", "bg-foto", "surat-pdf", "emeterai"];

export default async function AlatBerkasPage({
  searchParams,
}: {
  searchParams: Promise<{ tab?: string }>;
}) {
  const [user, sp] = await Promise.all([getSessionUser(), searchParams]);
  const rawTab = (sp.tab || "").trim().toLowerCase() as AlatBerkasTabId;
  const initialTab: AlatBerkasTabId = VALID_TABS.includes(rawTab) ? rawTab : "image";

  if (user) {
    return (
      <AppShell user={user} mode="member" title="Alat Berkas SSCASN">
        <div className="max-w-5xl space-y-5">
          <section className="rounded-2xl bg-[#EBF3EF] dark:bg-[#172420] text-[#101A17] dark:text-[#F2F7F4] border border-[#C6DED4] dark:border-[#2A423A] p-5 sm:p-6 space-y-1.5">
            <p className="text-xs font-semibold text-[#0F6855] dark:text-[#7FD9C8]">
              Anti-TMS • 100% privat di browser
            </p>
            <h2 className="font-editorial text-xl sm:text-2xl font-bold tracking-[-0.015em]">
              Alat Berkas &amp; Pasfoto SSCASN 2026
            </h2>
            <p className="text-xs sm:text-sm text-[#3B4A45] dark:text-[#B3C3BC] max-w-2xl">
              Crop dan kompres pasfoto 3x4 / 4x6 ke bawah 200 KB, ganti background merah/biru/putih,
              cek posisi e-Meterai &amp; TTD, serta buat PDF Surat Lamaran dan Surat Pernyataan 5
              Poin BKN langsung di browser.
            </p>
          </section>
          <AlatBerkasClient initialTab={initialTab} />
        </div>
      </AppShell>
    );
  }

  return (
    <div className="min-h-screen bg-[#FAF9F5] dark:bg-[#0C100F] text-[#101A17] dark:text-[#F2F7F4]">
      <JsonLd
        data={[
          buildWebAppJsonLd({
            name: "Alat Berkas & Pasfoto SSCASN CPNS 2026",
            description:
              "Kompres pasfoto 3x4 dan 4x6 ke bawah 200 KB, ganti latar merah/biru/putih, simulasi posisi e-Meterai, dan buat surat lamaran SSCASN CPNS 2026 100% lokal di browser.",
            path: "/alat-berkas",
            category: "UtilitiesApplication",
          }),
          buildBreadcrumbJsonLd([
            { name: "Beranda", path: "/" },
            { name: "Alat Berkas SSCASN", path: "/alat-berkas" },
          ]),
          buildFaqJsonLd(ALAT_BERKAS_FAQS),
        ]}
      />
      <LandingNavbar isLoggedIn={false} isAdmin={false} />
      <main id="main-content">
        <section className="bg-[#FCFBF8] dark:bg-[#101514] border-b border-[#E5E3DB] dark:border-[#25302C]">
          <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-7 sm:py-10">
            <div className="max-w-3xl space-y-2.5">
              <p className="text-xs font-semibold text-[#0F6855] dark:text-[#6EE0CC]">
                Anti-TMS • Gratis tanpa login
              </p>
              <h1 className="font-editorial text-3xl sm:text-[42px] font-bold tracking-[-0.02em] leading-[1.12] text-[#101A17] dark:text-[#F2F7F4]">
                Alat Berkas &amp; Pasfoto SSCASN 2026
              </h1>
              <p className="text-[15.5px] sm:text-base text-[#3B4A45] dark:text-[#B3C3BC] leading-[1.72] max-w-[60ch]">
                Rapikan pasfoto 3x4 / 4x6 (&le; 200 KB), ganti latar merah/biru/putih, simulasi posisi
                e-Meterai &amp; TTD, dan buat PDF Surat Lamaran serta Surat Pernyataan 5 Poin CPNS
                2026. Diproses 100% langsung di perangkat kamu.
              </p>
            </div>
          </div>
        </section>

        <div className="max-w-[1180px] mx-auto px-4 sm:px-6 lg:px-8 py-6 pb-14 space-y-10">
          <AlatBerkasClient initialTab={initialTab} />

          <section className="pt-4 border-t border-[#E5E3DB] dark:border-[#25302C] space-y-8">
            <div className="space-y-2 max-w-3xl">
              <p className="text-xs font-semibold text-[#0F6855] dark:text-[#6EE0CC]">
                Panduan Administrasi Anti-TMS
              </p>
              <h2 className="font-editorial text-2xl sm:text-3xl font-bold tracking-[-0.015em]">
                Standar Berkas Unggahan SSCASN BKN 2026
              </h2>
              <p className="text-sm sm:text-[15px] text-[#3B4A45] dark:text-[#B3C3BC] leading-relaxed">
                Seleksi administrasi menyaring ribuan pelamar setiap tahun hanya karena kesalahan
                teknis sederhana seperti file melebihi batas KB, latar pasfoto tidak sesuai, atau
                posisi e-Meterai menimpa tanda tangan. Gunakan checklist ini sebelum menekan tombol
                akhiri pendaftaran.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="rounded-2xl bg-white dark:bg-[#131917] border border-[#E5E3DB] dark:border-[#25302C] p-5 space-y-1.5">
                <h3 className="text-sm font-bold text-[#101A17] dark:text-[#F2F7F4]">
                  1. Pasfoto Resmi 3x4 / 4x6 (&le; 200 KB)
                </h3>
                <p className="text-xs sm:text-sm text-[#3B4A45] dark:text-[#B3C3BC] leading-relaxed">
                  Gunakan pakaian formal kemeja putih polos, pencahayaan wajah merata, dan latar
                  merah polos sesuai pengumuman resmi SSCASN dalam format JPG tajam di bawah 200 KB.
                </p>
              </div>
              <div className="rounded-2xl bg-white dark:bg-[#131917] border border-[#E5E3DB] dark:border-[#25302C] p-5 space-y-1.5">
                <h3 className="text-sm font-bold text-[#101A17] dark:text-[#F2F7F4]">
                  2. Surat Lamaran &amp; Pernyataan 5 Poin
                </h3>
                <p className="text-xs sm:text-sm text-[#3B4A45] dark:text-[#B3C3BC] leading-relaxed">
                  Pastikan nama jabatan, kualifikasi pendidikan, dan unit penempatan identik dengan
                  pengumuman instansi. Butuh format khusus instansi? Cek{" "}
                  <Link href="/generator-surat" className="text-[#0F6855] dark:text-[#6EE0CC] font-semibold hover:underline">
                    Generator Surat Lamaran
                  </Link>{" "}
                  dan{" "}
                  <Link href="/checklist" className="text-[#0F6855] dark:text-[#6EE0CC] font-semibold hover:underline">
                    Checklist Berkas
                  </Link>
                  .
                </p>
              </div>
              <div className="rounded-2xl bg-white dark:bg-[#131917] border border-[#E5E3DB] dark:border-[#25302C] p-5 space-y-1.5">
                <h3 className="text-sm font-bold text-[#101A17] dark:text-[#F2F7F4]">
                  3. Audit Kelayakan &amp; Risiko TMS
                </h3>
                <p className="text-xs sm:text-sm text-[#3B4A45] dark:text-[#B3C3BC] leading-relaxed">
                  Sebelum unggah ke SSCASN, periksa kecocokan ijazah, akreditasi, dan kelengkapan
                  meterai lewat{" "}
                  <Link href="/cek-tms" className="text-[#0F6855] dark:text-[#6EE0CC] font-semibold hover:underline">
                    Cek Risiko TMS
                  </Link>{" "}
                  atau pelajari panduan{" "}
                  <Link href="/sanggah-administrasi" className="text-[#0F6855] dark:text-[#6EE0CC] font-semibold hover:underline">
                    Sanggah Administrasi
                  </Link>
                  .
                </p>
              </div>
            </div>

            <div className="space-y-4">
              <h2 className="font-editorial text-xl sm:text-2xl font-bold">
                Pertanyaan Umum Alat Berkas SSCASN
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {ALAT_BERKAS_FAQS.map((faq) => (
                  <div
                    key={faq.question}
                    className="rounded-2xl bg-white dark:bg-[#131917] border border-[#E5E3DB] dark:border-[#25302C] p-5 space-y-2"
                  >
                    <h3 className="text-sm font-bold text-[#101A17] dark:text-[#F2F7F4] leading-snug">
                      {faq.question}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#3B4A45] dark:text-[#B3C3BC] leading-relaxed">
                      {faq.answer}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          <GoogleOneClickBanner
            nextPath="/alat-berkas"
            title="Selesai rapikan berkas? Gas persiapan CAT SKD 2026 gratis"
            description="Masuk 1 klik lewat Google untuk simpan target instansi, coba Tryout Akbar HOTS 110 soal, dan pantau skor passing grade setiap minggu."
          />
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
