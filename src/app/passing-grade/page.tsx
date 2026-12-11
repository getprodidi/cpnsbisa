import React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import { buildPublicMetadata } from "@/lib/seo-meta";
import { getSessionUser } from "@/lib/auth";
import { AppShell } from "@/components/AppShell";
import { LandingNavbar } from "@/components/LandingNavbar";
import { SiteFooter } from "@/components/SiteFooter";
import { GoogleOneClickBanner } from "@/components/GoogleOneClickBanner";
import {
  JsonLd,
  buildBreadcrumbJsonLd,
  buildFaqJsonLd,
  buildWebAppJsonLd,
} from "@/components/JsonLd";
import { PassingGradeCalculatorClient } from "./PassingGradeCalculatorClient";

export const dynamic = "force-dynamic";

export const metadata: Metadata = buildPublicMetadata({
  path: "/passing-grade",
  title: "Passing Grade CPNS 2026 & Kalkulator SKD Resmi",
  description:
    "Tabel lengkap passing grade SKD CPNS 2026 semua jalur (Umum, Cumlaude, Diaspora, Disabilitas, Papua, Daerah Tertinggal) + kalkulator cek lolos dan strategi ranking 3x formasi.",
});

const PASSING_GRADE_TABLE = [
  {
    jalur: "Formasi Umum & Putra/Putri Kalimantan",
    twk: "65",
    tiu: "80",
    tkp: "166",
    kumulatif: "311 (wajib lulus 3 subtes)",
    waktu: "100 Menit",
  },
  {
    jalur: "Lulusan Terbaik (Cumlaude)",
    twk: "-",
    tiu: "85",
    tkp: "-",
    kumulatif: "311",
    waktu: "100 Menit",
  },
  {
    jalur: "Diaspora",
    twk: "-",
    tiu: "85",
    tkp: "-",
    kumulatif: "311",
    waktu: "100 Menit",
  },
  {
    jalur: "Penyandang Disabilitas",
    twk: "-",
    tiu: "60",
    tkp: "-",
    kumulatif: "286",
    waktu: "100 / 130 Menit*",
  },
  {
    jalur: "Putra/Putri Papua",
    twk: "-",
    tiu: "60",
    tkp: "-",
    kumulatif: "286",
    waktu: "100 Menit",
  },
  {
    jalur: "Putra/Putri Daerah Tertinggal",
    twk: "-",
    tiu: "60",
    tkp: "-",
    kumulatif: "286",
    waktu: "100 Menit",
  },
] as const;

const SUBTEST_BREAKDOWN = [
  {
    code: "TWK",
    name: "Tes Wawasan Kebangsaan",
    count: "30 soal",
    scoring: "Benar +5, Salah/Kosong 0",
    maxScore: "150",
    pgUmum: "65 (min. 13 benar)",
    timePlan: "20 menit",
    href: "/contoh-soal/twk",
  },
  {
    code: "TIU",
    name: "Tes Intelegensia Umum",
    count: "35 soal",
    scoring: "Benar +5, Salah/Kosong 0",
    maxScore: "175",
    pgUmum: "80 (min. 16 benar)",
    timePlan: "40 menit",
    href: "/contoh-soal/tiu",
  },
  {
    code: "TKP",
    name: "Tes Karakteristik Pribadi",
    count: "45 soal",
    scoring: "Skala 1 s.d. 5, Kosong 0",
    maxScore: "225",
    pgUmum: "166 (rata-rata 3,69/soal)",
    timePlan: "35 menit",
    href: "/contoh-soal/tkp",
  },
] as const;

const PASSING_GRADE_FAQS = [
  {
    question: "Berapa passing grade SKD CPNS 2026 untuk jalur umum?",
    answer:
      "Untuk jalur umum, nilai ambang batas SKD CPNS adalah TWK minimal 65, TIU minimal 80, dan TKP minimal 166 dari total 110 soal (skor maksimal 550) dalam durasi pengerjaan 100 menit.",
  },
  {
    question: "Apakah lulus passing grade SKD otomatis lolos ke tahap SKB?",
    answer:
      "Tidak otomatis. Peserta yang memenuhi nilai ambang batas akan diperingkatkan kembali dan hanya peringkat teratas sebanyak maksimal 3 kali jumlah kebutuhan formasi (aturan 3x formasi) yang berhak lanjut ke tahap SKB.",
  },
  {
    question: "Berapa skor aman SKD agar bisa tembus perangkingan 3x formasi di instansi pusat?",
    answer:
      "Di instansi pusat populer seperti Kemenkeu, BPK, Kejaksaan, dan Kemenkum, skor aman biasanya berada di kisaran 395 sampai 430+. Untuk formasi dengan rasio pelamar lebih longgar, skor 365 sampai 390 sering kali sudah kompetitif.",
  },
  {
    question: "Apakah ada sistem pengurangan nilai (minus) jika jawaban salah di CAT BKN?",
    answer:
      "Tidak ada pengurangan nilai. Pada TWK dan TIU, jawaban benar bernilai 5 dan salah atau tidak dijawab bernilai 0. Pada TKP, setiap pilihan bernilai 1 sampai 5 dan tidak dijawab bernilai 0, sehingga peserta wajib mengisi seluruh 110 soal.",
  },
  {
    question: "Bagaimana perbedaan bobot nilai SKD dan SKB pada penentuan kelulusan akhir CPNS?",
    answer:
      "Nilai akhir kelulusan CPNS dihitung dari integrasi 40% nilai SKD dan 60% nilai SKB. Karena bobot SKB lebih besar, peserta tetap perlu menguasai materi bidang jabatan selain mengamankan skor SKD tinggi.",
  },
];

function PassingGradeBody({ isLoggedIn }: { isLoggedIn: boolean }) {
  return (
    <div className="space-y-8">
      <PassingGradeCalculatorClient />

      {/* Table 1: All 6 Jalur Passing Grade */}
      <section
        aria-labelledby="table-jalur-heading"
        className="rounded-2xl bg-white dark:bg-[#131917] border border-[#E5E3DB] dark:border-[#25302C] p-5 sm:p-7 space-y-4"
      >
        <div className="space-y-1">
          <p className="text-xs font-semibold text-[#0F6855] dark:text-[#6EE0CC]">
            Standar Nilai Ambang Batas Resmi
          </p>
          <h2 id="table-jalur-heading" className="font-editorial text-2xl sm:text-[28px] font-bold">
            Tabel Passing Grade SKD CPNS 2026 Semua Jalur
          </h2>
          <p className="text-sm text-[#3B4A45] dark:text-[#B3C3BC]">
            Perbandingan nilai ambang batas kelulusan SKD berdasarkan jenis kebutuhan formasi
            nasional.
          </p>
        </div>

        <div className="overflow-x-auto -mx-2 px-2">
          <table className="w-full min-w-[640px] text-left border-collapse text-sm">
            <thead>
              <tr className="border-b-2 border-[#E5E3DB] dark:border-[#25302C] text-xs uppercase tracking-wider text-[#525E59] dark:text-[#9FB2AA]">
                <th className="py-3 pr-4 font-bold">Jalur Kebutuhan</th>
                <th className="py-3 px-3 font-bold">TWK</th>
                <th className="py-3 px-3 font-bold">TIU</th>
                <th className="py-3 px-3 font-bold">TKP</th>
                <th className="py-3 px-3 font-bold">Kumulatif Min.</th>
                <th className="py-3 pl-3 font-bold">Durasi CAT</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#EFECE4] dark:divide-[#1E2824]">
              {PASSING_GRADE_TABLE.map((row) => (
                <tr key={row.jalur} className="hover:bg-[#FAF9F5] dark:hover:bg-[#17201D]">
                  <td className="py-3.5 pr-4 font-semibold text-[#101A17] dark:text-[#F2F7F4]">
                    {row.jalur}
                  </td>
                  <td className="py-3.5 px-3 font-bold tabular-nums">{row.twk}</td>
                  <td className="py-3.5 px-3 font-bold tabular-nums text-[#0F6855] dark:text-[#6EE0CC]">
                    {row.tiu}
                  </td>
                  <td className="py-3.5 px-3 font-bold tabular-nums">{row.tkp}</td>
                  <td className="py-3.5 px-3 font-bold tabular-nums">{row.kumulatif}</td>
                  <td className="py-3.5 pl-3 text-[#525E59] dark:text-[#9FB2AA] tabular-nums">
                    {row.waktu}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-[#525E59] dark:text-[#9FB2AA]">
          *Durasi 130 menit diberikan khusus bagi peserta penyandang disabilitas sensorik netra
          sesuai ketentuan pelaksanaan CAT BKN.
        </p>
      </section>

      {/* Section 2: Subtest Scoring & Time Allocation */}
      <section aria-labelledby="subtest-bobot-heading" className="space-y-4">
        <div className="space-y-1 max-w-3xl">
          <p className="text-xs font-semibold text-[#0F6855] dark:text-[#6EE0CC]">
            Komposisi 110 Soal &amp; Strategi 100 Menit
          </p>
          <h2 id="subtest-bobot-heading" className="font-editorial text-2xl sm:text-[28px] font-bold">
            Jumlah Soal, Bobot Nilai &amp; Pembagian Waktu CAT BKN
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {SUBTEST_BREAKDOWN.map((s) => (
            <div
              key={s.code}
              className="rounded-2xl bg-white dark:bg-[#131917] border border-[#E5E3DB] dark:border-[#25302C] p-5 flex flex-col justify-between gap-4"
            >
              <div className="space-y-2.5">
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center px-2.5 py-1 rounded-lg bg-[#EBF3EF] dark:bg-[#172420] text-[#0F6855] dark:text-[#6EE0CC] text-xs font-extrabold">
                    {s.code}
                  </span>
                  <span className="text-xs font-semibold text-[#525E59] dark:text-[#9FB2AA] tabular-nums">
                    Target: {s.timePlan}
                  </span>
                </div>
                <h3 className="font-editorial text-lg font-bold text-[#101A17] dark:text-[#F2F7F4]">
                  {s.name}
                </h3>
                <ul className="space-y-1 text-xs sm:text-sm text-[#3B4A45] dark:text-[#B3C3BC]">
                  <li>
                    Jumlah butir: <strong className="text-[#101A17] dark:text-[#F2F7F4]">{s.count}</strong>
                  </li>
                  <li>
                    Aturan bobot: <strong className="text-[#101A17] dark:text-[#F2F7F4]">{s.scoring}</strong>
                  </li>
                  <li>
                    Skor maksimal: <strong className="text-[#101A17] dark:text-[#F2F7F4]">{s.maxScore}</strong>
                  </li>
                  <li>
                    PG jalur umum: <strong className="text-[#0F6855] dark:text-[#6EE0CC]">{s.pgUmum}</strong>
                  </li>
                </ul>
              </div>
              <Link
                href={s.href}
                className="inline-flex items-center justify-center min-h-[42px] px-4 rounded-xl bg-[#FAF9F5] dark:bg-[#1B2320] border border-[#E5E3DB] dark:border-[#2A3733] hover:border-[#117560] text-xs font-bold text-[#0F6855] dark:text-[#6EE0CC] transition-colors"
              >
                Lihat Contoh Soal {s.code} + Pembahasan
              </Link>
            </div>
          ))}
        </div>
      </section>

      {/* Section 3: Passing Grade vs Perangkingan 3x Formasi */}
      <section
        aria-labelledby="ranking-3x-heading"
        className="rounded-2xl bg-[#EBF3EF] dark:bg-[#15221E] border border-[#C6DED4] dark:border-[#253C35] p-5 sm:p-7 space-y-4"
      >
        <h2 id="ranking-3x-heading" className="font-editorial text-2xl font-bold text-[#101A17] dark:text-[#F2F7F4]">
          Beda Lulus Passing Grade vs Lolos Perangkingan 3x Formasi
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-[#24322D] dark:text-[#D1DDD8] leading-relaxed">
          <div className="space-y-2">
            <h3 className="text-base font-bold text-[#101A17] dark:text-[#F2F7F4]">
              1. Mengapa Skor 311 Sering Belum Cukup?
            </h3>
            <p>
              Skor total 311 (65 + 80 + 166) hanyalah tiket minimum agar tidak langsung gugur. Jika
              sebuah jabatan membuka 5 kursi dan ada 200 peserta yang lulus ambang batas, panitia
              hanya meloloskan 15 peserta teratas (3 × 5 kursi) ke tahap SKB.
            </p>
          </div>
          <div className="space-y-2">
            <h3 className="text-base font-bold text-[#101A17] dark:text-[#F2F7F4]">
              2. Strategi Memilih Formasi &amp; Mengunci Skor Aman
            </h3>
            <p>
              Selain mengincar skor minimal 400+ lewat{" "}
              <Link href="/tryout-akbar" className="font-bold text-[#0F6855] dark:text-[#6EE0CC] underline">
                Tryout Akbar SKD
              </Link>{" "}
              dan{" "}
              <Link href="/kisi-kisi" className="font-bold text-[#0F6855] dark:text-[#6EE0CC] underline">
                48 Modul Kisi-kisi
              </Link>
              , pelamar cerdas membandingkan rasio persaingan di{" "}
              <Link href="/formasi-sepi" className="font-bold text-[#0F6855] dark:text-[#6EE0CC] underline">
                Radar Formasi Sepi
              </Link>{" "}
              dan{" "}
              <Link href="/peluang-jurusan" className="font-bold text-[#0F6855] dark:text-[#6EE0CC] underline">
                Peluang Jurusan
              </Link>
              .
            </p>
          </div>
        </div>
      </section>

      {/* Section 4: Visible FAQs matching FAQPage JSON-LD */}
      <section aria-labelledby="faq-pg-heading" className="space-y-4">
        <h2 id="faq-pg-heading" className="font-editorial text-2xl font-bold">
          Pertanyaan Umum Passing Grade CPNS 2026
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {PASSING_GRADE_FAQS.map((faq) => (
            <div
              key={faq.question}
              className="rounded-2xl bg-white dark:bg-[#131917] border border-[#E5E3DB] dark:border-[#25302C] p-5 space-y-2"
            >
              <h3 className="text-sm sm:text-base font-bold text-[#101A17] dark:text-[#F2F7F4] leading-snug">
                {faq.question}
              </h3>
              <p className="text-xs sm:text-sm text-[#3B4A45] dark:text-[#B3C3BC] leading-relaxed">
                {faq.answer}
              </p>
            </div>
          ))}
        </div>
      </section>

      {!isLoggedIn && (
        <GoogleOneClickBanner
          nextPath="/tryouts/skd"
          title="Sudah tahu target skor amanmu? Uji di Simulasi CAT 110 Soal Gratis"
          description="Daftar 1 klik dengan Google untuk langsung mengakses paket Tryout SKD ber-timer 100 menit, analisis topik terlemah, dan leaderboard nasional."
        />
      )}
    </div>
  );
}

export default async function PassingGradePage() {
  const user = await getSessionUser();

  if (user) {
    return (
      <AppShell user={user} mode="member" title="Passing Grade CPNS 2026">
        <div className="max-w-5xl space-y-6">
          <section className="rounded-2xl bg-[#EBF3EF] dark:bg-[#172420] border border-[#CADED5] dark:border-[#28443C] p-5 sm:p-6 space-y-1.5">
            <p className="text-xs font-semibold text-[#0F6855] dark:text-[#6EE0CC]">
              Panduan Nilai Ambang Batas SKD • Semua Jalur Formasi
            </p>
            <h1 className="font-editorial text-2xl sm:text-3xl font-bold text-[#101A17] dark:text-[#F2F7F4]">
              Passing Grade CPNS 2026 &amp; Kalkulator SKD
            </h1>
            <p className="text-sm text-[#3B4A45] dark:text-[#B3C3BC] max-w-2xl">
              Cek syarat kelulusan SKD untuk 6 jalur kebutuhan serta estimasi skor aman agar masuk
              perangkingan 3x formasi.
            </p>
          </section>
          <PassingGradeBody isLoggedIn={true} />
        </div>
      </AppShell>
    );
  }

  return (
    <div className="min-h-screen bg-[#FAF9F5] dark:bg-[#0C100F] text-[#101A17] dark:text-[#F2F7F4]">
      <JsonLd
        data={[
          buildWebAppJsonLd({
            name: "Kalkulator & Tabel Passing Grade CPNS 2026",
            description:
              "Tabel nilai ambang batas SKD CPNS 2026 semua jalur (Umum, Cumlaude, Diaspora, Disabilitas, Papua, Daerah Tertinggal) beserta simulasi cek lulus dan batas aman ranking 3x formasi.",
            path: "/passing-grade",
            category: "EducationalApplication",
          }),
          buildBreadcrumbJsonLd([
            { name: "Beranda", path: "/" },
            { name: "Passing Grade CPNS 2026", path: "/passing-grade" },
          ]),
          buildFaqJsonLd(PASSING_GRADE_FAQS),
        ]}
      />
      <LandingNavbar isLoggedIn={false} isAdmin={false} />
      <main id="main-content">
        <section className="bg-[#FCFBF8] dark:bg-[#101514] border-b border-[#E5E3DB] dark:border-[#25302C]">
          <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
            <div className="max-w-3xl space-y-2.5">
              <p className="text-xs font-semibold text-[#0F6855] dark:text-[#6EE0CC]">
                Referensi SKD CAT BKN • Gratis Tanpa Login
              </p>
              <h1 className="font-editorial text-3xl sm:text-[42px] font-bold tracking-[-0.02em] leading-[1.12]">
                Passing Grade CPNS 2026 &amp; Kalkulator SKD
              </h1>
              <p className="text-[15.5px] sm:text-base text-[#3B4A45] dark:text-[#B3C3BC] leading-[1.72] max-w-[62ch]">
                Cek nilai ambang batas resmi TWK (65), TIU (80), dan TKP (166) untuk jalur umum,
                cumlaude, disabilitas, diaspora, hingga daerah tertinggal sekaligus ukur seberapa
                aman skormu menembus perangkingan 3x formasi.
              </p>
            </div>
          </div>
        </section>

        <div className="max-w-[1180px] mx-auto px-4 sm:px-6 lg:px-8 py-7 pb-16">
          <PassingGradeBody isLoggedIn={false} />
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
