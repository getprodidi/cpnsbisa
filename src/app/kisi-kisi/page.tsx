import React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import { prisma } from "@/lib/prisma";
import { getSessionUser } from "@/lib/auth";
import { LandingNavbar } from "@/components/LandingNavbar";
import { KisiKisiExplorer, PublicMaterialCard } from "./KisiKisiExplorer";
import { KisiKisiDiffTable2026 } from "./KisiKisiDiffTable2026";
import { TIU_TRICKS } from "@/lib/tiu-tricks";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Kisi-kisi & Rangkuman Materi CPNS 2026 Gratis (KepmenPANRB 674/2026)",
  description:
    "Pelajari rangkuman lengkap kisi-kisi terbaru SKD 2026 (KepmenPANRB 674/2026: Empat Konsensus Negara, Penalaran Induktif, Kecukupan Data, Tabel Pernyataan, Penalaran Matriks 3x3) dan SKB 22 formasi CPNS gratis.",
  alternates: { canonical: "/kisi-kisi" },
};

export default async function PublicKisiKisiPage() {
  const [user, materials, formasiCount] = await Promise.all([
    getSessionUser(),
    prisma.studyMaterial.findMany({
      where: { isPublished: true },
      include: { topic: { include: { subtest: true } } },
      orderBy: { orderNumber: "asc" },
    }),
    prisma.formasi.count(),
  ]);

  const items: PublicMaterialCard[] = materials.map((m) => ({
    id: m.id,
    slug: m.slug,
    title: m.title,
    summary: m.summary,
    estimatedReadMin: m.estimatedReadMin,
    subtestCode: m.topic.subtest.code,
    topicName: m.topic.name,
    searchText: `${m.title} ${m.summary} ${m.topic.name} ${m.topic.subtest.code} ${m.contentMarkdown}`.toLowerCase(),
  }));

  return (
    <div className="min-h-screen bg-[#F8FAF9] dark:bg-[#08110F] text-[#0d1f1b] dark:text-[#F8FAF9]">
      <div className="max-w-[1440px] mx-auto px-3 sm:px-6 pt-3 pb-14 space-y-8">
        <div>
          <LandingNavbar isLoggedIn={Boolean(user)} isAdmin={user?.role === "ADMIN"} />
          <section className="rounded-b-3xl bg-gradient-to-b from-[#E4F5EF] via-[#D8EFE7] to-[#CBEAE0] dark:from-[#0c211d] dark:via-[#102B25] dark:to-[#14342D] border-b border-x border-[#BFE0D4] dark:border-[#1F473E] px-5 sm:px-10 py-8 sm:py-12">
            <div className="max-w-3xl space-y-4">
              <span className="inline-block px-3 py-1 rounded-full bg-[#5EEAD4] text-[#0d1f1b] text-xs font-extrabold">
                UPDATE KEPMENPANRB 674/2026 • {items.length} MODUL RESMI
              </span>
              <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight leading-tight text-[#0d1f1b] dark:text-white">
                Kisi-kisi &amp; Rangkuman Lengkap SKD 2026 dan SKB CPNS
              </h1>
              <p className="text-sm sm:text-base text-[#182723] dark:text-[#C3D2C8] leading-relaxed">
                Baca peta perubahan SKD 2024 vs 2026 beserta ringkasan terstruktur TWK, TIU, TKP, dan {formasiCount} Formasi SKB sesuai KepmenPANRB 674/2026 lengkap dengan rumus cepat dan pola jebakan CAT BKN.
              </p>
              <div className="grid grid-cols-1 sm:flex sm:flex-wrap gap-2.5 sm:gap-3 pt-1">
                <Link
                  href={user ? "/tryouts/skd" : "/register"}
                  className="w-full sm:w-auto inline-flex items-center justify-center min-h-[46px] px-6 rounded-full bg-[#5EEAD4] hover:bg-[#2DD4BF] active:scale-[0.99] text-[#0d1f1b] text-sm font-bold transition-colors text-center"
                >
                  {user ? "Langsung Latihan CAT 2026" : "Daftar Gratis untuk Tryout CAT"}
                </Link>
                <Link
                  href="/trik-tiu"
                  className="w-full sm:w-auto inline-flex items-center justify-center min-h-[46px] px-5 rounded-full bg-white/95 dark:bg-[#101b18] hover:bg-white dark:hover:bg-[#182723] border border-[#0A5042]/25 dark:border-[#2d423c] text-[#0A5042] dark:text-[#5EEAD4] text-sm font-bold transition-colors text-center"
                >
                  Trik Cepat TIU ({TIU_TRICKS.length} Rumus)
                </Link>
              </div>
            </div>
          </section>
        </div>

        <main id="main-content" className="space-y-8">
          <KisiKisiDiffTable2026 />
          <KisiKisiExplorer items={items} />
        </main>
      </div>
    </div>
  );
}
