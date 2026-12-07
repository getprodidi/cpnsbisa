import React from "react";
import type { Metadata } from "next";
import { getSessionUser } from "@/lib/auth";
import { AppShell } from "@/components/AppShell";
import { LandingNavbar } from "@/components/LandingNavbar";
import { BKN_PELAMAR_2026_ROWS } from "@/lib/bkn-pelamar-2026";
import { GeneratorSuratClient } from "./GeneratorSuratClient";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Generator Surat Lamaran & Surat Pernyataan 5 Poin CPNS 2026 (PDF & Word) | CPNSbisa!",
  description:
    "Buat Surat Lamaran CPNS 2026, Surat Pernyataan 5 Poin BKN, dan Pernyataan Tidak Pindah 10 Tahun rapi siap e-Meterai. 100% diproses lokal di browser tanpa kirim NIK ke server.",
  alternates: { canonical: "/generator-surat" },
};

interface PageProps {
  searchParams: Promise<{ instansi?: string; jabatan?: string; lokasi?: string }>;
}

export default async function GeneratorSuratPage({ searchParams }: PageProps) {
  const [user, sp] = await Promise.all([getSessionUser(), searchParams]);
  const initialInstansi = typeof sp.instansi === "string" ? sp.instansi.slice(0, 140) : "";
  const initialJabatan = typeof sp.jabatan === "string" ? sp.jabatan.slice(0, 140) : "";
  const initialLokasi = typeof sp.lokasi === "string" ? sp.lokasi.slice(0, 140) : "";
  const instansiOptions = BKN_PELAMAR_2026_ROWS.map((r) => r.canonicalInstansi);

  const clientNode = (
    <GeneratorSuratClient
      initialInstansi={initialInstansi}
      initialJabatan={initialJabatan}
      initialLokasi={initialLokasi}
      instansiOptions={instansiOptions}
    />
  );

  if (user) {
    return (
      <AppShell user={user} mode="member" title="Generator Surat SSCASN">
        <div className="max-w-6xl space-y-6">
          <section className="rounded-2xl bg-[#EBF3EF] dark:bg-[#172420] border border-[#CADED5] dark:border-[#28443C] p-5 sm:p-6 space-y-1.5">
            <p className="text-xs font-semibold text-[#0F6855] dark:text-[#6EE0CC]">
              Alat Berkas SSCASN 2026 • Unduh PDF A4 &amp; Word (.doc)
            </p>
            <h1 className="font-editorial text-2xl sm:text-3xl font-bold tracking-[-0.015em] text-[#101A17] dark:text-[#F2F7F4]">
              Generator Surat Lamaran &amp; Pernyataan 5 Poin
            </h1>
            <p className="text-sm text-[#3B4A45] dark:text-[#B3C3BC] max-w-2xl">
              Susun berkas administrasi CPNS 2026 tanpa pusing merapikan margin Word, lengkap dengan
              kotak e-Meterai Rp10.000.
            </p>
          </section>
          {clientNode}
        </div>
      </AppShell>
    );
  }

  return (
    <div className="min-h-screen bg-[#FAF9F5] dark:bg-[#0C100F] text-[#101A17] dark:text-[#F2F7F4]">
      <LandingNavbar isLoggedIn={false} isAdmin={false} />
      <main id="main-content">
        <section className="bg-[#FCFBF8] dark:bg-[#101514] border-b border-[#E5E3DB] dark:border-[#25302C]">
          <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-7 sm:py-10">
            <div className="max-w-3xl space-y-2.5">
              <p className="text-xs font-semibold text-[#0F6855] dark:text-[#6EE0CC]">
                Gratis tanpa login • 100% Lokal di Browser (Privasi Aman)
              </p>
              <h1 className="font-editorial text-3xl sm:text-4xl font-bold tracking-[-0.02em] text-[#101A17] dark:text-[#F2F7F4]">
                Generator Surat Lamaran &amp; Pernyataan 5 Poin CPNS 2026
              </h1>
              <p className="text-sm sm:text-base text-[#3B4A45] dark:text-[#B3C3BC] leading-relaxed">
                Buat surat lamaran, surat pernyataan 5 poin BKN, dan pernyataan tidak pindah 10
                tahun berformat kertas A4 rapi siap bubuh e-Meterai.
              </p>
            </div>
          </div>
        </section>

        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-7 sm:py-9">
          {clientNode}
        </div>
      </main>
    </div>
  );
}
