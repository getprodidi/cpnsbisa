import React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import { buildPublicMetadata } from "@/lib/seo-meta";
import { getSessionUser } from "@/lib/auth";
import { getCasnQuadrantData } from "@/lib/casn-formasi";
import { AppShell } from "@/components/AppShell";
import { LandingNavbar } from "@/components/LandingNavbar";
import { SscasnCountdownBar } from "@/components/SscasnCountdownBar";
import { SkdConversionStrip } from "@/components/SkdConversionStrip";
import { GoogleOneClickBanner } from "@/components/GoogleOneClickBanner";
import { SiteFooter } from "@/components/SiteFooter";
import { JsonLd, buildBreadcrumbJsonLd, buildFaqJsonLd, buildWebAppJsonLd } from "@/components/JsonLd";
import { KuadranEmasClient } from "./KuadranEmasClient";

export const dynamic = "force-dynamic";

export const metadata: Metadata = buildPublicMetadata({
  path: "/kuadran-emas",
  title: "Kuadran Emas CPNS 2026: Peta Gaji vs Rasio Pelamar",
  description:
    "Peta kuadran 2D interaktif 23 instansi CPNS 2026: temukan Zona Sweet Spot bergaji tinggi dengan rasio pelamar paling longgar berdasarkan data resmi BKN.",
});

const FAQS = [
  {
    question: "Bagaimana cara membaca Peta Kuadran Emas CPNS 2026?",
    answer:
      "Sumbu mendatar (X) memakai skala logaritmik rasio pelamar dibanding kuota kursi (semakin ke kiri semakin longgar), sedangkan sumbu vertikal (Y) menampilkan rata-rata batas atas gaji atau gaji tertinggi resmi BKN. Instansi di pojok kiri atas masuk Kuadran Emas karena punya estimasi gaji di atas median sekaligus persaingan lebih longgar.",
  },
  {
    question: "Mengapa instansi dengan pelamar paling banyak bisa tetap berada di sisi kiri (longgar)?",
    answer:
      "Karena tingkat persaingan ditentukan oleh rasio pelamar dibagi jumlah kursi kuota, bukan total pelamar mentah. Contohnya Kementerian Kehutanan memiliki pelamar terbanyak (188.965), tetapi membuka 70.000 kursi sehingga rasionya hanya 1 : 2,7, jauh lebih longgar dibanding BSSN (19.605 pelamar untuk 200 kursi atau 1 : 98).",
  },
  {
    question: "Apakah peta ini bisa difilter sesuai jurusan pendidikan saya?",
    answer:
      "Bisa. Ketik nama jurusanmu (misalnya S-1 Manajemen, S-1 Hukum, D-III Keperawatan, atau SMA/SMK) di kolom filter di atas peta. Instansi yang tidak membuka jurusanmu otomatis memudar, sementara kuota dan estimasi gaji menyesuaikan formasi yang cocok dengan jurusanmu.",
  },
];

export default async function KuadranEmasPage({
  searchParams,
}: {
  searchParams: Promise<{ jurusan?: string }>;
}) {
  const [user, sp] = await Promise.all([getSessionUser(), searchParams]);
  const initialJurusan = typeof sp.jurusan === "string" ? sp.jurusan.trim().slice(0, 100) : "";
  const initialData = await getCasnQuadrantData({ jurusan: initialJurusan });

  if (user) {
    return (
      <AppShell user={user} mode="member" title="Kuadran Emas CPNS 2026">
        <div className="space-y-5">
          <section className="rounded-2xl bg-[#EBF3EF] dark:bg-[#172420] border border-[#C6DED4] dark:border-[#2A423A] p-5 sm:p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div className="space-y-1.5">
              <p className="text-xs font-semibold text-[#0F6855] dark:text-[#7FD9C8]">
                Visualisasi Live BKN 2026 • 23 Kementerian &amp; Lembaga
              </p>
              <h1 className="font-editorial text-2xl sm:text-3xl font-bold tracking-[-0.015em] text-[#101A17] dark:text-[#F2F7F4]">
                Kuadran Emas CPNS 2026: Gaji Tinggi vs Rasio Longgar
              </h1>
              <p className="text-xs sm:text-sm text-[#3B4A45] dark:text-[#B3C3BC] max-w-2xl">
                Bandingkan posisi 23 instansi nasional dalam satu peta 2D. Filter jurusan dan skema
                SKB untuk menemukan sweet spot peluang terbaik sebelum submit SSCASN.
              </p>
            </div>
            <div className="flex flex-wrap gap-2 shrink-0">
              <Link
                href="/formasi-sepi"
                className="inline-flex items-center justify-center min-h-[44px] px-4 rounded-xl bg-white dark:bg-[#131917] border border-[#C6DED4] dark:border-[#25302C] text-xs font-semibold text-[#101A17] dark:text-[#F2F7F4] hover:border-[#117560]"
              >
                Radar Formasi Sepi
              </Link>
              <Link
                href="/statistik-formasi"
                className="inline-flex items-center justify-center min-h-[44px] px-4 rounded-xl bg-white dark:bg-[#131917] border border-[#C6DED4] dark:border-[#25302C] text-xs font-semibold text-[#101A17] dark:text-[#F2F7F4] hover:border-[#117560]"
              >
                Statistik &amp; Top Gaji
              </Link>
            </div>
          </section>

          <SscasnCountdownBar isLoggedIn={true} contextInstansi={user.targetInstansi || undefined} />
          <KuadranEmasClient initialData={initialData} />
          <SkdConversionStrip isLoggedIn={true} contextInstansi={user.targetInstansi || undefined} />
        </div>
      </AppShell>
    );
  }

  return (
    <div className="min-h-screen bg-[#FAF9F5] dark:bg-[#0C100F] text-[#101A17] dark:text-[#F2F7F4]">
      <JsonLd
        data={[
          buildWebAppJsonLd({
            name: "Kuadran Emas CPNS 2026: Peta Interaktif Gaji vs Rasio Pelamar",
            description:
              "Peta kuadran 2D interaktif memetakan 23 instansi CPNS 2026 berdasarkan rasio pelamar BKN dan estimasi penghasilan resmi lengkap dengan filter jurusan dan skema SKB.",
            path: "/kuadran-emas",
          }),
          buildBreadcrumbJsonLd([
            { name: "Beranda", path: "/" },
            { name: "Kuadran Emas CPNS 2026", path: "/kuadran-emas" },
          ]),
          buildFaqJsonLd(FAQS),
        ]}
      />
      <LandingNavbar isLoggedIn={false} isAdmin={false} />

      <section className="bg-[#FCFBF8] dark:bg-[#101514] border-b border-[#E5E3DB] dark:border-[#25302C]">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-7 sm:py-10">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
            <div className="max-w-3xl space-y-2.5">
              <p className="text-xs font-semibold text-[#0F6855] dark:text-[#6EE0CC]">
                Gratis tanpa login • Peta Strategi Live BKN 2026
              </p>
              <h1 className="font-editorial text-3xl sm:text-[42px] font-bold tracking-[-0.02em] leading-[1.12] text-[#101A17] dark:text-[#F2F7F4]">
                Kuadran Emas CPNS 2026: Gaji Tinggi vs Rasio Longgar
              </h1>
              <p className="text-[15px] sm:text-base text-[#3B4A45] dark:text-[#B3C3BC] leading-[1.7] max-w-[64ch]">
                Jangan tertipu angka total pelamar mentah. Lihat posisi 23 instansi nasional pada
                peta kuadran rasio persaingan vs estimasi gaji resmi BKN, lalu filter sesuai jurusan
                dan skema SKB pilihanmu.
              </p>
            </div>
            <div className="flex flex-wrap gap-2 shrink-0">
              <Link
                href="/formasi-sepi"
                className="inline-flex items-center justify-center min-h-[44px] px-4 rounded-xl bg-[#117560] hover:bg-[#0D5D4C] dark:bg-[#5EEAD4] dark:hover:bg-[#34D8C1] text-white dark:text-[#0C100F] text-xs sm:text-sm font-semibold transition-colors"
              >
                Radar Formasi Sepi
              </Link>
              <Link
                href="/statistik-formasi"
                className="inline-flex items-center justify-center min-h-[44px] px-4 rounded-xl bg-white hover:bg-[#F3F2EC] dark:bg-[#131917] dark:hover:bg-[#1B2320] text-[#101A17] dark:text-[#F2F7F4] text-xs sm:text-sm font-semibold border border-[#DDDAD0] dark:border-[#25302C] transition-colors"
              >
                Rekap 23 Instansi
              </Link>
            </div>
          </div>
        </div>
      </section>

      <main id="main-content" className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-6 pb-16 space-y-6">
        <SscasnCountdownBar isLoggedIn={false} />
        <KuadranEmasClient initialData={initialData} />

        <SkdConversionStrip
          isLoggedIn={false}
          contextLabel="Sudah nemu instansi di Kuadran Emas? Uji skor SKD 2026 sekarang"
        />

        <GoogleOneClickBanner
          nextPath="/onboarding"
          title="Kunci instansi Kuadran Emas pilihanmu & mulai latihan CAT gratis"
          description="Masuk 1 klik lewat Google untuk menyimpan target instansi di profil, cek checklist berkas SSCASN, dan akses 4.140+ soal SKD & SKB."
        />

        <section className="rounded-2xl bg-white dark:bg-[#131917] border border-[#E5E3DB] dark:border-[#25302C] p-5 sm:p-7 space-y-4">
          <h2 className="font-editorial text-xl sm:text-2xl font-bold">
            Pertanyaan Umum tentang Peta Kuadran Emas CPNS 2026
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
      </main>
      <SiteFooter />
    </div>
  );
}
