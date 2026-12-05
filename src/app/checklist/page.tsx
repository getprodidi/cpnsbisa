import React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import { getSessionUser } from "@/lib/auth";
import { LandingNavbar } from "@/components/LandingNavbar";
import { AppShell } from "@/components/AppShell";
import { ChecklistClient } from "./ChecklistClient";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Checklist Berkas Administrasi CPNS 2026 Anti-TMS | CPNSbisa!",
  description:
    "Pantau kelengkapan dokumen pendaftaran SSCASN CPNS 2026 mulai dari Ijazah, Transkrip, Akreditasi, Pasfoto, hingga syarat khusus formasi incaran kamu secara gratis.",
  alternates: { canonical: "/checklist" },
};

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
            <div className="pt-2">
              <Link
                href="/alat-berkas"
                className="inline-flex items-center gap-1.5 min-h-[44px] px-4 py-2 rounded-xl bg-[#117560] hover:bg-[#0D5D4C] dark:bg-[#5EEAD4] dark:hover:bg-[#34D8C1] text-white dark:text-[#0C100F] text-xs font-semibold transition-colors"
              >
                Kompres Pasfoto (&le;200KB) &amp; Cek PDF SSCASN
              </Link>
            </div>
          </section>
          <ChecklistClient justImported={sp.imported === "1"} />
        </div>
      </AppShell>
    );
  }

  return (
    <div className="min-h-screen bg-[#FAF9F5] dark:bg-[#0C100F] text-[#101A17] dark:text-[#F2F7F4]">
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
            <div className="pt-1">
              <Link
                href="/alat-berkas"
                className="inline-flex items-center gap-1.5 min-h-[44px] px-4 py-2.5 rounded-xl bg-[#117560] hover:bg-[#0D5D4C] dark:bg-[#5EEAD4] dark:hover:bg-[#34D8C1] text-white dark:text-[#0C100F] text-xs sm:text-sm font-semibold transition-colors"
              >
                Buka Alat Kompres Pasfoto &amp; Cek PDF SSCASN
              </Link>
            </div>
          </div>
        </div>
      </section>

      <main id="main-content" className="max-w-[1180px] mx-auto px-4 sm:px-6 lg:px-8 py-6 pb-14">
        <ChecklistClient justImported={sp.imported === "1"} />
      </main>
    </div>
  );
}
