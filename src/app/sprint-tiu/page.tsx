import React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import { buildPublicMetadata } from "@/lib/seo-meta";
import { prisma } from "@/lib/prisma";
import { getSessionUser } from "@/lib/auth";
import { AppShell } from "@/components/AppShell";
import { LandingNavbar } from "@/components/LandingNavbar";
import { SiteFooter } from "@/components/SiteFooter";
import { JsonLd, buildBreadcrumbJsonLd, buildFaqJsonLd, buildWebAppJsonLd } from "@/components/JsonLd";
import { SprintTiuClient } from "./SprintTiuClient";

export const dynamic = "force-dynamic";

const SPRINT_TIU_FAQS = [
  {
    question: "Kenapa perlu melatih refleks 3 detik pada subtes TIU CPNS?",
    answer:
      "Dalam ujian SKD CAT BKN, kamu hanya memiliki rata-rata 54 detik per soal untuk 110 soal. Jika konversi pecahan istimewa, deret huruf, dan silogisme dasar bisa selesai dalam 3 sampai 10 detik, kamu menabung waktu ekstra untuk soal cerita numerik dan analitis yang lebih panjang.",
  },
  {
    question: "Apa itu metode E-J-O-T-Y pada soal deret huruf TIU?",
    answer:
      "E-J-O-T-Y adalah patokan posisi kelipatan 5 pada alfabet (E=5, J=10, O=15, T=20, Y=25). Dengan menghafal 5 huruf jangkar ini, kamu bisa mengubah huruf apa pun menjadi angka dalam 1 detik tanpa menulis daftar A sampai Z di kertas buram.",
  },
  {
    question: "Berapa skor Sprint TIU 60 detik yang menandakan refleks sudah siap ujian?",
    answer:
      "Menjawab benar 15 atau lebih soal dalam 60 detik dengan akurasi di atas 85% menunjukkan refleks hitung dasar dan logika verbalmu sudah kuat. Setelah rutin mencapai target ini, lanjutkan ke Tes Diagnostik atau simulasi CAT SKD penuh.",
  },
];

export const metadata: Metadata = buildPublicMetadata({
  path: "/sprint-tiu",
  title: "Sprint TIU CPNS 60 Detik Gratis Tanpa Login",
  description:
    "Uji refleks 3 detik per soal TIU CPNS 2026: konversi persen-pecahan, huruf E-J-O-T-Y, perbandingan X vs Y, dan silogisme kilat gratis tanpa login.",
});

export default async function SprintTiuPage() {
  const [user, totalTiuBank] = await Promise.all([
    getSessionUser(),
    prisma.question.count({
      where: {
        topic: { subtest: { code: "TIU" } },
        package: { isPublished: true },
      },
    }),
  ]);

  if (user) {
    return (
      <AppShell user={user} mode="member" title="Sprint TIU 60 Detik">
        <div className="max-w-5xl space-y-6">
          <section className="rounded-2xl bg-[#EBF3EF] dark:bg-[#172420] border border-[#CADED5] dark:border-[#28443C] p-5 sm:p-6 space-y-1.5">
            <p className="text-xs font-semibold text-[#0F6855] dark:text-[#6EE0CC]">
              Seri Bedah TIU • Latihan refleks 3 sampai 5 detik per soal
            </p>
            <h1 className="font-editorial text-2xl sm:text-3xl font-bold tracking-[-0.015em] text-[#101A17] dark:text-[#F2F7F4]">
              Sprint TIU 60 Detik
            </h1>
            <p className="text-sm text-[#3B4A45] dark:text-[#B3C3BC] max-w-2xl">
              Asah kecepatan hitung pecahan kilat, urutan huruf E-J-O-T-Y, tanda perbandingan, dan
              silogisme dasar sebelum masuk sesi CAT 110 soal.
            </p>
          </section>
          <SprintTiuClient isLoggedIn={true} totalTiuBank={totalTiuBank} />
        </div>
      </AppShell>
    );
  }

  return (
    <div className="min-h-screen bg-[#FAF9F5] dark:bg-[#0C100F] text-[#101A17] dark:text-[#F2F7F4]">
      <JsonLd
        data={[
          buildWebAppJsonLd({
            name: "Sprint TIU 60 Detik CPNS 2026",
            description:
              "Uji refleks 3 detik per soal TIU CPNS 2026 (pecahan kilat, E-J-O-T-Y, perbandingan X vs Y, silogisme) gratis tanpa login lengkap dengan kartu skor.",
            path: "/sprint-tiu",
            category: "EducationalApplication",
          }),
          buildBreadcrumbJsonLd([
            { name: "Beranda", path: "/" },
            { name: "Sprint TIU 60 Detik", path: "/sprint-tiu" },
          ]),
          buildFaqJsonLd(SPRINT_TIU_FAQS),
        ]}
      />
      <LandingNavbar isLoggedIn={false} isAdmin={false} />
      <main id="main-content">
        <section className="bg-[#FCFBF8] dark:bg-[#101514] border-b border-[#E5E3DB] dark:border-[#25302C]">
          <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-7 sm:py-10">
            <div className="max-w-3xl space-y-2.5">
              <p className="text-xs font-semibold text-[#0F6855] dark:text-[#6EE0CC]">
                Gratis tanpa login • Terinspirasi Seri Bedah TIU Bareng Mimin
              </p>
              <h1 className="font-editorial text-3xl sm:text-[42px] font-bold tracking-[-0.02em] leading-[1.12]">
                Sprint TIU 60 Detik
              </h1>
              <p className="text-[15.5px] sm:text-base text-[#3B4A45] dark:text-[#B3C3BC] leading-[1.72] max-w-[60ch]">
                Coba seberapa cepat kamu menjawab soal pecahan kilat, E-J-O-T-Y, perbandingan X vs Y,
                dan silogisme dalam 1 menit, lalu unduh kartu skormu untuk dibagikan.
              </p>
            </div>
          </div>
        </section>

        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-7 sm:py-10 space-y-12">
          <SprintTiuClient isLoggedIn={false} totalTiuBank={totalTiuBank} />

          <section className="max-w-5xl mx-auto pt-4 border-t border-[#E5E3DB] dark:border-[#25302C] space-y-8">
            <div className="space-y-2 max-w-3xl">
              <p className="text-xs font-semibold text-[#0F6855] dark:text-[#6EE0CC]">
                Strategi Menabung Waktu CAT
              </p>
              <h2 className="font-editorial text-2xl sm:text-3xl font-bold tracking-[-0.015em]">
                4 Kategori Refleks Cepat di Sprint TIU 60 Detik
              </h2>
              <p className="text-sm sm:text-[15px] text-[#3B4A45] dark:text-[#B3C3BC] leading-relaxed">
                Banyak peserta CPNS gagal menembus passing grade TIU 80 bukan karena tidak bisa
                menghitung, melainkan kehabisan waktu di hitungan dasar. Latihan sprint 1 menit ini
                melatih memori otot pada 4 pola yang hampir selalu muncul di setiap paket SKD.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="rounded-2xl bg-white dark:bg-[#131917] border border-[#E5E3DB] dark:border-[#25302C] p-5 space-y-1.5">
                <h3 className="text-sm font-bold text-[#101A17] dark:text-[#F2F7F4]">
                  Pecahan &amp; Persen Istimewa
                </h3>
                <p className="text-xs sm:text-sm text-[#3B4A45] dark:text-[#B3C3BC] leading-relaxed">
                  Konversi instan seperti 12,5% = 1/8, 16,67% = 1/6, dan 37,5% = 3/8 memangkas waktu
                  hitung numerik hingga 80 persen.
                </p>
              </div>
              <div className="rounded-2xl bg-white dark:bg-[#131917] border border-[#E5E3DB] dark:border-[#25302C] p-5 space-y-1.5">
                <h3 className="text-sm font-bold text-[#101A17] dark:text-[#F2F7F4]">
                  Huruf Jangkar E-J-O-T-Y
                </h3>
                <p className="text-xs sm:text-sm text-[#3B4A45] dark:text-[#B3C3BC] leading-relaxed">
                  Mengubah deret huruf menjadi selisih bilangan secara cepat tanpa harus menuliskan
                  ulang 26 huruf di kertas buram.
                </p>
              </div>
              <div className="rounded-2xl bg-white dark:bg-[#131917] border border-[#E5E3DB] dark:border-[#25302C] p-5 space-y-1.5">
                <h3 className="text-sm font-bold text-[#101A17] dark:text-[#F2F7F4]">
                  Perbandingan Kuantitatif X vs Y
                </h3>
                <p className="text-xs sm:text-sm text-[#3B4A45] dark:text-[#B3C3BC] leading-relaxed">
                  Melatih estimasi besaran dua ekspresi matematika tanpa menghitung hasil akhir
                  secara penuh sampai koma terakhir.
                </p>
              </div>
              <div className="rounded-2xl bg-white dark:bg-[#131917] border border-[#E5E3DB] dark:border-[#25302C] p-5 space-y-1.5">
                <h3 className="text-sm font-bold text-[#101A17] dark:text-[#F2F7F4]">
                  Silogisme &amp; Negasi Kilat
                </h3>
                <p className="text-xs sm:text-sm text-[#3B4A45] dark:text-[#B3C3BC] leading-relaxed">
                  Menarik kesimpulan sah dari premis semua/sebagian dengan cepat. Pelajari rumusnya
                  secara lengkap di{" "}
                  <Link href="/trik-tiu" className="text-[#0F6855] dark:text-[#6EE0CC] font-semibold hover:underline">
                    Trik Cepat TIU
                  </Link>{" "}
                  dan{" "}
                  <Link href="/diagnostik" className="text-[#0F6855] dark:text-[#6EE0CC] font-semibold hover:underline">
                    Tes Diagnostik SKD
                  </Link>
                  .
                </p>
              </div>
            </div>

            <div className="space-y-4">
              <h2 className="font-editorial text-xl sm:text-2xl font-bold">
                Pertanyaan Umum Sprint TIU 60 Detik
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {SPRINT_TIU_FAQS.map((faq) => (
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
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
