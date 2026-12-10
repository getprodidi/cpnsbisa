import React from "react";
import type { Metadata } from "next";
import { getSessionUser } from "@/lib/auth";
import { LandingNavbar } from "@/components/LandingNavbar";
import { AppShell } from "@/components/AppShell";
import { GoogleOneClickBanner } from "@/components/GoogleOneClickBanner";
import { SiteFooter } from "@/components/SiteFooter";
import { JsonLd, buildBreadcrumbJsonLd, buildFaqJsonLd, buildWebAppJsonLd } from "@/components/JsonLd";
import { AlatBerkasClient, type AlatBerkasTabId } from "./AlatBerkasClient";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Alat Berkas SSCASN CPNS 2026: Kompres Pasfoto, Cek PDF, Simulasi e-Meterai & Generator Surat | CPNSbisa!",
  description:
    "Kompres pasfoto 3x4 dan 4x6 ke bawah 200 KB, ganti background merah/biru/putih, cek validitas & enkripsi PDF, simulasi posisi e-Meterai & TTD anti-TMS, dan buat PDF Surat Lamaran 100% lokal di browser.",
  alternates: { canonical: "/alat-berkas" },
};

const VALID_TABS: readonly AlatBerkasTabId[] = ["image", "pdf", "bg-foto", "surat-pdf", "emeterai"];

export default async function AlatBerkasPage({
  searchParams,
}: {
  searchParams: Promise<{ tab?: string }>;
}) {
  const [user, sp] = await Promise.all([getSessionUser(), searchParams]);
  const rawTab = (sp.tab || "").trim().toLowerCase() as AlatBerkasTabId;
  const initialTab: AlatBerkasTabId = VALID_TABS.includes(rawTab) ? rawTab : "image";

  if (user) {
    return (
      <AppShell user={user} mode="member" title="Alat Berkas SSCASN">
        <div className="max-w-5xl space-y-5">
          <section className="rounded-2xl bg-[#EBF3EF] dark:bg-[#172420] text-[#101A17] dark:text-[#F2F7F4] border border-[#C6DED4] dark:border-[#2A423A] p-5 sm:p-6 space-y-1.5">
            <p className="text-xs font-semibold text-[#0F6855] dark:text-[#7FD9C8]">
              Anti-TMS • 100% privat di browser
            </p>
            <h2 className="font-editorial text-xl sm:text-2xl font-bold tracking-[-0.015em]">
              Alat Cek &amp; Kompres Berkas SSCASN 2026
            </h2>
            <p className="text-xs sm:text-sm text-[#3B4A45] dark:text-[#B3C3BC] max-w-2xl">
              Crop dan kompres pasfoto 3x4 / 4x6 ke bawah 200 KB, ganti background merah/biru/putih,
              validasi ukuran PDF, serta buat PDF Surat Lamaran dan Surat Pernyataan 5 Poin BKN
              langsung di browser.
            </p>
          </section>
          <AlatBerkasClient initialTab={initialTab} />
        </div>
      </AppShell>
    );
  }

  return (
    <div className="min-h-screen bg-[#FAF9F5] dark:bg-[#0C100F] text-[#101A17] dark:text-[#F2F7F4]">
      <JsonLd
        data={[
          buildWebAppJsonLd({
            name: "Alat Cek & Kompres Berkas SSCASN CPNS 2026",
            description:
              "Kompres pasfoto 3x4 dan 4x6 ke bawah 200 KB, ganti latar merah/biru/putih, dan cek validitas PDF dokumen pendaftaran SSCASN CPNS 2026 100% lokal di browser.",
            path: "/alat-berkas",
            category: "UtilitiesApplication",
          }),
          buildBreadcrumbJsonLd([
            { name: "Beranda", path: "/" },
            { name: "Alat Berkas SSCASN", path: "/alat-berkas" },
          ]),
          buildFaqJsonLd([
            {
              question: "Berapa ukuran maksimal pasfoto untuk pendaftaran SSCASN CPNS 2026?",
              answer:
                "Umumnya pasfoto SSCASN berformat JPG/JPEG dengan ukuran maksimal 200 KB hingga 500 KB dan latar belakang merah sesuai pengumuman instansi.",
            },
          ]),
        ]}
      />
      <LandingNavbar isLoggedIn={false} isAdmin={false} />
      <section className="bg-[#FCFBF8] dark:bg-[#101514] border-b border-[#E5E3DB] dark:border-[#25302C]">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-7 sm:py-10">
          <div className="max-w-3xl space-y-2.5">
            <p className="text-xs font-semibold text-[#0F6855] dark:text-[#6EE0CC]">
              Anti-TMS • Gratis tanpa login
            </p>
            <h1 className="font-editorial text-3xl sm:text-[42px] font-bold tracking-[-0.02em] leading-[1.12] text-[#101A17] dark:text-[#F2F7F4]">
              Alat Cek &amp; Kompres Berkas SSCASN 2026
            </h1>
            <p className="text-[15.5px] sm:text-base text-[#3B4A45] dark:text-[#B3C3BC] leading-[1.72] max-w-[60ch]">
              Rapikan pasfoto 3x4 / 4x6 (&le; 200 KB), ganti latar merah/biru/putih, cek kelayakan
              PDF, dan buat PDF Surat Lamaran serta Surat Pernyataan 5 Poin CPNS 2026. Diproses 100%
              langsung di perangkat kamu.
            </p>
          </div>
        </div>
      </section>

      <main id="main-content" className="max-w-[1180px] mx-auto px-4 sm:px-6 lg:px-8 py-6 pb-14 space-y-8">
        <AlatBerkasClient initialTab={initialTab} />
        <GoogleOneClickBanner
          nextPath="/alat-berkas"
          title="Selesai rapikan berkas? Gas persiapan CAT SKD 2026 gratis"
          description="Masuk 1 klik lewat Google untuk simpan target instansi, coba Tryout Akbar HOTS 110 soal, dan pantau skor passing grade setiap minggu."
        />
      </main>
      <SiteFooter />
    </div>
  );
}
