import React from "react";
import type { Metadata } from "next";
import { buildPublicMetadata } from "@/lib/seo-meta";
import { getSessionUser } from "@/lib/auth";
import { getCasnNasionalSchedule } from "@/lib/bkn-tahapan";
import { LandingNavbar } from "@/components/LandingNavbar";
import { SiteFooter } from "@/components/SiteFooter";
import { AppShell } from "@/components/AppShell";
import { JsonLd, buildBreadcrumbJsonLd, buildFaqJsonLd } from "@/components/JsonLd";
import { JadwalLiveClient } from "./JadwalLiveClient";

export const dynamic = "force-dynamic";

export const metadata: Metadata = buildPublicMetadata({
  path: "/jadwal",
  title: "Jadwal & Countdown Resmi CPNS 2026 Live BKN",
  description:
    "Pantau jadwal serentak dan hitung mundur pendaftaran SSCASN, seleksi administrasi, SKD CAT, SKB, hingga DRH CASN Nasional 2026 live dari BKN.",
});

export default async function JadwalPage() {
  const [user, schedule] = await Promise.all([
    getSessionUser(),
    getCasnNasionalSchedule(),
  ]);

  if (user) {
    return (
      <AppShell user={user} mode="member" title="Jadwal CPNS 2026">
        <div className="max-w-5xl space-y-5">
          <section className="rounded-2xl bg-[#EBF3EF] dark:bg-[#172420] text-[#101A17] dark:text-[#F2F7F4] border border-[#C6DED4] dark:border-[#2A423A] p-5 sm:p-6 space-y-1.5">
            <p className="text-xs font-semibold text-[#0F6855] dark:text-[#7FD9C8]">
              Data live API resmi BKN • Jadwal serentak 2026
            </p>
            <h2 className="font-editorial text-xl sm:text-2xl font-bold tracking-[-0.015em]">
              Jadwal &amp; Countdown CASN Nasional 2026
            </h2>
            <p className="text-xs sm:text-sm text-[#3B4A45] dark:text-[#B3C3BC] max-w-2xl">
              Jadwal resmi serentak untuk seluruh {schedule?.instansiCount ?? 23} instansi Seleksi
              CASN Nasional 2026, ditarik langsung dari API Rekrutmen BKN.
            </p>
          </section>
          <JadwalLiveClient schedule={schedule} />
        </div>
      </AppShell>
    );
  }

  return (
    <div className="min-h-screen bg-[#FAF9F5] dark:bg-[#0C100F] text-[#101A17] dark:text-[#F2F7F4]">
      <JsonLd
        data={[
          buildBreadcrumbJsonLd([
            { name: "Beranda", path: "/" },
            { name: "Jadwal Resmi CPNS 2026", path: "/jadwal" },
          ]),
          buildFaqJsonLd([
            {
              question: "Kapan batas akhir pendaftaran CPNS 2026 di portal SSCASN BKN?",
              answer:
                "Pendaftaran seleksi CPNS Nasional 2026 dibuka mulai 27 November 2026 hingga 21 Desember 2026 pukul 23:59 WIB, diikuti pengumuman hasil seleksi administrasi mulai 5 Januari 2027.",
            },
            {
              question: "Kapan pelaksanaan ujian SKD CAT CPNS 2026?",
              answer:
                "Berdasarkan jadwal resmi API BKN Seleksi CASN Nasional 2026, pelaksanaan SKD dijadwalkan pada 2 Februari hingga 21 Februari 2027.",
            },
          ]),
        ]}
      />
      <LandingNavbar isLoggedIn={false} isAdmin={false} />
      <section className="bg-[#FCFBF8] dark:bg-[#101514] border-b border-[#E5E3DB] dark:border-[#25302C]">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
          <div className="max-w-3xl space-y-2.5">
            <p className="text-xs font-semibold text-[#0F6855] dark:text-[#6EE0CC]">
              Data live API resmi BKN • Jadwal serentak 2026
            </p>
            <h1 className="font-editorial text-3xl sm:text-[42px] font-bold tracking-[-0.02em] leading-[1.12] text-[#101A17] dark:text-[#F2F7F4]">
              Jadwal &amp; Countdown CASN Nasional 2026
            </h1>
            <p className="text-[15.5px] sm:text-base text-[#3B4A45] dark:text-[#B3C3BC] leading-[1.72] max-w-[60ch]">
              Satu jadwal resmi serentak untuk seluruh {schedule?.instansiCount ?? 23} instansi
              Seleksi CASN Nasional 2026, ditarik langsung dari API Rekrutmen BKN.
            </p>
          </div>
        </div>
      </section>

      <main id="main-content" className="max-w-[1040px] mx-auto px-4 sm:px-6 lg:px-8 py-6 pb-16">
        <JadwalLiveClient schedule={schedule} />
      </main>
      <SiteFooter />
    </div>
  );
}
