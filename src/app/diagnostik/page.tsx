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
import { DiagnostikClient } from "./DiagnostikClient";

export const dynamic = "force-dynamic";

const DIAGNOSTIK_FAQS = [
  {
    question: "Berapa nilai ambang batas (passing grade) SKD CPNS 2026 jalur umum?",
    answer:
      "Mengacu pada standar KepmenPANRB untuk formasi umum SKD CPNS, ambang batas kelulusan adalah TWK minimal 65 (dari 30 soal), TIU minimal 80 (dari 35 soal), dan TKP minimal 166 (dari 45 soal) dengan total 110 soal dalam waktu 100 menit.",
  },
  {
    question: "Bagaimana cara kerja proyeksi skor dari 15 soal tes diagnostik ini?",
    answer:
      "Setiap subtes pada tes diagnostik terdiri dari 5 soal acak (5 TWK, 5 TIU, 5 TKP) yang diambil langsung dari bank soal SKD CPNSbisa. Skor yang kamu peroleh di tiap subtes diproyeksikan secara proporsional ke skala penuh 110 soal (TWK x6, TIU x7, TKP x9) untuk memetakan subtes yang masih rawan di bawah ambang batas.",
  },
  {
    question: "Apa langkah belajar terbaik setelah menyelesaikan tes diagnostik 10 menit?",
    answer:
      "Prioritaskan subtes yang proyeksinya masih di bawah passing grade. Pelajari rangkuman materi pada halaman Kisi-kisi, latih kecepatan hitung di Sprint TIU atau Matriks 3x3 bila TIU lemah, lalu uji ketahanan fokus pada Tryout SKD penuh 110 soal.",
  },
];

export const metadata: Metadata = buildPublicMetadata({
  path: "/diagnostik",
  title: "Tes Diagnostik SKD CPNS 2026 (Tanpa Login)",
  description:
    "Ukur kesiapan SKD CPNS 2026 lewat 15 soal acak (TWK, TIU, TKP) dalam 10 menit tanpa login. Lihat proyeksi passing grade BKN dan topik terlemahmu.",
});

export default async function DiagnostikPage() {
  const [user, totalPublishedSkd] = await Promise.all([
    getSessionUser(),
    prisma.question.count({
      where: {
        package: { isPublished: true, type: { not: "SKD" } },
        topic: { subtest: { code: { in: ["TWK", "TIU", "TKP"] } } },
      },
    }),
  ]);

  if (user) {
    return (
      <AppShell user={user} mode="member" title="Tes Diagnostik 10 Menit">
        <div className="max-w-5xl space-y-6">
          <section className="rounded-2xl bg-[#EBF3EF] dark:bg-[#172420] border border-[#CADED5] dark:border-[#28443C] p-5 sm:p-6 space-y-1.5">
            <p className="text-xs font-semibold text-[#0F6855] dark:text-[#6EE0CC]">
              15 Soal Acak • 5 TWK, 5 TIU, 5 TKP • Penilaian Instan
            </p>
            <h1 className="font-editorial text-2xl sm:text-3xl font-bold text-[#101A17] dark:text-[#F2F7F4]">
              Tes Diagnostik Cepat 10 Menit
            </h1>
            <p className="text-sm text-[#3B4A45] dark:text-[#B3C3BC] max-w-2xl">
              Cek cepat subtes yang paling rawan di bawah passing grade sebelum mengambil simulasi
              CAT 110 soal penuh.
            </p>
          </section>
          <DiagnostikClient isLoggedIn={true} totalPublishedSkd={totalPublishedSkd} />
        </div>
      </AppShell>
    );
  }

  return (
    <div className="min-h-screen bg-[#FAF9F5] dark:bg-[#0C100F] text-[#101A17] dark:text-[#F2F7F4]">
      <JsonLd
        data={[
          buildWebAppJsonLd({
            name: "Tes Diagnostik SKD CPNS 2026 (10 Menit)",
            description:
              "Ukur kesiapan SKD CPNS 2026 lewat 15 soal acak (5 TWK, 5 TIU, 5 TKP) dalam 10 menit tanpa login lengkap dengan proyeksi passing grade BKN dan daftar topik terlemah.",
            path: "/diagnostik",
            category: "EducationalApplication",
          }),
          buildBreadcrumbJsonLd([
            { name: "Beranda", path: "/" },
            { name: "Tes Diagnostik 10 Menit", path: "/diagnostik" },
          ]),
          buildFaqJsonLd(DIAGNOSTIK_FAQS),
        ]}
      />
      <LandingNavbar isLoggedIn={false} isAdmin={false} />
      <main id="main-content">
        <section className="bg-[#FCFBF8] dark:bg-[#101514] border-b border-[#E5E3DB] dark:border-[#25302C]">
          <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-7 sm:py-10">
            <div className="max-w-3xl space-y-2.5">
              <p className="text-xs font-semibold text-[#0F6855] dark:text-[#6EE0CC]">
                Gratis tanpa login • 15 Soal Real Bank SKD CPNSbisa
              </p>
              <h1 className="font-editorial text-3xl sm:text-[42px] font-bold tracking-[-0.02em] leading-[1.12]">
                Tes Diagnostik SKD 10 Menit
              </h1>
              <p className="text-[15.5px] sm:text-base text-[#3B4A45] dark:text-[#B3C3BC] leading-[1.72] max-w-[60ch]">
                Belum sempat ikut tryout 110 menit? Kerjakan 15 soal campuran TWK, TIU, dan TKP ini
                untuk melihat proyeksi passing grade BKN serta topik yang wajib kamu kejar.
              </p>
            </div>
          </div>
        </section>

        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-7 sm:py-10 space-y-12">
          <DiagnostikClient isLoggedIn={false} totalPublishedSkd={totalPublishedSkd} />

          <section className="max-w-5xl mx-auto pt-4 border-t border-[#E5E3DB] dark:border-[#25302C] space-y-8">
            <div className="space-y-2 max-w-3xl">
              <p className="text-xs font-semibold text-[#0F6855] dark:text-[#6EE0CC]">
                Panduan Membaca Hasil
              </p>
              <h2 className="font-editorial text-2xl sm:text-3xl font-bold tracking-[-0.015em]">
                Cara Membaca Proyeksi Skor SKD CPNS 2026
              </h2>
              <p className="text-sm sm:text-[15px] text-[#3B4A45] dark:text-[#B3C3BC] leading-relaxed">
                Tes diagnostik 10 menit dirancang sebagai pemetaan awal sebelum kamu masuk ke
                simulasi CAT 110 soal. Fokus utamanya adalah mendeteksi lebih dini subtes mana yang
                berisiko menggugurkan ambang batas BKN.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="rounded-2xl bg-white dark:bg-[#131917] border border-[#E5E3DB] dark:border-[#25302C] p-5 space-y-2">
                <p className="text-xs font-bold text-[#0F6855] dark:text-[#6EE0CC]">
                  TWK • Passing Grade 65
                </p>
                <h3 className="font-editorial text-lg font-bold">
                  Wawasan Kebangsaan &amp; Penalaran
                </h3>
                <p className="text-sm text-[#3B4A45] dark:text-[#B3C3BC] leading-relaxed">
                  Soal TWK CPNS modern berfokus pada penerapan integritas, pilar negara, bela
                  negara, dan bahasa Indonesia dalam studi kasus nyata, bukan sekadar hafalan pasal.
                </p>
              </div>
              <div className="rounded-2xl bg-white dark:bg-[#131917] border border-[#E5E3DB] dark:border-[#25302C] p-5 space-y-2">
                <p className="text-xs font-bold text-[#0F6855] dark:text-[#6EE0CC]">
                  TIU • Passing Grade 80
                </p>
                <h3 className="font-editorial text-lg font-bold">
                  Verbal, Numerik &amp; Figural Matriks
                </h3>
                <p className="text-sm text-[#3B4A45] dark:text-[#B3C3BC] leading-relaxed">
                  Kecepatan dan ketelitian menentukan skor TIU. Jika proyeksi masih di bawah 80,
                  asah refleks lewat{" "}
                  <Link href="/sprint-tiu" className="text-[#0F6855] dark:text-[#6EE0CC] font-semibold hover:underline">
                    Sprint TIU 60 Detik
                  </Link>{" "}
                  dan{" "}
                  <Link href="/latihan-matriks" className="text-[#0F6855] dark:text-[#6EE0CC] font-semibold hover:underline">
                    Latihan Matriks 3x3
                  </Link>
                  .
                </p>
              </div>
              <div className="rounded-2xl bg-white dark:bg-[#131917] border border-[#E5E3DB] dark:border-[#25302C] p-5 space-y-2">
                <p className="text-xs font-bold text-[#0F6855] dark:text-[#6EE0CC]">
                  TKP • Passing Grade 166
                </p>
                <h3 className="font-editorial text-lg font-bold">
                  Karakteristik Pribadi (Skala 1 sampai 5)
                </h3>
                <p className="text-sm text-[#3B4A45] dark:text-[#B3C3BC] leading-relaxed">
                  Tidak ada nilai 0 di TKP, tetapi memilih opsi bernilai 3 atau 4 terlalu sering
                  membuat total skor tertinggal. Pelajari pola jawaban skor 5 di{" "}
                  <Link href="/kisi-kisi" className="text-[#0F6855] dark:text-[#6EE0CC] font-semibold hover:underline">
                    68 Modul Kisi-kisi Resmi
                  </Link>
                  .
                </p>
              </div>
            </div>

            <div className="space-y-4">
              <h2 className="font-editorial text-xl sm:text-2xl font-bold">
                Pertanyaan Umum Tes Diagnostik SKD
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {DIAGNOSTIK_FAQS.map((faq) => (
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
