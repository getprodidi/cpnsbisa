import React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import { getSessionUser } from "@/lib/auth";
import { AppShell } from "@/components/AppShell";
import { LandingNavbar } from "@/components/LandingNavbar";
import { GoogleOneClickBanner } from "@/components/GoogleOneClickBanner";
import { SiteFooter } from "@/components/SiteFooter";
import { BKN_PELAMAR_2026_ROWS } from "@/lib/bkn-pelamar-2026";
import { JsonLd, buildBreadcrumbJsonLd, buildFaqJsonLd, buildWebAppJsonLd } from "@/components/JsonLd";
import { GeneratorSuratClient } from "./GeneratorSuratClient";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Generator Surat Resmi Instansi & Pernyataan CPNS 2026 (PDF & Word) | CPNSbisa!",
  description:
    "Template resmi CPNS 2026 per instansi (BPK RI 9 Poin, Kejaksaan Jaksa 7 Poin, Kemendikdasmen Lampiran III), Draf Lamaran, Pernyataan 5 Poin BKN, dan direktori portal 23 instansi. 100% lokal di browser & siap e-Meterai bersih.",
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
              Generator Surat Resmi Instansi &amp; Pernyataan CPNS 2026
            </h1>
            <p className="text-sm text-[#3B4A45] dark:text-[#B3C3BC] max-w-2xl">
              Lengkapi berkas administrasi memakai redaksi resmi instansi 2026 (BPK RI, Kejaksaan RI,
              Kemendikdasmen) atau draf standar BKN, dengan area tanda tangan &amp; e-Meterai bersih
              tanpa kotak tercetak.
            </p>
          </section>
          {clientNode}
        </div>
      </AppShell>
    );
  }

  return (
    <div className="min-h-screen bg-[#FAF9F5] dark:bg-[#0C100F] text-[#101A17] dark:text-[#F2F7F4]">
      <JsonLd
        data={[
          buildWebAppJsonLd({
            name: "Generator Surat Resmi & Pernyataan CPNS 2026",
            description:
              "Buat PDF A4 dan Word (.doc) Surat Lamaran resmi per instansi (BPK RI, Kejaksaan RI, Kemendikdasmen) serta Surat Pernyataan 5 Poin BKN 100% lokal di browser.",
            path: "/generator-surat",
            category: "UtilitiesApplication",
          }),
          buildBreadcrumbJsonLd([
            { name: "Beranda", path: "/" },
            { name: "Generator Surat CPNS 2026", path: "/generator-surat" },
          ]),
          buildFaqJsonLd([
            {
              question: "Apakah data pribadi di Generator Surat CPNSbisa! aman dan tidak disimpan di server?",
              answer:
                "Ya, seluruh isian nama, NIK, alamat, dan file PDF/Word diproses 100% secara lokal di browser perangkat kamu tanpa pernah diunggah ke server CPNSbisa!.",
            },
            {
              question: "Apakah PDF hasil Generator Surat siap dibubuhi e-Meterai Rp10.000?",
              answer:
                "Ya, layout PDF menggunakan ukuran A4 standar dengan ruang tanda tangan dan area e-Meterai bersih tanpa kotak tercetak sesuai ketentuan SSCASN BKN 2026.",
            },
          ]),
        ]}
      />
      <LandingNavbar isLoggedIn={false} isAdmin={false} />
      <main id="main-content">
        <section className="bg-[#FCFBF8] dark:bg-[#101514] border-b border-[#E5E3DB] dark:border-[#25302C]">
          <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-7 sm:py-10">
            <div className="max-w-3xl space-y-2.5">
              <p className="text-xs font-semibold text-[#0F6855] dark:text-[#6EE0CC]">
                Gratis tanpa login • 100% Lokal di Browser (Privasi Aman)
              </p>
              <h1 className="font-editorial text-3xl sm:text-4xl font-bold tracking-[-0.02em] text-[#101A17] dark:text-[#F2F7F4]">
                Generator Surat Resmi Instansi &amp; Pernyataan CPNS 2026
              </h1>
              <p className="text-sm sm:text-base text-[#3B4A45] dark:text-[#B3C3BC] leading-relaxed">
                Gunakan redaksi resmi 2026 per instansi (BPK RI 9 Poin, Kejaksaan Jaksa 7 Poin,
                Kemendikdasmen Lampiran III), draf standar PerBKN 14/2018, dan cek status portal 23
                instansi CPNS 2026. PDF A4 multi-halaman bersih siap e-Meterai.
              </p>
            </div>
          </div>
        </section>

        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-7 sm:py-9 space-y-8">
          <div className="rounded-2xl bg-[#EBF3EF] dark:bg-[#172420] border border-[#C6DED4] dark:border-[#2A423A] px-4 py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
            <p className="text-xs sm:text-sm font-semibold text-[#101A17] dark:text-[#E5ECE9]">
              Sudah cetak &amp; scan surat lamaran? Uji posisi kotak e-Meterai vs tanda tangan agar
              tidak menimpa QR Code sebelum submit SSCASN.
            </p>
            <Link
              href="/alat-berkas?tab=emeterai"
              className="inline-flex items-center justify-center min-h-[44px] px-4 rounded-xl bg-[#117560] hover:bg-[#0D5D4C] dark:bg-[#5EEAD4] dark:hover:bg-[#34D8C1] text-white dark:text-[#0C100F] text-xs font-bold shrink-0 transition-colors"
            >
              Cek Posisi e-Meterai &amp; TTD
            </Link>
          </div>
          {clientNode}
          <GoogleOneClickBanner
            nextPath="/generator-surat"
            title="Berkas sudah beres? Lanjut latihan Tryout CAT SKD 2026 gratis"
            description="Masuk 1 klik pakai akun Google untuk simpan instansi incaran, kerjakan 3.070+ soal SKD & SKB sesuai KepmenPANRB 674/2026, dan unduh sertifikat skor."
          />
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
