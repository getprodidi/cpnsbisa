import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getSessionUser } from "@/lib/auth";
import { getCasnMajorOpportunity } from "@/lib/casn-formasi";
import {
  findInstansiSeoByName,
  findJurusanSeoBySlug,
  INSTANSI_SEO_LIST,
  JURUSAN_SEO_LIST,
} from "@/lib/seo-catalog";
import { LandingNavbar } from "@/components/LandingNavbar";
import { JsonLd, buildBreadcrumbJsonLd, buildFaqJsonLd } from "@/components/JsonLd";
import { ShareLinkBar } from "@/components/ShareLinkBar";
import { SscasnCountdownBar } from "@/components/SscasnCountdownBar";
import { SetTargetActionCard } from "@/components/SetTargetActionCard";
import { trimMetaText } from "@/lib/seo-meta";
import { SiteFooter } from "@/components/SiteFooter";

export const dynamic = "force-dynamic";

function formatNumber(n: number): string {
  return new Intl.NumberFormat("id-ID").format(Math.round(n));
}

function formatRupiah(n: number | null | undefined): string {
  if (!n || n <= 0) return "-";
  return "Rp" + new Intl.NumberFormat("id-ID").format(Math.round(n));
}

function formatSalaryRange(min: number | null | undefined, max: number | null | undefined): string {
  if (!min && !max) return "Sesuai ketentuan instansi";
  if (min && max && min !== max) return `${formatRupiah(min)} - ${formatRupiah(max)}`;
  return formatRupiah(max || min);
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const entry = findJurusanSeoBySlug(slug);
  if (!entry) {
    return { title: "Jurusan Tidak Ditemukan" };
  }

  const data = await getCasnMajorOpportunity(entry.query).catch(() => null);
  const totalKuota = data?.totalKebutuhan ?? 0;
  const instCount = data?.instansiCount ?? 0;
  const maxGaji = data?.highestSalaryMax ?? 0;

  const candidateTitle =
    totalKuota > 0
      ? `Formasi CPNS ${entry.displayName} 2026 (${formatNumber(totalKuota)} Kuota)`
      : `Formasi CPNS ${entry.displayName} 2026: Kuota & Gaji`;
  const title =
    candidateTitle.length <= 52
      ? candidateTitle
      : trimMetaText(`Formasi CPNS ${entry.displayName} 2026`, 52);

  const descriptionParts = [
    `Peluang CPNS 2026 jurusan ${entry.displayName}:`,
    totalKuota > 0 ? `${formatNumber(totalKuota)} kuota di ${instCount} instansi` : null,
    maxGaji > 0 ? `gaji s.d. ${formatRupiah(maxGaji)}/bln` : null,
    "cek formasi sepi & latihan CAT SKD gratis.",
  ].filter(Boolean);
  const description = trimMetaText(descriptionParts.join(", "), 158);

  return {
    title,
    description,
    keywords: [
      `formasi CPNS ${entry.displayName} 2026`,
      `lowongan CPNS ${entry.displayName} 2026`,
      `jabatan CPNS ${entry.displayName}`,
      `gaji CPNS ${entry.displayName}`,
      "SSCASN BKN 2026",
    ],
    alternates: { canonical: `/peluang-jurusan/${entry.slug}` },
    openGraph: {
      title: `${title} | CPNSbisa!`,
      description,
      url: `https://cpnsbisa.com/peluang-jurusan/${entry.slug}`,
      type: "website",
      locale: "id_ID",
      siteName: "CPNSbisa!",
    },
    twitter: {
      card: "summary_large_image",
      title: `${title} | CPNSbisa!`,
      description,
    },
  };
}

export default async function JurusanPeluangSeoPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const entry = findJurusanSeoBySlug(slug);
  if (!entry) {
    notFound();
  }

  const [user, data] = await Promise.all([
    getSessionUser(),
    getCasnMajorOpportunity(entry.query).catch(() => null),
  ]);

  const totalFormasi = data?.totalFormasi ?? 0;
  const totalKebutuhan = data?.totalKebutuhan ?? 0;
  const instansiCount = data?.instansiCount ?? 0;
  const highestSalaryMax = data?.highestSalaryMax ?? null;
  const highestSample = data?.highestSalarySample ?? null;
  const topInstansi = data?.topInstansi ?? [];
  const topFormasi = data?.topFormasi ?? [];

  const faqs = [
    {
      question: `Berapa jumlah formasi CPNS 2026 untuk jurusan ${entry.displayName}?`,
      answer:
        totalKebutuhan > 0
          ? `Berdasarkan data resmi BKN Seleksi CASN Nasional 2026, kualifikasi ${entry.displayName} membuka ${formatNumber(totalFormasi)} rincian formasi dengan total ${formatNumber(totalKebutuhan)} kursi kebutuhan yang tersebar di ${instansiCount} kementerian/lembaga.`
          : `Kamu bisa memeriksa rincian formasi ${entry.displayName} secara live melalui pencarian formasi CPNSbisa! dan portal SSCASN BKN.`,
    },
    {
      question: `Instansi mana yang paling banyak membuka formasi CPNS 2026 untuk ${entry.displayName}?`,
      answer:
        topInstansi.length > 0
          ? `Instansi dengan kuota terbanyak untuk ${entry.displayName} pada CPNS 2026 antara lain ${topInstansi
              .slice(0, 3)
              .map((it) => `${it.name} (${formatNumber(it.kebutuhan)} kursi)`)
              .join(", ")}.`
          : `Lihat daftar lengkap instansi pembuka pada tabel instansi di halaman ini atau melalui fitur Cari Formasi CPNS 2026.`,
    },
    {
      question: `Berapa estimasi gaji tertinggi CPNS 2026 untuk lulusan ${entry.displayName}?`,
      answer:
        highestSalaryMax && highestSample
          ? `Estimasi penghasilan tertinggi yang tercantum di data BKN untuk ${entry.displayName} mencapai ${formatRupiah(highestSalaryMax)} per bulan pada jabatan ${highestSample.namaJabatan} di ${highestSample.instansi}.`
          : `Besaran gaji mengikuti golongan gaji pokok PP No. 5 Tahun 2024 ditambah tunjangan kinerja masing-masing instansi.`,
    },
  ];

  const otherMajors = JURUSAN_SEO_LIST.filter((j) => j.slug !== entry.slug);

  return (
    <div className="min-h-screen bg-[#FAF9F5] dark:bg-[#0C100F] text-[#101A17] dark:text-[#F2F7F4]">
      <JsonLd
        data={[
          buildBreadcrumbJsonLd([
            { name: "Beranda", path: "/" },
            { name: "Peluang Jurusan CPNS 2026", path: "/peluang-jurusan" },
            { name: entry.displayName, path: `/peluang-jurusan/${entry.slug}` },
          ]),
          buildFaqJsonLd(faqs),
        ]}
      />
      <LandingNavbar isLoggedIn={Boolean(user)} isAdmin={user?.role === "ADMIN"} />

      <section className="bg-[#FCFBF8] dark:bg-[#101514] border-b border-[#E5E3DB] dark:border-[#25302C]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-11 space-y-5">
          <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1.5 text-xs text-[#525E59] dark:text-[#9FB2AA]">
            <Link href="/" className="hover:text-[#0F6855] dark:hover:text-[#6EE0CC] hover:underline">
              Beranda
            </Link>
            <span aria-hidden="true">/</span>
            <Link href="/peluang-jurusan" className="hover:text-[#0F6855] dark:hover:text-[#6EE0CC] hover:underline">
              Peluang Jurusan 2026
            </Link>
            <span aria-hidden="true">/</span>
            <span className="font-semibold text-[#101A17] dark:text-[#F2F7F4]">{entry.displayName}</span>
          </nav>

          <div className="space-y-2.5 max-w-3xl">
            <span className="inline-block px-2.5 py-0.5 rounded-md bg-[#EBF3EF] dark:bg-[#172420] text-[#0F6855] dark:text-[#7FD9C8] text-xs font-bold">
              {entry.category} • Data Live BKN 2026
            </span>
            <h1 className="font-editorial text-2xl sm:text-[40px] font-bold tracking-[-0.02em] leading-[1.14]">
              Formasi CPNS {entry.displayName} 2026
            </h1>
            <p className="text-[15px] sm:text-base text-[#3B4A45] dark:text-[#B3C3BC] leading-[1.72]">
              Ringkasan kuota, instansi pembuka, jabatan populer, dan estimasi gaji tertinggi untuk
              kualifikasi <strong>{entry.displayName}</strong> pada Seleksi CASN Nasional 2026.
            </p>
          </div>

          <div className="flex flex-wrap gap-2.5 pt-1">
            <Link
              href={`/formasi-sepi?jurusan=${encodeURIComponent(entry.query)}`}
              className="inline-flex items-center justify-center min-h-[46px] px-5 rounded-xl bg-[#117560] hover:bg-[#0D5D4C] dark:bg-[#5EEAD4] dark:hover:bg-[#34D8C1] text-white dark:text-[#0C100F] text-sm font-semibold transition-colors"
            >
              Cek Formasi Paling Sepi ({entry.displayName})
            </Link>
            <Link
              href={`/peluang-jurusan?jurusan=${encodeURIComponent(entry.query)}`}
              className="inline-flex items-center justify-center min-h-[46px] px-4 rounded-xl bg-white dark:bg-[#131917] hover:bg-[#F3F2EC] dark:hover:bg-[#1B2320] border border-[#DDDAD0] dark:border-[#25302C] text-sm font-semibold transition-colors"
            >
              Buka Explorer Interaktif
            </Link>
            <Link
              href="/tryout-akbar"
              className="inline-flex items-center justify-center min-h-[46px] px-4 rounded-xl bg-white dark:bg-[#131917] hover:bg-[#F3F2EC] dark:hover:bg-[#1B2320] border border-[#DDDAD0] dark:border-[#25302C] text-sm font-semibold transition-colors"
            >
              Tryout CAT SKD Gratis
            </Link>
          </div>

          <ShareLinkBar
            path={`/peluang-jurusan/${entry.slug}`}
            shareText={`Peluang CPNS 2026 jurusan ${entry.displayName}: ${formatNumber(totalKebutuhan)} kuota di ${instansiCount} instansi! Cek rinciannya di CPNSbisa!`}
          />
        </div>
      </section>

      <main id="main-content" className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 pb-16 space-y-6">
        <SscasnCountdownBar
          isLoggedIn={Boolean(user)}
          contextInstansi={topInstansi[0]?.name}
        />

        {topInstansi[0]?.name && (
          <SetTargetActionCard
            instansi={topInstansi[0].name}
            jurusan={entry.displayName}
            isLoggedIn={Boolean(user)}
            currentTargetInstansi={user?.targetInstansi ?? ""}
          />
        )}

        {/* 4 Live KPI Cards */}
        <section aria-label="Statistik peluang jurusan" className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
          <div className="rounded-2xl bg-white dark:bg-[#131917] border border-[#E5E3DB] dark:border-[#25302C] p-4 sm:p-5 space-y-1">
            <p className="text-xs font-semibold text-[#525E59] dark:text-[#9FB2AA]">Total Kuota Kursi</p>
            <p className="font-editorial text-2xl sm:text-3xl font-bold text-[#0F6855] dark:text-[#6EE0CC]">
              {formatNumber(totalKebutuhan)}
            </p>
            <p className="text-xs text-[#525E59] dark:text-[#9FB2AA]">kebutuhan formasi 2026</p>
          </div>

          <div className="rounded-2xl bg-white dark:bg-[#131917] border border-[#E5E3DB] dark:border-[#25302C] p-4 sm:p-5 space-y-1">
            <p className="text-xs font-semibold text-[#525E59] dark:text-[#9FB2AA]">Rincian Formasi</p>
            <p className="font-editorial text-2xl sm:text-3xl font-bold">
              {formatNumber(totalFormasi)}
            </p>
            <p className="text-xs text-[#525E59] dark:text-[#9FB2AA]">posisi jabatan terbuka</p>
          </div>

          <div className="rounded-2xl bg-white dark:bg-[#131917] border border-[#E5E3DB] dark:border-[#25302C] p-4 sm:p-5 space-y-1">
            <p className="text-xs font-semibold text-[#525E59] dark:text-[#9FB2AA]">Instansi Pembuka</p>
            <p className="font-editorial text-2xl sm:text-3xl font-bold">
              {formatNumber(instansiCount)}
            </p>
            <p className="text-xs text-[#525E59] dark:text-[#9FB2AA]">dari 23 instansi nasional</p>
          </div>

          <div className="rounded-2xl bg-white dark:bg-[#131917] border border-[#E5E3DB] dark:border-[#25302C] p-4 sm:p-5 space-y-1">
            <p className="text-xs font-semibold text-[#525E59] dark:text-[#9FB2AA]">Gaji Tertinggi (BKN)</p>
            <p className="font-editorial text-xl sm:text-2xl font-bold text-[#0F6855] dark:text-[#6EE0CC]">
              {highestSalaryMax ? formatRupiah(highestSalaryMax) : "-"}
            </p>
            <p className="text-xs text-[#525E59] dark:text-[#9FB2AA] truncate">
              {highestSample ? highestSample.instansi : "per bulan"}
            </p>
          </div>
        </section>

        {/* Tactical Tip */}
        <section className="rounded-2xl bg-[#EBF3EF] dark:bg-[#172420] border border-[#C6DED4] dark:border-[#2A423A] p-5 sm:p-6 space-y-1.5">
          <p className="text-xs font-bold text-[#0F6855] dark:text-[#7FD9C8]">
            Tips Strategi Pelamar {entry.displayName} 2026
          </p>
          <p className="text-sm sm:text-[15px] text-[#101A17] dark:text-[#E5ECE8] leading-relaxed">
            {entry.tip}
          </p>
        </section>

        {/* Top Instansi for this Major */}
        {topInstansi.length > 0 && (
          <section className="rounded-2xl bg-white dark:bg-[#131917] border border-[#E5E3DB] dark:border-[#25302C] p-5 sm:p-7 space-y-4">
            <div className="space-y-1">
              <p className="text-xs font-semibold text-[#0F6855] dark:text-[#6EE0CC]">
                Peringkat Instansi Berdasarkan Kuota {entry.displayName}
              </p>
              <h2 className="font-editorial text-xl sm:text-2xl font-bold">
                Instansi Pembuka Formasi {entry.displayName} Terbanyak 2026
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {topInstansi.slice(0, 12).map((inst) => {
                const seoInst = findInstansiSeoByName(inst.name);
                const href = seoInst
                  ? `/formasi/${seoInst.slug}`
                  : `/formasi?instansi=${encodeURIComponent(inst.name)}`;
                return (
                  <Link
                    key={inst.name}
                    href={href}
                    className="rounded-xl bg-[#FAF9F5] dark:bg-[#192220] border border-[#E5E3DB] dark:border-[#25302C] hover:border-[#117560] dark:hover:border-[#5EEAD4] p-4 flex flex-col justify-between gap-2 transition-colors"
                  >
                    <p className="font-bold text-sm leading-snug">{inst.name}</p>
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-bold text-[#0F6855] dark:text-[#6EE0CC]">
                        {formatNumber(inst.kebutuhan)} kursi
                      </span>
                      <span className="text-[#525E59] dark:text-[#9FB2AA]">
                        {formatNumber(inst.formasiCount)} formasi
                      </span>
                    </div>
                  </Link>
                );
              })}
            </div>
          </section>
        )}

        {/* Top Positions Table */}
        {topFormasi.length > 0 && (
          <section className="rounded-2xl bg-white dark:bg-[#131917] border border-[#E5E3DB] dark:border-[#25302C] p-5 sm:p-7 space-y-4">
            <div className="flex flex-wrap items-end justify-between gap-2">
              <div className="space-y-1">
                <p className="text-xs font-semibold text-[#0F6855] dark:text-[#6EE0CC]">
                  Contoh Rincian Jabatan Resmi BKN
                </p>
                <h2 className="font-editorial text-xl sm:text-2xl font-bold">
                  Formasi Unggulan untuk Lulusan {entry.displayName} 2026
                </h2>
              </div>
              <Link
                href={`/formasi-sepi?jurusan=${encodeURIComponent(entry.query)}`}
                className="inline-flex items-center min-h-[44px] text-xs font-semibold text-[#0F6855] dark:text-[#6EE0CC] hover:underline"
              >
                Urutkan berdasarkan peluang tertinggi
              </Link>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-sm">
                <thead>
                  <tr className="border-b border-[#E5E3DB] dark:border-[#25302C] text-xs text-[#525E59] dark:text-[#9FB2AA]">
                    <th className="py-2.5 pr-4 font-semibold">Jabatan &amp; Instansi</th>
                    <th className="py-2.5 px-3 font-semibold whitespace-nowrap">Jenis</th>
                    <th className="py-2.5 px-3 font-semibold whitespace-nowrap">Kuota</th>
                    <th className="py-2.5 pl-3 font-semibold whitespace-nowrap">Estimasi Gaji</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E5E3DB] dark:divide-[#25302C]">
                  {topFormasi.slice(0, 15).map((item) => (
                    <tr key={item.id} className="hover:bg-[#FAF9F5] dark:hover:bg-[#192220]/70">
                      <td className="py-3 pr-4">
                        <p className="font-semibold text-[#101A17] dark:text-[#F2F7F4]">
                          {item.namaJabatan}
                        </p>
                        <p className="text-xs text-[#525E59] dark:text-[#9FB2AA] line-clamp-1">
                          {item.instansi} • {item.lokasiFormasi}
                        </p>
                      </td>
                      <td className="py-3 px-3 text-xs font-medium whitespace-nowrap">
                        {item.jenisFormasi}
                      </td>
                      <td className="py-3 px-3 font-bold text-[#0F6855] dark:text-[#6EE0CC] whitespace-nowrap">
                        {formatNumber(item.jumlah)}
                      </td>
                      <td className="py-3 pl-3 text-xs font-semibold whitespace-nowrap">
                        {formatSalaryRange(item.penghasilanMin, item.penghasilanMax)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        )}

        {/* Post-Registration SKD Readiness Bridge */}
        <section className="rounded-2xl bg-[#EBF3EF]/85 dark:bg-[#15221E] border border-[#C6DED4] dark:border-[#28443C] p-5 sm:p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="space-y-1.5 max-w-2xl">
            <p className="text-xs font-bold text-[#0F6855] dark:text-[#6EE0CC]">
              Persiapan SKD CAT BKN • 2 - 21 Februari 2027
            </p>
            <h2 className="font-editorial text-xl sm:text-2xl font-bold text-[#101A17] dark:text-[#F2F7F4]">
              Uji kesiapan SKD untuk pelamar {entry.displayName} (10 menit tanpa login)
            </h2>
            <p className="text-xs sm:text-sm text-[#3B4A45] dark:text-[#B3C3BC] leading-relaxed">
              Kerjakan 15 soal riil TWK, TIU, dan TKP untuk mendapatkan proyeksi passing grade dan peta materi yang perlu dikebut sebelum jadwal CAT Februari 2027.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <Link
              href="/contoh-soal"
              className="inline-flex items-center justify-center min-h-[44px] px-4 rounded-xl bg-[#117560] hover:bg-[#0D5D4C] dark:bg-[#5EEAD4] dark:hover:bg-[#34D8C1] text-white dark:text-[#0C100F] text-xs sm:text-sm font-bold transition-colors"
            >
              Coba 40 Contoh Soal SKD
            </Link>
            <Link
              href="/passing-grade"
              className="inline-flex items-center justify-center min-h-[44px] px-4 rounded-xl bg-white dark:bg-[#131917] border border-[#C6DED4] dark:border-[#2A423A] hover:border-[#117560] text-[#101A17] dark:text-[#F2F7F4] text-xs sm:text-sm font-semibold transition-colors"
            >
              Passing Grade 2026
            </Link>
            <Link
              href="/diagnostik"
              className="inline-flex items-center justify-center min-h-[44px] px-4 rounded-xl bg-white dark:bg-[#131917] border border-[#C6DED4] dark:border-[#2A423A] hover:border-[#117560] text-[#0F6855] dark:text-[#7FD9C8] text-xs sm:text-sm font-semibold transition-colors"
            >
              Tes Diagnostik 10 Menit
            </Link>
            <Link
              href="/kartu-target"
              className="inline-flex items-center justify-center min-h-[44px] px-4 rounded-xl bg-white dark:bg-[#131917] border border-[#C6DED4] dark:border-[#2A423A] hover:border-[#117560] text-[#101A17] dark:text-[#F2F7F4] text-xs sm:text-sm font-semibold transition-colors"
            >
              Buat Kartu Target PNG
            </Link>
          </div>
        </section>

        {/* FAQ */}
        <section className="rounded-2xl bg-white dark:bg-[#131917] border border-[#E5E3DB] dark:border-[#25302C] p-5 sm:p-7 space-y-4">
          <h2 className="font-editorial text-xl sm:text-2xl font-bold">
            FAQ Formasi CPNS {entry.displayName} 2026
          </h2>
          <div className="divide-y divide-[#E5E3DB] dark:divide-[#25302C]">
            {faqs.map((faq) => (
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

        {/* Cross-links */}
        <section className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="rounded-2xl bg-white dark:bg-[#131917] border border-[#E5E3DB] dark:border-[#25302C] p-5 sm:p-6 space-y-3">
            <h2 className="font-editorial text-lg font-bold">Cek Peluang Jurusan Lainnya</h2>
            <div className="flex flex-wrap gap-2">
              {otherMajors.map((jur) => (
                <Link
                  key={jur.slug}
                  href={`/peluang-jurusan/${jur.slug}`}
                  className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-[#FAF9F5] dark:bg-[#192220] border border-[#E5E3DB] dark:border-[#25302C] hover:border-[#117560] dark:hover:border-[#5EEAD4] transition-colors"
                >
                  {jur.displayName}
                </Link>
              ))}
            </div>
          </div>

          <div className="rounded-2xl bg-white dark:bg-[#131917] border border-[#E5E3DB] dark:border-[#25302C] p-5 sm:p-6 space-y-3">
            <h2 className="font-editorial text-lg font-bold">Jelajahi Instansi CPNS 2026</h2>
            <div className="flex flex-wrap gap-2">
              {INSTANSI_SEO_LIST.slice(0, 14).map((inst) => (
                <Link
                  key={inst.slug}
                  href={`/formasi/${inst.slug}`}
                  className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-[#FAF9F5] dark:bg-[#192220] border border-[#E5E3DB] dark:border-[#25302C] hover:border-[#117560] dark:hover:border-[#5EEAD4] transition-colors"
                >
                  {inst.shortName}
                </Link>
              ))}
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
