import React from "react";
import type { Metadata } from "next";
import { getSessionUser } from "@/lib/auth";
import { AppShell } from "@/components/AppShell";
import { LandingNavbar } from "@/components/LandingNavbar";
import { SiteFooter } from "@/components/SiteFooter";
import { JsonLd, buildBreadcrumbJsonLd, buildFaqJsonLd, buildWebAppJsonLd } from "@/components/JsonLd";
import { GajiPnsClient } from "./GajiPnsClient";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Kalkulator Gaji & Tukin PNS 2026 (PP No. 5 Tahun 2024) | CPNSbisa!",
  description:
    "Hitung estimasi take-home pay CPNS (80%) dan PNS (100%) berdasarkan gaji pokok resmi PP No. 5 Tahun 2024, tunjangan keluarga, beras, umum/fungsional, Tukin/TPP, serta potongan IWP dan BPJS.",
  alternates: { canonical: "/gaji-pns" },
};

export default async function GajiPnsPage() {
  const user = await getSessionUser();

  if (user) {
    return (
      <AppShell user={user} mode="member" title="Kalkulator Gaji PNS">
        <div className="max-w-5xl space-y-5">
          <section className="rounded-2xl bg-[#EBF3EF] dark:bg-[#172420] border border-[#CADED5] dark:border-[#28443C] p-5 sm:p-6 space-y-1.5">
            <p className="text-xs font-semibold text-[#0F6855] dark:text-[#6EE0CC]">
              Mengacu PP No. 5 Tahun 2024 • Simulasi CPNS 80% vs PNS 100%
            </p>
            <h1 className="font-editorial text-2xl sm:text-3xl font-bold text-[#101A17] dark:text-[#F2F7F4]">
              Kalkulator Gaji &amp; Tukin PNS 2026
            </h1>
            <p className="text-sm text-[#3B4A45] dark:text-[#B3C3BC] max-w-2xl">
              Simulasikan rincian gaji pokok, tunjangan melekat, Tukin/TPP instansi, hingga estimasi
              penghasilan bersih bulanan sebelum menentukan formasi target.
            </p>
          </section>
          <GajiPnsClient />
        </div>
      </AppShell>
    );
  }

  return (
    <div className="min-h-screen bg-[#FAF9F5] dark:bg-[#0C100F] text-[#101A17] dark:text-[#F2F7F4]">
      <JsonLd
        data={[
          buildWebAppJsonLd({
            name: "Kalkulator Gaji & Tukin PNS 2026 (PP No. 5 Tahun 2024)",
            description:
              "Simulasi take-home pay CPNS (80%) dan PNS (100%) berdasarkan gaji pokok PP No. 5 Tahun 2024, tunjangan keluarga, beras, Tukin/TPP, serta potongan IWP dan BPJS.",
            path: "/gaji-pns",
            category: "FinanceApplication",
          }),
          buildBreadcrumbJsonLd([
            { name: "Beranda", path: "/" },
            { name: "Kalkulator Gaji PNS 2026", path: "/gaji-pns" },
          ]),
          buildFaqJsonLd([
            {
              question: "Berapa persen gaji yang diterima saat masih berstatus CPNS?",
              answer:
                "Selama masa percobaan sebagai CPNS, gaji pokok yang dibayarkan adalah 80% dari tabel gaji pokok PNS PP No. 5 Tahun 2024, dan menjadi 100% setelah diangkat menjadi PNS penuh.",
            },
            {
              question: "Apa saja komponen penghasilan bersih (take-home pay) PNS 2026?",
              answer:
                "Penghasilan PNS terdiri dari gaji pokok, tunjangan pasangan (10%), tunjangan anak (2% per anak maks. 2 anak), tunjangan beras, tunjangan jabatan/umum, serta Tunjangan Kinerja (Tukin) atau TPP daerah, dikurangi IWP dan BPJS.",
            },
          ]),
        ]}
      />
      <LandingNavbar isLoggedIn={false} isAdmin={false} />
      <section className="bg-[#FCFBF8] dark:bg-[#101514] border-b border-[#E5E3DB] dark:border-[#25302C]">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-7 sm:py-10">
          <div className="max-w-3xl space-y-2.5">
            <p className="text-xs font-semibold text-[#0F6855] dark:text-[#6EE0CC]">
              Gratis tanpa login • Tabel Gaji Pokok Resmi PP No. 5 Tahun 2024
            </p>
            <h1 className="font-editorial text-3xl sm:text-[42px] font-bold tracking-[-0.02em] leading-[1.12]">
              Kalkulator Gaji &amp; Tukin PNS 2026
            </h1>
            <p className="text-[15.5px] sm:text-base text-[#3B4A45] dark:text-[#B3C3BC] leading-[1.72] max-w-[60ch]">
              Bandingkan estimasi take-home pay masa percobaan CPNS (80%) dan PNS penuh (100%)
              lengkap dengan tunjangan keluarga, pangan, Tukin/TPP, dan potongan wajib IWP serta
              BPJS.
            </p>
          </div>
        </div>
      </section>

      <main id="main-content" className="max-w-[1180px] mx-auto px-4 sm:px-6 lg:px-8 py-6 pb-16">
        <GajiPnsClient />
      </main>
      <SiteFooter />
    </div>
  );
}
