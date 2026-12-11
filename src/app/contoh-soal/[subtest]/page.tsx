import React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { buildPublicMetadata } from "@/lib/seo-meta";
import { getSessionUser } from "@/lib/auth";
import { AppShell } from "@/components/AppShell";
import { LandingNavbar } from "@/components/LandingNavbar";
import { SiteFooter } from "@/components/SiteFooter";
import { GoogleOneClickBanner } from "@/components/GoogleOneClickBanner";
import { JsonLd, buildBreadcrumbJsonLd, buildFaqJsonLd } from "@/components/JsonLd";
import {
  CONTOH_SOAL_SUBTESTS,
  findContohSoalSubtest,
  getSampleQuestionsBySubtest,
} from "@/lib/contoh-soal";
import { ContohSoalInteractiveList } from "../ContohSoalInteractiveList";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ subtest: string }>;
}): Promise<Metadata> {
  const { subtest } = await params;
  const cfg = findContohSoalSubtest(subtest);
  if (!cfg) {
    return { title: "Contoh Soal Tidak Ditemukan" };
  }

  return buildPublicMetadata({
    path: `/contoh-soal/${cfg.slug}`,
    title: cfg.metaTitle,
    description: cfg.metaDescription,
  });
}

export default async function ContohSoalSubtestPage({
  params,
}: {
  params: Promise<{ subtest: string }>;
}) {
  const { subtest } = await params;
  const cfg = findContohSoalSubtest(subtest);
  if (!cfg) {
    notFound();
  }

  const [user, bundle] = await Promise.all([
    getSessionUser(),
    getSampleQuestionsBySubtest(cfg.code, 10),
  ]);

  const pageBody = (
    <div className="space-y-8">
      {/* Subtest Switcher & Stats Strip */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <nav aria-label="Pilih subtes contoh soal" className="flex flex-wrap gap-2">
          {CONTOH_SOAL_SUBTESTS.map((item) => {
            const active = item.slug === cfg.slug;
            return (
              <Link
                key={item.slug}
                href={`/contoh-soal/${item.slug}`}
                aria-current={active ? "page" : undefined}
                className={`inline-flex items-center min-h-[42px] px-4 rounded-xl text-xs sm:text-sm font-bold border transition-colors ${
                  active
                    ? "bg-[#117560] text-white border-[#117560] dark:bg-[#5EEAD4] dark:text-[#0C100F] dark:border-[#5EEAD4]"
                    : "bg-white dark:bg-[#131917] text-[#24322D] dark:text-[#D8E2DD] border-[#E5E3DB] dark:border-[#25302C] hover:border-[#117560]"
                }`}
              >
                {item.shortTitle}
              </Link>
            );
          })}
        </nav>

        <Link
          href="/passing-grade"
          className="text-xs font-bold text-[#0F6855] dark:text-[#6EE0CC] hover:underline"
        >
          Cek Passing Grade {cfg.code} 2026 →
        </Link>
      </div>

      {/* Subtest Info Summary Cards */}
      <section aria-labelledby="info-subtes-heading" className="space-y-3">
        <h2 id="info-subtes-heading" className="sr-only">
          Ringkasan Struktur {cfg.fullName}
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
          <div className="rounded-2xl bg-white dark:bg-[#131917] border border-[#E5E3DB] dark:border-[#25302C] p-4">
            <p className="text-[11px] font-bold uppercase tracking-wider text-[#525E59] dark:text-[#9FB2AA]">
              Struktur Ujian CAT
            </p>
            <p className="text-base font-extrabold text-[#101A17] dark:text-[#F2F7F4] mt-1">
              {cfg.questionCountRule}
            </p>
            <p className="text-xs text-[#3B4A45] dark:text-[#B3C3BC] mt-0.5">{cfg.scoringRule}</p>
          </div>
          <div className="rounded-2xl bg-white dark:bg-[#131917] border border-[#E5E3DB] dark:border-[#25302C] p-4">
            <p className="text-[11px] font-bold uppercase tracking-wider text-[#525E59] dark:text-[#9FB2AA]">
              Target Ambang Batas
            </p>
            <p className="text-base font-extrabold text-[#0F6855] dark:text-[#6EE0CC] mt-1">
              {cfg.passingGradeLabel}
            </p>
            <p className="text-xs text-[#3B4A45] dark:text-[#B3C3BC] mt-0.5">
              Mengacu standar KepmenPANRB terbaru
            </p>
          </div>
          <div className="rounded-2xl bg-white dark:bg-[#131917] border border-[#E5E3DB] dark:border-[#25302C] p-4">
            <p className="text-[11px] font-bold uppercase tracking-wider text-[#525E59] dark:text-[#9FB2AA]">
              Total Bank Soal Aktif
            </p>
            <p className="text-base font-extrabold text-[#101A17] dark:text-[#F2F7F4] mt-1 tabular-nums">
              {bundle.totalPublished.toLocaleString("id-ID")} Soal {cfg.code}
            </p>
            <p className="text-xs text-[#3B4A45] dark:text-[#B3C3BC] mt-0.5">
              Mencakup {bundle.topics.length} topik resmi
            </p>
          </div>
        </div>
      </section>

      {/* Main 10 Interactive Questions */}
      <section aria-labelledby="daftar-contoh-heading" className="space-y-4">
        <div className="space-y-1">
          <h2 id="daftar-contoh-heading" className="font-editorial text-2xl sm:text-[28px] font-bold">
            10 Contoh Soal {cfg.code} CPNS 2026 Pilihan &amp; Pembahasan
          </h2>
          <p className="text-sm text-[#3B4A45] dark:text-[#B3C3BC]">
            Coba jawab dulu tiap soal sebelum membuka pembahasannya untuk melatih naluri ujian CAT
            BKN.
          </p>
        </div>

        <ContohSoalInteractiveList subtestCode={cfg.code} questions={bundle.questions} />
      </section>

      {/* Strategy Tips + Topic Chips */}
      <section
        aria-labelledby="tips-subtes-heading"
        className="rounded-2xl bg-white dark:bg-[#131917] border border-[#E5E3DB] dark:border-[#25302C] p-5 sm:p-7 space-y-5"
      >
        <h2 id="tips-subtes-heading" className="font-editorial text-2xl font-bold">
          Tips Mengerjakan Soal {cfg.code} Biar Skor Tembus Papan Atas
        </h2>
        <ul className="space-y-2.5 text-sm text-[#24322D] dark:text-[#D3DFDA] leading-relaxed list-disc pl-5">
          {cfg.strategyTips.map((tip) => (
            <li key={tip}>{tip}</li>
          ))}
        </ul>

        {bundle.topics.length > 0 && (
          <div className="pt-4 border-t border-[#EFECE4] dark:border-[#202B27] space-y-2.5">
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#525E59] dark:text-[#9FB2AA]">
              Cakupan Topik {cfg.code} di Bank Soal CPNSbisa
            </h3>
            <div className="flex flex-wrap gap-2">
              {bundle.topics.slice(0, 14).map((t) => (
                <span
                  key={t.name}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#FAF9F5] dark:bg-[#18211E] border border-[#E5E3DB] dark:border-[#26332E] text-xs font-semibold text-[#24322D] dark:text-[#D8E2DD]"
                >
                  <span>{t.name}</span>
                  <span className="text-[#0F6855] dark:text-[#6EE0CC] tabular-nums">({t.count})</span>
                </span>
              ))}
            </div>
          </div>
        )}
      </section>

      {/* Visible FAQs */}
      <section aria-labelledby="faq-subtes-heading" className="space-y-4">
        <h2 id="faq-subtes-heading" className="font-editorial text-2xl font-bold">
          Pertanyaan Umum Soal {cfg.code} CPNS 2026
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {cfg.faqs.map((faq) => (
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
          nextPath={cfg.code === "SKB" ? "/tryouts/skb" : "/tryouts/skd"}
          title={`Siap kerjakan ${bundle.totalPublished.toLocaleString("id-ID")} soal ${cfg.code} lengkap dengan timer CAT?`}
          description="Daftar gratis 1 klik dengan Google untuk membuka seluruh paket tryout, rekap soal salah (SRS), dan peringkat nasional."
        />
      )}
    </div>
  );

  if (user) {
    return (
      <AppShell user={user} mode="member" title={`${cfg.shortTitle} 2026`}>
        <div className="max-w-5xl space-y-6">
          <section className="rounded-2xl bg-[#EBF3EF] dark:bg-[#172420] border border-[#CADED5] dark:border-[#28443C] p-5 sm:p-6 space-y-1.5">
            <p className="text-xs font-semibold text-[#0F6855] dark:text-[#6EE0CC]">
              {cfg.heroBadge}
            </p>
            <h1 className="font-editorial text-2xl sm:text-3xl font-bold">
              {cfg.shortTitle} CPNS 2026 &amp; Pembahasan
            </h1>
            <p className="text-sm text-[#3B4A45] dark:text-[#B3C3BC] max-w-2xl">{cfg.heroSummary}</p>
          </section>
          {pageBody}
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
            "@type": "Quiz",
            name: `${cfg.shortTitle} CPNS 2026 & Pembahasan`,
            description: cfg.metaDescription,
            about: { "@type": "Thing", name: cfg.fullName },
            educationalLevel: "Seleksi CPNS / CASN 2026",
            inLanguage: "id-ID",
            isAccessibleForFree: true,
            url: `https://cpnsbisa.com/contoh-soal/${cfg.slug}`,
            publisher: {
              "@type": "Organization",
              name: "CPNSbisa!",
              url: "https://cpnsbisa.com",
            },
          },
          buildBreadcrumbJsonLd([
            { name: "Beranda", path: "/" },
            { name: "Contoh Soal CPNS", path: "/contoh-soal" },
            { name: cfg.shortTitle, path: `/contoh-soal/${cfg.slug}` },
          ]),
          buildFaqJsonLd([...cfg.faqs]),
        ]}
      />
      <LandingNavbar isLoggedIn={false} isAdmin={false} />
      <main id="main-content">
        <section className="bg-[#FCFBF8] dark:bg-[#101514] border-b border-[#E5E3DB] dark:border-[#25302C]">
          <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
            <div className="max-w-3xl space-y-2.5">
              <p className="text-xs font-semibold text-[#0F6855] dark:text-[#6EE0CC]">
                {cfg.heroBadge} &middot; Gratis Tanpa Login
              </p>
              <h1 className="font-editorial text-3xl sm:text-[42px] font-bold tracking-[-0.02em] leading-[1.12]">
                {cfg.shortTitle} CPNS 2026 &amp; Pembahasan
              </h1>
              <p className="text-[15.5px] sm:text-base text-[#3B4A45] dark:text-[#B3C3BC] leading-[1.72] max-w-[62ch]">
                {cfg.heroSummary}
              </p>
            </div>
          </div>
        </section>

        <div className="max-w-[1180px] mx-auto px-4 sm:px-6 lg:px-8 py-7 pb-16">{pageBody}</div>
      </main>
      <SiteFooter />
    </div>
  );
}
