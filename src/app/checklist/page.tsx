import React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import { buildPublicMetadata } from "@/lib/seo-meta";
import { getSessionUser } from "@/lib/auth";
import { LandingNavbar } from "@/components/LandingNavbar";
import { AppShell } from "@/components/AppShell";
import { GoogleOneClickBanner } from "@/components/GoogleOneClickBanner";
import { SiteFooter } from "@/components/SiteFooter";
import { JsonLd, buildBreadcrumbJsonLd, buildWebAppJsonLd } from "@/components/JsonLd";
import { ChecklistClient } from "./ChecklistClient";

export const dynamic = "force-dynamic";

export const metadata: Metadata = buildPublicMetadata({
  path: "/checklist",
  title: "Checklist Berkas CPNS 2026 Anti-TMS",
  description:
    "Pantau kelengkapan berkas SSCASN CPNS 2026: Ijazah, Transkrip, Surat Lamaran, e-Meterai, pasfoto, hingga syarat khusus instansi agar lolos verifikasi.",
});

export default async function ChecklistPage({
  searchParams,
}: {
  searchParams: Promise<{ imported?: string }>;
}) {
  const [user, sp] = await Promise.all([getSessionUser(), searchParams]);

  if (user) {
    return (
      <AppShell user={user} mode="member" title="Checklist Berkas">
        <div className="max-w-5xl space-y-5">
          <section className="rounded-2xl bg-[#EBF3EF] dark:bg-[#172420] text-[#101A17] dark:text-[#F2F7F4] border border-[#C6DED4] dark:border-[#2A423A] p-5 sm:p-6 space-y-1.5">
            <p className="text-xs font-semibold text-[#0F6855] dark:text-[#7FD9C8]">
              Anti-TMS • Berkas SSCASN 2026
            </p>
            <h2 className="font-editorial text-xl sm:text-2xl font-bold tracking-[-0.015em]">
              Checklist Berkas Administrasi CPNS 2026
            </h2>
            <p className="text-xs sm:text-sm text-[#3B4A45] dark:text-[#B3C3BC] max-w-2xl">
              Pantau kelengkapan dokumen wajib dan syarat khusus yang kamu impor dari Cari Formasi
              2026 sebelum mengunggah ke portal SSCASN.
            </p>
            <div className="pt-2 flex flex-wrap gap-2">
              <Link
                href="/alat-berkas?tab=emeterai"
                className="inline-flex items-center justify-center min-h-[44px] px-4 py-2 rounded-xl bg-[#117560] hover:bg-[#0D5D4C] dark:bg-[#5EEAD4] dark:hover:bg-[#34D8C1] text-white dark:text-[#0C100F] text-xs font-semibold transition-colors"
              >
                Cek Posisi e-Meterai &amp; PDF SSCASN
              </Link>
              <Link
                href="/generator-surat"
                className="inline-flex items-center justify-center min-h-[44px] px-4 py-2 rounded-xl bg-white dark:bg-[#131917] border border-[#C6DED4] dark:border-[#2A423A] hover:border-[#117560] text-[#101A17] dark:text-[#F2F7F4] text-xs font-semibold transition-colors"
              >
                Buat Surat Lamaran 2026
              </Link>
            </div>
          </section>
          <ChecklistClient justImported={sp.imported === "1"} isLoggedIn />
        </div>
      </AppShell>
    );
  }

  return (
    <div className="min-h-screen bg-[#FAF9F5] dark:bg-[#0C100F] text-[#101A17] dark:text-[#F2F7F4]">
      <JsonLd
        data={[
          buildWebAppJsonLd({
            name: "Checklist Berkas CPNS 2026 Anti-TMS",
            description:
              "Alat pantau kelengkapan dokumen wajib pendaftaran SSCASN CPNS 2026 dan impor syarat khusus instansi.",
            path: "/checklist",
          }),
          buildBreadcrumbJsonLd([
            { name: "Beranda", path: "/" },
            { name: "Checklist Berkas", path: "/checklist" },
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
              Checklist Berkas Administrasi CPNS 2026
            </h1>
            <p className="text-[15.5px] sm:text-base text-[#3B4A45] dark:text-[#B3C3BC] leading-[1.72] max-w-[60ch]">
              Pastikan seluruh dokumen wajib sudah siap dan sesuai format sebelum mengunggah ke
              portal SSCASN. Kamu juga bisa mengimpor langsung daftar syarat khusus dari halaman
              Formasi 2026.
            </p>
            <div className="pt-1 flex flex-wrap gap-2.5">
              <Link
                href="/alat-berkas?tab=emeterai"
                className="inline-flex items-center justify-center min-h-[44px] px-4 py-2.5 rounded-xl bg-[#117560] hover:bg-[#0D5D4C] dark:bg-[#5EEAD4] dark:hover:bg-[#34D8C1] text-white dark:text-[#0C100F] text-xs sm:text-sm font-semibold transition-colors"
              >
                Cek Posisi e-Meterai &amp; PDF SSCASN
              </Link>
              <Link
                href="/generator-surat"
                className="inline-flex items-center justify-center min-h-[44px] px-4 py-2.5 rounded-xl bg-white hover:bg-[#F3F2EC] dark:bg-[#131917] dark:hover:bg-[#1B2320] border border-[#DDDAD0] dark:border-[#25302C] text-[#101A17] dark:text-[#F2F7F4] text-xs sm:text-sm font-semibold transition-colors"
              >
                Buat Surat Lamaran 2026
              </Link>
            </div>
          </div>
        </div>
      </section>

      <main id="main-content" className="max-w-[1180px] mx-auto px-4 sm:px-6 lg:px-8 py-6 pb-14 space-y-6">
        <ChecklistClient justImported={sp.imported === "1"} isLoggedIn={false} />
        <GoogleOneClickBanner
          nextPath="/dashboard"
          title="Berkas aman? Lanjut simulasi CAT SKD & SKB gratis"
          description="Masuk 1 klik dengan Google untuk kunci target instansi CPNS 2026, akses 1.300+ soal CAT ber-timer, dan pantau skor passing grade setiap hari."
        />
      </main>
      <SiteFooter />
    </div>
  );
}
