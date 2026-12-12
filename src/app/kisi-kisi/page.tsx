import React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import { buildPublicMetadata } from "@/lib/seo-meta";
import { prisma } from "@/lib/prisma";
import { getSessionUser } from "@/lib/auth";
import { LandingNavbar } from "@/components/LandingNavbar";
import { SiteFooter } from "@/components/SiteFooter";
import { KisiKisiExplorer, PublicMaterialCard } from "./KisiKisiExplorer";
import { KisiKisiDiffTable2026 } from "./KisiKisiDiffTable2026";
import { JsonLd, buildBreadcrumbJsonLd, buildFaqJsonLd } from "@/components/JsonLd";
import { TIU_TRICKS } from "@/lib/tiu-tricks";

export const dynamic = "force-dynamic";

export const metadata: Metadata = buildPublicMetadata({
  path: "/kisi-kisi",
  title: "Kisi-kisi & Materi CPNS 2026 (Kepmen 674)",
  description:
    "Pelajari 68 modul rangkuman kisi-kisi resmi SKD 2026 (TWK, TIU, TKP sesuai KepmenPANRB 674/2026) dan SKB 24 formasi CPNS gratis di CPNSbisa!.",
});

function extractMaterialKeywords(markdown: string): string {
  const headings: string[] = [];
  for (const line of markdown.split(/\r?\n/)) {
    const m = line.match(/^#{1,3}\s+(.+)/);
    if (m?.[1]) {
      headings.push(m[1].replace(/[*_`[\]()]/g, "").trim());
    }
  }
  return headings.join(" ").slice(0, 320);
}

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
    searchText: `${m.title} ${m.summary} ${m.topic.name} ${m.topic.subtest.code} ${extractMaterialKeywords(m.contentMarkdown)}`.toLowerCase(),
  }));

  return (
    <div className="min-h-screen bg-[#FAF9F5] dark:bg-[#0C100F] text-[#101A17] dark:text-[#F2F7F4]">
      <JsonLd
        data={[
          buildBreadcrumbJsonLd([
            { name: "Beranda", path: "/" },
            { name: "Kisi-kisi SKD & SKB CPNS 2026", path: "/kisi-kisi" },
          ]),
          buildFaqJsonLd([
            {
              question: "Apa perbedaan kisi-kisi SKD CPNS 2026 (KepmenPANRB 674/2026) dengan tahun 2024?",
              answer:
                "Pada SKD 2026 sesuai KepmenPANRB 674/2026, TIU menambahkan penalaran induktif, perbandingan kuantitatif 2-3 data, kecukupan data, serta figural penalaran matriks 3x3; TWK menekankan Empat Konsensus Kebangsaan dan Bahasa Indonesia; sementara TKP memperkuat topik Adaptasi Perkembangan TIK modern.",
            },
            {
              question: "Berapa nilai ambang batas (passing grade) SKD CPNS 2026 jalur umum?",
              answer:
                "Ambang batas SKD jalur umum adalah TWK minimal 65, TIU minimal 80, dan TKP minimal 166 dari total 110 soal dalam waktu 100 menit.",
            },
          ]),
        ]}
      />
      <LandingNavbar isLoggedIn={Boolean(user)} isAdmin={user?.role === "ADMIN"} />
      <section className="bg-[#FCFBF8] dark:bg-[#101514] border-b border-[#E5E3DB] dark:border-[#25302C]">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-11">
          <div className="max-w-3xl space-y-3.5">
            <p className="text-xs font-semibold text-[#0F6855] dark:text-[#6EE0CC]">
              Update KepmenPANRB 674/2026 • {items.length} modul resmi
            </p>
            <h1 className="font-editorial text-3xl sm:text-[42px] font-bold tracking-[-0.02em] leading-[1.12] text-[#101A17] dark:text-[#F2F7F4]">
              Kisi-kisi &amp; Rangkuman Lengkap SKD 2026 dan SKB CPNS
            </h1>
            <p className="text-[15.5px] sm:text-base text-[#3B4A45] dark:text-[#B3C3BC] leading-[1.72] max-w-[60ch]">
              Baca peta perubahan SKD 2024 vs 2026 beserta ringkasan terstruktur TWK, TIU, TKP, dan {formasiCount} Formasi SKB sesuai KepmenPANRB 674/2026 lengkap dengan rumus cepat dan pola jebakan CAT BKN.
            </p>
            <div className="grid grid-cols-1 sm:flex sm:flex-wrap gap-2.5 sm:gap-3 pt-1">
              <Link
                href={user ? "/tryouts/skd" : "/register"}
                className="w-full sm:w-auto inline-flex items-center justify-center min-h-[46px] px-5 rounded-xl bg-[#117560] hover:bg-[#0D5D4C] dark:bg-[#5EEAD4] dark:hover:bg-[#34D8C1] text-white dark:text-[#0C100F] text-sm font-semibold transition-colors text-center"
              >
                {user ? "Langsung Latihan CAT 2026" : "Daftar Gratis untuk Tryout CAT"}
              </Link>
              <Link
                href="/trik-tiu"
                className="w-full sm:w-auto inline-flex items-center justify-center min-h-[46px] px-5 rounded-xl bg-white dark:bg-[#131917] hover:bg-[#F3F2EC] dark:hover:bg-[#1B2320] border border-[#DDDAD0] dark:border-[#25302C] text-[#101A17] dark:text-[#F2F7F4] text-sm font-semibold transition-colors text-center"
              >
                Trik Cepat TIU ({TIU_TRICKS.length} Rumus)
              </Link>
            </div>
          </div>
        </div>
      </section>

      <main id="main-content" className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        <KisiKisiDiffTable2026 />
        <KisiKisiExplorer items={items} />
      </main>
      <SiteFooter />
    </div>
  );
}
