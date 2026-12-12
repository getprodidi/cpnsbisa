import React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import { getSessionUser } from "@/lib/auth";
import { LandingNavbar } from "@/components/LandingNavbar";
import { SiteFooter } from "@/components/SiteFooter";
import { ShareLinkBar } from "@/components/ShareLinkBar";
import { IconCoffeeCup, SupportTakoButton } from "@/components/SupportTakoButton";
import { TAKO_SUPPORT_URL } from "@/lib/support-config";
import { JsonLd, buildBreadcrumbJsonLd } from "@/components/JsonLd";

export const metadata: Metadata = {
  title: "Dukung Server CPNSbisa! Tetap 100% Gratis",
  description:
    "Semua fitur CPNSbisa! (CAT SKD & SKB, Cek Risiko TMS, data BKN 2026) 100% gratis tanpa paywall. Dukung operasional server secara sukarela lewat Tako.",
  alternates: { canonical: "/dukung" },
  openGraph: {
    title: "Dukung Server CPNSbisa! Tetap 100% Gratis | CPNSbisa!",
    description:
      "Traktir kopi server secara sukarela via Tako agar seluruh latihan CAT SKD & SKB CPNS 2026 tetap terbuka gratis untuk semua pejuang ASN.",
    url: "https://cpnsbisa.com/dukung",
    type: "website",
    locale: "id_ID",
    siteName: "CPNSbisa!",
  },
};

const OPERATIONAL_ITEMS = [
  {
    index: "01",
    title: "Server VPS & Database Harian",
    detail:
      "Menjaga simulasi CAT SKD/SKB, papan leaderboard, dan pencarian 28.683 formasi BKN tetap responsif saat trafik memuncak menjelang pendaftaran dan ujian.",
  },
  {
    index: "02",
    title: "Domain, SSL & Email Verifikasi",
    detail:
      "Membiayai perpanjangan domain cpnsbisa.com serta pengiriman email verifikasi akun dan pengingat jadwal belajar.",
  },
  {
    index: "03",
    title: "Pembaruan Data BKN & Bank Soal",
    detail:
      "Mendukung kurasi soal HOTS baru, pembaruan data pelamar resmi BKN, dan perawatan alat bantu berkas anti-TMS.",
  },
] as const;

export default async function DukungPage() {
  const user = await getSessionUser();

  return (
    <div className="min-h-screen bg-[#FAF9F5] dark:bg-[#0C100F] text-[#101A17] dark:text-[#F2F7F4]">
      <JsonLd
        data={[
          buildBreadcrumbJsonLd([
            { name: "Beranda", path: "/" },
            { name: "Dukung CPNSbisa!", path: "/dukung" },
          ]),
        ]}
      />
      <LandingNavbar isLoggedIn={Boolean(user)} isAdmin={user?.role === "ADMIN"} />

      <section className="bg-[#FCFBF8] dark:bg-[#101514] border-b border-[#E5E3DB] dark:border-[#25302C]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 space-y-6">
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-1.5 text-xs text-[#525E59] dark:text-[#9FB2AA]"
          >
            <Link href="/" className="hover:text-[#0F6855] dark:hover:text-[#6EE0CC] hover:underline">
              Beranda
            </Link>
            <span aria-hidden="true">/</span>
            <span className="font-semibold text-[#101A17] dark:text-[#F2F7F4]">Dukung CPNSbisa!</span>
          </nav>

          <div className="space-y-3">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-lg bg-[#EBF3EF] dark:bg-[#172420] border border-[#C6DED4] dark:border-[#28443C] text-xs font-bold text-[#0F6855] dark:text-[#6EE0CC]">
              <IconCoffeeCup className="w-4 h-4 shrink-0" />
              <span>100% Sukarela • Semua Fitur Tetap Gratis</span>
            </span>

            <h1 className="font-editorial text-3xl sm:text-[42px] font-bold tracking-[-0.02em] leading-[1.12]">
              Bantu Server CPNSbisa! Tetap{" "}
              <span className="italic text-[#0F6855] dark:text-[#6EE0CC]">Gratis Selamanya</span>
            </h1>

            <p className="text-[15px] sm:text-base text-[#3B4A45] dark:text-[#B3C3BC] leading-relaxed max-w-2xl">
              Seluruh fitur di CPNSbisa! (Tryout CAT SKD &amp; SKB, Rapor Radar Kelemahan, 28.683 data formasi BKN,
              Cek Risiko TMS 60 Detik, hingga Generator Surat) bebas diakses siapa pun tanpa paywall, tanpa paket VIP,
              dan tanpa iklan pop-up yang mengganggu fokus belajarmu.
            </p>
          </div>

          {/* Primary Tako Support Card */}
          <div className="rounded-2xl bg-[#0C100F] text-[#F2F7F4] border border-[#243630] p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="space-y-2 max-w-xl">
              <p className="font-mono text-xs font-bold uppercase tracking-wider text-[#6EE0CC]">
                Traktir Kopi Server via Tako
              </p>
              <h2 className="font-editorial text-2xl sm:text-3xl font-bold leading-tight">
                Dukung operasional server mulai dari nominal seikhlasnya
              </h2>
              <p className="text-xs sm:text-sm text-[#A9BEB5] leading-relaxed">
                Mendukung pembayaran QRIS, GoPay, OVO, DANA, ShopeePay, dan transfer bank lewat halaman resmi{" "}
                <span className="font-mono text-[#D9FA4D]">tako.id/prodidi</span>. Sama sekali tidak wajib; fokus
                utamamu tetap lulus CPNS 2026.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row md:flex-col gap-2.5 shrink-0">
              <SupportTakoButton
                variant="footer"
                label="Traktir Kopi di Tako"
                className="px-6 min-h-[48px] text-sm"
              />
              <a
                href={TAKO_SUPPORT_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="text-center font-mono text-[11px] text-[#9FB2AA] hover:text-[#6EE0CC] underline underline-offset-4"
              >
                {TAKO_SUPPORT_URL}
              </a>
            </div>
          </div>
        </div>
      </section>

      <main id="main-content" className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-9 pb-16 space-y-8">
        {/* Transparent breakdown */}
        <section aria-labelledby="usage-heading" className="space-y-4">
          <div className="space-y-1">
            <h2 id="usage-heading" className="font-editorial text-2xl font-bold">
              Untuk Apa Dukungan Sukarela Digunakan?
            </h2>
            <p className="text-sm text-[#3B4A45] dark:text-[#9FB2AA]">
              Tidak ada fitur yang dikunci bagi yang tidak berdonasi. Seluruh dukungan dipakai murni menjaga platform tetap hidup dan cepat.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {OPERATIONAL_ITEMS.map((item) => (
              <div
                key={item.index}
                className="rounded-2xl bg-white dark:bg-[#131917] border border-[#E5E3DB] dark:border-[#25302C] p-5 space-y-2"
              >
                <span className="font-mono text-xs font-bold text-[#0F6855] dark:text-[#6EE0CC]">
                  {item.index}
                </span>
                <h3 className="text-base font-extrabold text-[#101A17] dark:text-[#F2F7F4]">
                  {item.title}
                </h3>
                <p className="text-xs sm:text-sm text-[#3B4A45] dark:text-[#9FB2AA] leading-relaxed">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Free ways to support */}
        <section className="rounded-2xl bg-white dark:bg-[#131917] border border-[#E5E3DB] dark:border-[#25302C] p-5 sm:p-7 space-y-4">
          <div className="space-y-1">
            <h2 className="font-editorial text-xl sm:text-2xl font-bold">
              Belum Bisa Donasi? Cara Gratis Ini Sama Berharganya
            </h2>
            <p className="text-sm text-[#3B4A45] dark:text-[#9FB2AA] leading-relaxed">
              Bagikan CPNSbisa! ke teman satu jurusan atau grup pejuang CPNS 2026 supaya makin banyak yang terbantu mengecek formasi dan latihan CAT gratis.
            </p>
          </div>

          <ShareLinkBar
            path="/"
            shareText="Latihan CAT SKD & SKB CPNS 2026, cek formasi BKN 11 Des, dan uji risiko TMS 60 detik 100% gratis di CPNSbisa!"
          />

          <div className="pt-2 flex flex-wrap items-center gap-2.5">
            <Link
              href="/tryouts/skd"
              className="inline-flex items-center justify-center min-h-[44px] px-4 rounded-xl bg-[#117560] hover:bg-[#0D5D4C] dark:bg-[#5EEAD4] dark:hover:bg-[#34D8C1] text-white dark:text-[#0C100F] text-xs sm:text-sm font-bold transition-colors"
            >
              Lanjut Latihan Tryout SKD
            </Link>
            <Link
              href="/instansi"
              className="inline-flex items-center justify-center min-h-[44px] px-4 rounded-xl bg-[#FAF9F5] dark:bg-[#192220] border border-[#DDDAD0] dark:border-[#25302C] hover:border-[#117560] text-xs sm:text-sm font-semibold transition-colors"
            >
              Lihat Panduan 23 Instansi
            </Link>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
