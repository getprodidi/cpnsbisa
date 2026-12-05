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
          <section className="rounded-2xl bg-[#0a1f1b] text-white p-5 sm:p-6 space-y-1.5">
            <span className="inline-block px-2.5 py-0.5 rounded-full bg-[#5EEAD4] text-[#0d1f1b] text-[11px] font-extrabold">
              ANTI-TMS • BERKAS SSCASN 2026
            </span>
            <h2 className="text-xl sm:text-2xl font-extrabold tracking-tight">
              Checklist Berkas Administrasi CPNS 2026
            </h2>
            <p className="text-xs sm:text-sm text-slate-300 max-w-2xl">
              Pantau kelengkapan dokumen wajib dan syarat khusus yang kamu impor dari Cari Formasi
              2026 sebelum mengunggah ke portal SSCASN.
            </p>
            <div className="pt-2">
              <Link
                href="/alat-berkas"
                className="inline-flex items-center gap-1.5 min-h-[44px] px-4 py-2 rounded-full bg-[#5EEAD4] hover:bg-[#2DD4BF] text-[#0d1f1b] text-xs font-extrabold transition-colors"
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
    <div className="min-h-screen bg-[#F8FAF9] dark:bg-[#08110F] text-[#0d1f1b] dark:text-[#F8FAF9]">
      <div className="max-w-[1180px] mx-auto px-3 sm:px-6 pt-3 pb-14 space-y-6">
        <div>
          <LandingNavbar isLoggedIn={false} isAdmin={false} />
          <section className="rounded-b-3xl bg-gradient-to-b from-[#E4F5EF] via-[#D8EFE7] to-[#CBEAE0] dark:from-[#0c211d] dark:via-[#102B25] dark:to-[#14342D] border-b border-x border-[#BFE0D4] dark:border-[#1F473E] px-5 sm:px-10 py-7 sm:py-10">
            <div className="max-w-3xl space-y-3">
              <span className="inline-block px-3 py-1 rounded-full bg-[#5EEAD4] text-[#0d1f1b] text-xs font-extrabold">
                ANTI-TMS • GRATIS TANPA LOGIN
              </span>
              <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight leading-tight text-[#0d1f1b] dark:text-white">
                Checklist Berkas Administrasi CPNS 2026
              </h1>
              <p className="text-sm sm:text-base text-[#182723] dark:text-[#C3D2C8] leading-relaxed">
                Pastikan seluruh dokumen wajib sudah siap dan sesuai format sebelum mengunggah ke
                portal SSCASN. Kamu juga bisa mengimpor langsung daftar syarat khusus dari halaman
                Formasi 2026.
              </p>
              <div className="pt-1">
                <Link
                  href="/alat-berkas"
                  className="inline-flex items-center gap-1.5 min-h-[44px] px-4 py-2.5 rounded-full bg-[#0a1f1b] hover:bg-[#182723] text-[#5EEAD4] text-xs sm:text-sm font-extrabold transition-colors"
                >
                  Buka Alat Kompres Pasfoto &amp; Cek PDF SSCASN
                </Link>
              </div>
            </div>
          </section>
        </div>

        <main id="main-content">
          <ChecklistClient justImported={sp.imported === "1"} />
        </main>
      </div>
    </div>
  );
}
