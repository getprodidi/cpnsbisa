import React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import { prisma } from "@/lib/prisma";
import { getSessionUser } from "@/lib/auth";
import { LandingNavbar } from "@/components/LandingNavbar";
import { KisiKisiExplorer, PublicMaterialCard } from "./KisiKisiExplorer";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Kisi-kisi & Rangkuman Materi CPNS 2026 Gratis (TWK, TIU, TKP & SKB)",
  description:
    "Pelajari 31 modul rangkuman lengkap kisi-kisi resmi PermenPANRB untuk SKD (TWK, TIU, TKP) dan SKB 10 formasi CPNS lengkap dengan pasal UUD 1945, rumus cepat, tabel hafalan, dan pembahasan gratis.",
  alternates: { canonical: "/kisi-kisi" },
};

export default async function PublicKisiKisiPage() {
  const [user, materials] = await Promise.all([
    getSessionUser(),
    prisma.studyMaterial.findMany({
      where: { isPublished: true },
      include: { topic: { include: { subtest: true } } },
      orderBy: { orderNumber: "asc" },
    }),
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
    <div className="min-h-screen bg-[#F8FAFC] dark:bg-[#0B1120] text-[#111318] dark:text-[#F8FAFC]">
      <div className="max-w-[1440px] mx-auto px-3 sm:px-6 pt-3 pb-14 space-y-8">
        <div>
          <LandingNavbar isLoggedIn={Boolean(user)} isAdmin={user?.role === "ADMIN"} />
          <section className="rounded-b-3xl bg-gradient-to-b from-[#CBE0FD] via-[#B2D3FC] to-[#8BC0FB] dark:from-[#122346] dark:via-[#162D5B] dark:to-[#1B356B] border-b border-x border-[#C3DBFA] dark:border-[#243B6B] px-5 sm:px-10 py-8 sm:py-12">
            <div className="max-w-3xl space-y-4">
              <span className="inline-block px-3 py-1 rounded-full bg-[#D9FA4D] text-[#111318] text-xs font-extrabold">
                GRATIS TANPA LOGIN • {items.length} MODUL RESMI
              </span>
              <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight leading-tight text-[#111318] dark:text-white">
                Kisi-kisi &amp; Rangkuman Lengkap SKD dan SKB CPNS
              </h1>
              <p className="text-sm sm:text-base text-[#1E293B] dark:text-[#CBD5E1] leading-relaxed">
                Baca ringkasan terstruktur TWK, TIU, TKP, dan 10 Formasi SKB sesuai PermenPANRB
                lengkap dengan tabel pasal UUD 1945, rumus hitung cepat, dan pola jebakan CAT BKN.
              </p>
              <div className="flex flex-wrap gap-3 pt-1">
                <Link
                  href={user ? "/tryouts/skd" : "/register"}
                  className="inline-flex items-center justify-center min-h-[46px] px-6 rounded-full bg-[#D9FA4D] hover:bg-[#C8F03A] active:scale-[0.99] text-[#111318] text-sm font-bold transition-colors"
                >
                  {user ? "Langsung Latihan CAT" : "Daftar Gratis untuk Tryout CAT"}
                </Link>
                <Link
                  href="/trik-tiu"
                  className="inline-flex items-center justify-center min-h-[46px] px-5 rounded-full bg-white/95 dark:bg-[#111827] hover:bg-white dark:hover:bg-[#1E293B] border border-[#174AC0]/25 dark:border-[#334155] text-[#174AC0] dark:text-[#93C5FD] text-sm font-bold transition-colors"
                >
                  Trik Cepat TIU (12 Rumus)
                </Link>
              </div>
            </div>
          </section>
        </div>

        <main id="main-content">
          <KisiKisiExplorer items={items} />
        </main>
      </div>
    </div>
  );
}
