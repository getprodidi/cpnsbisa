import React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import { buildPublicMetadata } from "@/lib/seo-meta";
import { getSessionUser } from "@/lib/auth";
import { AppShell } from "@/components/AppShell";
import { LandingNavbar } from "@/components/LandingNavbar";
import { SiteFooter } from "@/components/SiteFooter";
import { JsonLd, buildBreadcrumbJsonLd, buildFaqJsonLd, buildWebAppJsonLd } from "@/components/JsonLd";
import { LatihanMatriksClient } from "./LatihanMatriksClient";

export const dynamic = "force-dynamic";

const MATRIKS_FAQS = [
  {
    question: "Apakah Penalaran Matriks 3x3 masuk dalam kisi-kisi TIU CPNS 2026?",
    answer:
      "Ya. Penalaran figural berbasis matriks 3x3 menguji kemampuan melihat pola serial, ketidaksamaan, dan transformasi bentuk secara baris maupun kolom sesuai pengembangan kisi-kisi TIU figural CPNS terbaru.",
  },
  {
    question: "Pola apa saja yang paling sering keluar pada soal matriks figural 3x3?",
    answer:
      "Enam pola utama yang wajib dikuasai meliputi rotasi progresif searah atau berlawanan jarum jam, distribusi Latin (setiap bentuk dan warna muncul sekali per baris dan kolom), aritmetika penambahan atau pengurangan elemen, operasi logika XOR garis, pergeseran posisi pada grid, serta kombinasi 2 aturan sekaligus.",
  },
  {
    question: "Berapa target waktu ideal mengerjakan 1 soal matriks figural di ujian CAT BKN?",
    answer:
      "Target idealnya adalah 35 sampai 50 detik per soal. Cek terlebih dahulu perubahan baris pertama ke baris kedua untuk menemukan satu atribut paling jelas (bentuk, arah rotasi, atau jumlah elemen), lalu eliminasi opsi jawaban yang tidak cocok sebelum memeriksa atribut kedua.",
  },
];

export const metadata: Metadata = buildPublicMetadata({
  path: "/latihan-matriks",
  title: "Latihan Matriks Figural 3x3 TIU CPNS 2026",
  description:
    "Simulator generator soal Penalaran Matriks 3x3 TIU CPNS 2026 (rotasi, distribusi Latin, XOR garis, pergeseran grid & HOTS 2 aturan) gratis tanpa login.",
});

export default async function LatihanMatriksPage() {
  const user = await getSessionUser();

  if (user) {
    return (
      <AppShell user={user} mode="member" title="Latihan Matriks 3x3">
        <div className="max-w-5xl space-y-6">
          <section className="rounded-2xl bg-[#EBF3EF] dark:bg-[#172420] border border-[#CADED5] dark:border-[#28443C] p-5 sm:p-6 space-y-1.5">
            <p className="text-xs font-semibold text-[#0F6855] dark:text-[#6EE0CC]">
              Kisi-Kisi Baru TIU KepmenPANRB 674/2026 • Generator Prosedural Tanpa Batas
            </p>
            <h1 className="font-editorial text-2xl sm:text-3xl font-bold tracking-[-0.015em] text-[#101A17] dark:text-[#F2F7F4]">
              Simulator Penalaran Matriks 3x3
            </h1>
            <p className="text-sm text-[#3B4A45] dark:text-[#B3C3BC] max-w-2xl">
              Latih kepekaan pola visual dari 6 keluarga aturan resmi (rotasi, distribusi Latin,
              aritmetika elemen, XOR garis, geser grid, dan kombinasi 2 aturan) dengan sorotan langkah
              pembahasan otomatis.
            </p>
          </section>
          <LatihanMatriksClient isLoggedIn={true} />
        </div>
      </AppShell>
    );
  }

  return (
    <div className="min-h-screen bg-[#FAF9F5] dark:bg-[#0C100F] text-[#101A17] dark:text-[#F2F7F4]">
      <JsonLd
        data={[
          buildWebAppJsonLd({
            name: "Generator Latihan Matriks Figural 3x3 TIU CPNS 2026",
            description:
              "Simulator soal Penalaran Matriks 3x3 tanpa batas sesuai kisi-kisi TIU KepmenPANRB 674/2026 lengkap dengan 6 keluarga pola logika dan pembahasan otomatis.",
            path: "/latihan-matriks",
            category: "EducationalApplication",
          }),
          buildBreadcrumbJsonLd([
            { name: "Beranda", path: "/" },
            { name: "Latihan Matriks 3x3", path: "/latihan-matriks" },
          ]),
          buildFaqJsonLd(MATRIKS_FAQS),
        ]}
      />
      <LandingNavbar isLoggedIn={false} isAdmin={false} />
      <main id="main-content">
        <section className="bg-[#FCFBF8] dark:bg-[#101514] border-b border-[#E5E3DB] dark:border-[#25302C]">
          <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-7 sm:py-10">
            <div className="max-w-3xl space-y-2.5">
              <p className="text-xs font-semibold text-[#0F6855] dark:text-[#6EE0CC]">
                Gratis tanpa login • Subtes Baru TIU Figural KepmenPANRB 674/2026
              </p>
              <h1 className="font-editorial text-3xl sm:text-4xl font-bold tracking-[-0.02em] text-[#101A17] dark:text-[#F2F7F4]">
                Generator Latihan Matriks Figural 3x3
              </h1>
              <p className="text-sm sm:text-base text-[#3B4A45] dark:text-[#B3C3BC] leading-relaxed">
                Ribuan variasi soal Penalaran Matriks 3x3 siap pakai dengan 6 keluarga pola logika
                dan pembahasan interaktif per baris &amp; kolom.
              </p>
            </div>
          </div>
        </section>

        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-7 sm:py-9 space-y-12">
          <LatihanMatriksClient isLoggedIn={false} />

          <section className="max-w-5xl mx-auto pt-4 border-t border-[#E5E3DB] dark:border-[#25302C] space-y-8">
            <div className="space-y-2 max-w-3xl">
              <p className="text-xs font-semibold text-[#0F6855] dark:text-[#6EE0CC]">
                Peta Pola Figural TIU
              </p>
              <h2 className="font-editorial text-2xl sm:text-3xl font-bold tracking-[-0.015em]">
                6 Keluarga Pola Wajib Matriks Figural 3x3
              </h2>
              <p className="text-sm sm:text-[15px] text-[#3B4A45] dark:text-[#B3C3BC] leading-relaxed">
                Daripada menebak gambar secara acak, pecah matriks 3x3 menjadi pemeriksaan per baris
                (kiri ke kanan) dan per kolom (atas ke bawah). Hampir seluruh soal figural HOTS
                dibangun dari kombinasi 6 aturan dasar berikut.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              <div className="rounded-2xl bg-white dark:bg-[#131917] border border-[#E5E3DB] dark:border-[#25302C] p-5 space-y-1.5">
                <h3 className="text-sm font-bold text-[#101A17] dark:text-[#F2F7F4]">
                  1. Rotasi Progresif
                </h3>
                <p className="text-xs sm:text-sm text-[#3B4A45] dark:text-[#B3C3BC] leading-relaxed">
                  Objek berputar tetap 45 atau 90 derajat setiap berpindah satu sel. Perhatikan titik
                  jangkar atau panah penunjuk arah agar tidak tertukar antara rotasi dan pencerminan.
                </p>
              </div>
              <div className="rounded-2xl bg-white dark:bg-[#131917] border border-[#E5E3DB] dark:border-[#25302C] p-5 space-y-1.5">
                <h3 className="text-sm font-bold text-[#101A17] dark:text-[#F2F7F4]">
                  2. Distribusi Latin (Unik per Baris)
                </h3>
                <p className="text-xs sm:text-sm text-[#3B4A45] dark:text-[#B3C3BC] leading-relaxed">
                  Tiga variasi bentuk, ukuran, atau arsiran muncul tepat satu kali di setiap baris
                  dan kolom. Cukup temukan satu elemen yang belum hadir di baris ketiga.
                </p>
              </div>
              <div className="rounded-2xl bg-white dark:bg-[#131917] border border-[#E5E3DB] dark:border-[#25302C] p-5 space-y-1.5">
                <h3 className="text-sm font-bold text-[#101A17] dark:text-[#F2F7F4]">
                  3. Aritmetika Jumlah Elemen
                </h3>
                <p className="text-xs sm:text-sm text-[#3B4A45] dark:text-[#B3C3BC] leading-relaxed">
                  Jumlah titik, sisi bangun, atau garis pada sel ketiga merupakan penjumlahan atau
                  selisih dari sel pertama dan sel kedua pada baris yang sama.
                </p>
              </div>
              <div className="rounded-2xl bg-white dark:bg-[#131917] border border-[#E5E3DB] dark:border-[#25302C] p-5 space-y-1.5">
                <h3 className="text-sm font-bold text-[#101A17] dark:text-[#F2F7F4]">
                  4. Operasi XOR Garis &amp; Bentuk
                </h3>
                <p className="text-xs sm:text-sm text-[#3B4A45] dark:text-[#B3C3BC] leading-relaxed">
                  Saat sel 1 dan sel 2 ditumpuk, segmen yang bertumpuk saling menghilangkan dan
                  hanya segmen unik yang tersisa di sel 3.
                </p>
              </div>
              <div className="rounded-2xl bg-white dark:bg-[#131917] border border-[#E5E3DB] dark:border-[#25302C] p-5 space-y-1.5">
                <h3 className="text-sm font-bold text-[#101A17] dark:text-[#F2F7F4]">
                  5. Pergeseran Posisi Grid
                </h3>
                <p className="text-xs sm:text-sm text-[#3B4A45] dark:text-[#B3C3BC] leading-relaxed">
                  Titik atau simbol bergerak menyusuri tepi kotak atau diagonal dengan langkah tetap.
                  Lacak lintasan tiap simbol secara terpisah.
                </p>
              </div>
              <div className="rounded-2xl bg-white dark:bg-[#131917] border border-[#E5E3DB] dark:border-[#25302C] p-5 space-y-1.5">
                <h3 className="text-sm font-bold text-[#101A17] dark:text-[#F2F7F4]">
                  6. Kombinasi 2 Aturan (HOTS)
                </h3>
                <p className="text-xs sm:text-sm text-[#3B4A45] dark:text-[#B3C3BC] leading-relaxed">
                  Menggabungkan dua pola sekaligus, misalnya rotasi bentuk luar dan distribusi warna
                  inti. Asah juga kecepatan logika di{" "}
                  <Link href="/bedah-tiu" className="text-[#0F6855] dark:text-[#6EE0CC] font-semibold hover:underline">
                    Bedah TIU
                  </Link>{" "}
                  dan{" "}
                  <Link href="/trik-tiu" className="text-[#0F6855] dark:text-[#6EE0CC] font-semibold hover:underline">
                    Trik Cepat TIU
                  </Link>
                  .
                </p>
              </div>
            </div>

            <div className="space-y-4">
              <h2 className="font-editorial text-xl sm:text-2xl font-bold">
                Pertanyaan Umum Latihan Matriks 3x3
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {MATRIKS_FAQS.map((faq) => (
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
