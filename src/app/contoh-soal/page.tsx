import React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import { buildPublicMetadata } from "@/lib/seo-meta";
import { prisma } from "@/lib/prisma";
import { getSessionUser } from "@/lib/auth";
import { AppShell } from "@/components/AppShell";
import { LandingNavbar } from "@/components/LandingNavbar";
import { SiteFooter } from "@/components/SiteFooter";
import { GoogleOneClickBanner } from "@/components/GoogleOneClickBanner";
import { JsonLd, buildBreadcrumbJsonLd, buildFaqJsonLd } from "@/components/JsonLd";
import { CONTOH_SOAL_SUBTESTS } from "@/lib/contoh-soal";

export const dynamic = "force-dynamic";

export const metadata: Metadata = buildPublicMetadata({
  path: "/contoh-soal",
  title: "Contoh Soal CPNS 2026 & Pembahasan (TWK, TIU, TKP, SKB)",
  description:
    "Kumpulan contoh soal CPNS 2026 lengkap kunci jawaban & pembahasan untuk TWK, TIU, TKP (bobot skor 1-5), dan SKB gratis tanpa login sesuai kisi-kisi terbaru BKN.",
});

const HUB_FAQS = [
  {
    question: "Apakah contoh soal CPNS 2026 di CPNSbisa bisa dikerjakan tanpa login?",
    answer:
      "Ya. Seluruh halaman contoh soal TWK, TIU, TKP, dan SKB di CPNSbisa dapat langsung kamu kerjakan secara interaktif lengkap dengan kunci jawaban, bobot skor TKP 1-5, dan pembahasan tanpa harus membuat akun.",
  },
  {
    question: "Berapa jumlah total soal pada ujian SKD CAT BKN yang sesungguhnya?",
    answer:
      "Ujian SKD CAT BKN terdiri dari 110 soal dalam waktu 100 menit, yakni 30 soal TWK, 35 soal TIU, dan 45 soal TKP dengan skor maksimal 550.",
  },
  {
    question: "Apa bedanya halaman Contoh Soal dengan Tryout SKD di CPNSbisa?",
    answer:
      "Halaman Contoh Soal berisi 10 soal pilihan lintas topik tiap subtes agar kamu bisa memahami pola soal dan pembahasan per nomor tanpa tekanan waktu. Setelah siap, kamu bisa melanjutkan ke Tryout Akbar 110 soal ber-timer 100 menit.",
  },
];

export default async function ContohSoalHubPage() {
  const [user, countsRaw] = await Promise.all([
    getSessionUser(),
    prisma.subtest.findMany({
      select: {
        code: true,
        topics: {
          select: {
            name: true,
            _count: { select: { questions: { where: { package: { isPublished: true } } } } },
          },
        },
      },
    }),
  ]);

  const countByCode = new Map<string, { total: number; topicCount: number }>();
  for (const s of countsRaw) {
    const total = s.topics.reduce((acc, t) => acc + t._count.questions, 0);
    const topicCount = s.topics.filter((t) => t._count.questions > 0).length;
    countByCode.set(s.code, { total, topicCount });
  }
  const grandTotal = [...countByCode.values()].reduce((acc, v) => acc + v.total, 0);

  const hubContent = (
    <div className="space-y-8">
      {/* 4 Subtest Cards */}
      <section aria-labelledby="subtest-grid-heading" className="space-y-4">
        <div className="space-y-1">
          <p className="text-xs font-semibold text-[#0F6855] dark:text-[#6EE0CC]">
            Pilih Subtes untuk Latihan Langsung
          </p>
          <h2 id="subtest-grid-heading" className="font-editorial text-2xl sm:text-[28px] font-bold">
            Bank Contoh Soal CPNS 2026 per Subtes ({grandTotal.toLocaleString("id-ID")}+ Soal Aktif)
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {CONTOH_SOAL_SUBTESTS.map((sub) => {
            const stat = countByCode.get(sub.code) ?? { total: 0, topicCount: 0 };
            return (
              <Link
                key={sub.slug}
                href={`/contoh-soal/${sub.slug}`}
                className="group rounded-2xl bg-white dark:bg-[#131917] border border-[#E5E3DB] dark:border-[#25302C] hover:border-[#117560] dark:hover:border-[#6EE0CC]/60 p-5 sm:p-6 flex flex-col justify-between gap-4 transition-colors"
              >
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center px-2.5 py-1 rounded-lg bg-[#EBF3EF] dark:bg-[#172420] text-[#0F6855] dark:text-[#6EE0CC] text-xs font-extrabold">
                      {sub.code}
                    </span>
                    <span className="text-xs font-semibold text-[#525E59] dark:text-[#9FB2AA] tabular-nums">
                      {stat.total.toLocaleString("id-ID")} soal &middot; {stat.topicCount} topik
                    </span>
                  </div>
                  <h3 className="font-editorial text-xl font-bold text-[#101A17] dark:text-[#F2F7F4] group-hover:text-[#0F6855] dark:group-hover:text-[#6EE0CC] transition-colors">
                    {sub.shortTitle} CPNS 2026 + Pembahasan
                  </h3>
                  <p className="text-sm text-[#3B4A45] dark:text-[#B3C3BC] leading-relaxed">
                    {sub.heroSummary}
                  </p>
                </div>

                <div className="pt-3 border-t border-[#EFECE4] dark:border-[#202B27] flex items-center justify-between text-xs font-bold">
                  <span className="text-[#525E59] dark:text-[#9FB2AA]">{sub.passingGradeLabel}</span>
                  <span className="text-[#0F6855] dark:text-[#6EE0CC] group-hover:underline">
                    Kerjakan 10 Contoh Soal →
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Related Free Tools Strip */}
      <section
        aria-labelledby="alur-belajar-heading"
        className="rounded-2xl bg-[#EBF3EF] dark:bg-[#15221E] border border-[#C6DED4] dark:border-[#253C35] p-5 sm:p-7 space-y-4"
      >
        <h2 id="alur-belajar-heading" className="font-editorial text-2xl font-bold">
          Alur Latihan Paling Efektif Sebelum CAT BKN
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-sm">
          <div className="rounded-xl bg-white/85 dark:bg-[#131917] border border-[#D4E6DF] dark:border-[#25302C] p-4 space-y-1.5">
            <h3 className="font-bold text-[#101A17] dark:text-[#F2F7F4]">1. Cek Ambang Batas</h3>
            <p className="text-xs sm:text-sm text-[#3B4A45] dark:text-[#B3C3BC]">
              Pahami passing grade tiap jalur dan hitung zona aman skormu di{" "}
              <Link href="/passing-grade" className="font-bold text-[#0F6855] dark:text-[#6EE0CC] underline">
                Passing Grade CPNS 2026
              </Link>
              .
            </p>
          </div>
          <div className="rounded-xl bg-white/85 dark:bg-[#131917] border border-[#D4E6DF] dark:border-[#25302C] p-4 space-y-1.5">
            <h3 className="font-bold text-[#101A17] dark:text-[#F2F7F4]">2. Kuasai Pola &amp; Kisi-kisi</h3>
            <p className="text-xs sm:text-sm text-[#3B4A45] dark:text-[#B3C3BC]">
              Bedah rangkuman konsep di{" "}
              <Link href="/kisi-kisi" className="font-bold text-[#0F6855] dark:text-[#6EE0CC] underline">
                68 Modul Kisi-kisi
              </Link>{" "}
              lalu latih kecepatan di{" "}
              <Link href="/sprint-tiu" className="font-bold text-[#0F6855] dark:text-[#6EE0CC] underline">
                Sprint TIU
              </Link>
              .
            </p>
          </div>
          <div className="rounded-xl bg-white/85 dark:bg-[#131917] border border-[#D4E6DF] dark:border-[#25302C] p-4 space-y-1.5">
            <h3 className="font-bold text-[#101A17] dark:text-[#F2F7F4]">3. Uji Timer CAT Asli</h3>
            <p className="text-xs sm:text-sm text-[#3B4A45] dark:text-[#B3C3BC]">
              Mulai dari{" "}
              <Link href="/diagnostik" className="font-bold text-[#0F6855] dark:text-[#6EE0CC] underline">
                Tes Diagnostik 10 Menit
              </Link>{" "}
              lalu lanjut ke{" "}
              <Link href="/tryout-akbar" className="font-bold text-[#0F6855] dark:text-[#6EE0CC] underline">
                Tryout Akbar 110 Soal
              </Link>
              .
            </p>
          </div>
        </div>
      </section>

      {/* Visible FAQs */}
      <section aria-labelledby="faq-contoh-heading" className="space-y-4">
        <h2 id="faq-contoh-heading" className="font-editorial text-2xl font-bold">
          Pertanyaan Umum Contoh Soal CPNS 2026
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {HUB_FAQS.map((faq) => (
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
      </section>

      {!user && (
        <GoogleOneClickBanner
          nextPath="/tryouts/skd"
          title="Ingin akses penuh 4.140+ bank soal & analisis topik lemah?"
          description="Masuk 1 klik lewat Google untuk mengerjakan paket Tryout SKD/SKB lengkap, rekap soal salah otomatis (SRS), dan unduh pembahasan PDF A4."
        />
      )}
    </div>
  );

  if (user) {
    return (
      <AppShell user={user} mode="member" title="Contoh Soal CPNS 2026">
        <div className="max-w-5xl space-y-6">
          <section className="rounded-2xl bg-[#EBF3EF] dark:bg-[#172420] border border-[#CADED5] dark:border-[#28443C] p-5 sm:p-6 space-y-1.5">
            <p className="text-xs font-semibold text-[#0F6855] dark:text-[#6EE0CC]">
              TWK, TIU, TKP &amp; SKB • Kunci Jawaban &amp; Pembahasan Instan
            </p>
            <h1 className="font-editorial text-2xl sm:text-3xl font-bold">
              Contoh Soal CPNS 2026 &amp; Pembahasan
            </h1>
            <p className="text-sm text-[#3B4A45] dark:text-[#B3C3BC] max-w-2xl">
              Pilih subtes di bawah untuk berlatih 10 soal pilihan lintas topik lengkap dengan
              pembahasan rinci per nomor.
            </p>
          </section>
          {hubContent}
        </div>
      </AppShell>
    );
  }

  return (
    <div className="min-h-screen bg-[#FAF9F5] dark:bg-[#0C100F] text-[#101A17] dark:text-[#F2F7F4]">
      <JsonLd
        data={[
          {
            "@context": "https://schema.org",
            "@type": "CollectionPage",
            name: "Contoh Soal CPNS 2026 & Pembahasan (TWK, TIU, TKP, SKB)",
            description:
              "Kumpulan contoh soal CPNS 2026 interaktif lengkap dengan kunci jawaban, bobot skor TKP 1-5, dan pembahasan gratis tanpa login.",
            url: "https://cpnsbisa.com/contoh-soal",
            inLanguage: "id-ID",
          },
          buildBreadcrumbJsonLd([
            { name: "Beranda", path: "/" },
            { name: "Contoh Soal CPNS 2026", path: "/contoh-soal" },
          ]),
          buildFaqJsonLd(HUB_FAQS),
        ]}
      />
      <LandingNavbar isLoggedIn={false} isAdmin={false} />
      <main id="main-content">
        <section className="bg-[#FCFBF8] dark:bg-[#101514] border-b border-[#E5E3DB] dark:border-[#25302C]">
          <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
            <div className="max-w-3xl space-y-2.5">
              <p className="text-xs font-semibold text-[#0F6855] dark:text-[#6EE0CC]">
                Gratis Tanpa Login • Kisi-kisi Resmi BKN 2026
              </p>
              <h1 className="font-editorial text-3xl sm:text-[42px] font-bold tracking-[-0.02em] leading-[1.12]">
                Contoh Soal CPNS 2026 &amp; Pembahasan Lengkap
              </h1>
              <p className="text-[15.5px] sm:text-base text-[#3B4A45] dark:text-[#B3C3BC] leading-[1.72] max-w-[62ch]">
                Latihan langsung contoh soal pilihan TWK, TIU, TKP (lengkap bobot skor 1 sampai 5),
                dan SKB lintas jabatan dari bank soal aktif CPNSbisa. Klik opsi jawaban untuk
                melihat kunci dan pembahasannya seketika.
              </p>
            </div>
          </div>
        </section>

        <div className="max-w-[1180px] mx-auto px-4 sm:px-6 lg:px-8 py-7 pb-16">{hubContent}</div>
      </main>
      <SiteFooter />
    </div>
  );
}
