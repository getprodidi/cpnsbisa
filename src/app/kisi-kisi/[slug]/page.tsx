import React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { getSessionUser } from "@/lib/auth";
import { LandingNavbar } from "@/components/LandingNavbar";
import { extractHeadings, renderMarkdownBlocks } from "@/lib/markdown";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const material = await prisma.studyMaterial.findUnique({
    where: { slug },
    include: { topic: { include: { subtest: true } } },
  });

  if (!material || !material.isPublished) {
    return { title: "Materi Tidak Ditemukan" };
  }

  return {
    title: `${material.title} (${material.topic.subtest.code})`,
    description: material.summary,
    alternates: { canonical: `/kisi-kisi/${material.slug}` },
    openGraph: {
      type: "article",
      url: `https://cpnsbisa.web.id/kisi-kisi/${material.slug}`,
      title: `${material.title} | CPNSbisa!`,
      description: material.summary,
    },
  };
}

export default async function PublicKisiKisiDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const [user, material, orderedList, skdPackageCount] = await Promise.all([
    getSessionUser(),
    prisma.studyMaterial.findUnique({
      where: { slug },
      include: { topic: { include: { subtest: true } } },
    }),
    prisma.studyMaterial.findMany({
      where: { isPublished: true },
      select: { slug: true, title: true, orderNumber: true },
      orderBy: { orderNumber: "asc" },
    }),
    prisma.examPackage.count({
      where: { isPublished: true, type: "SKD" },
    }),
  ]);

  if (!material || !material.isPublished) {
    notFound();
  }

  const headings = extractHeadings(material.contentMarkdown);
  const currentIdx = orderedList.findIndex((x) => x.slug === material.slug);
  const prevItem = currentIdx > 0 ? orderedList[currentIdx - 1] : null;
  const nextItem =
    currentIdx >= 0 && currentIdx < orderedList.length - 1 ? orderedList[currentIdx + 1] : null;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: material.title,
    description: material.summary,
    inLanguage: "id",
    publisher: {
      "@type": "Organization",
      name: "CPNSbisa!",
      url: "https://cpnsbisa.web.id",
    },
    mainEntityOfPage: `https://cpnsbisa.web.id/kisi-kisi/${material.slug}`,
  };

  return (
    <div className="min-h-screen bg-[#F8FAF9] dark:bg-[#08110F] text-[#0d1f1b] dark:text-[#F8FAF9]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />

      <div className="max-w-[1440px] mx-auto px-3 sm:px-6 pt-3 pb-14 space-y-6">
        <LandingNavbar isLoggedIn={Boolean(user)} isAdmin={user?.role === "ADMIN"} />

        <main id="main-content" className="max-w-4xl mx-auto space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs sm:text-sm">
            <Link
              href="/kisi-kisi"
              prefetch={false}
              className="font-semibold text-[#117560] dark:text-[#5EEAD4] hover:underline"
            >
              ← Kembali ke Semua Kisi-kisi ({orderedList.length} Modul)
            </Link>
            <span className="text-[#49605a] dark:text-[#95ADA5] font-semibold tabular-nums">
              Modul {currentIdx + 1} dari {orderedList.length}
            </span>
          </div>

          <article className="bg-white dark:bg-[#101b18] border border-[#DDE6E0] dark:border-[#223630] rounded-3xl p-6 sm:p-9 space-y-5 shadow-xs">
            <div className="space-y-2.5 pb-4 border-b border-[#DDE6E0] dark:border-[#223630]">
              <div className="flex flex-wrap items-center gap-2">
                <span className="px-2.5 py-0.5 rounded-md bg-[#E6F4F0] dark:bg-[#102B25] text-[#117560] dark:text-[#5EEAD4] text-xs font-bold">
                  {material.topic.subtest.code}: {material.topic.name}
                </span>
                <span className="text-xs text-[#49605a] dark:text-[#95ADA5]">
                  Estimasi baca {material.estimatedReadMin} menit
                </span>
              </div>
              <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight leading-snug">
                {material.title}
              </h1>
              <p className="text-sm sm:text-base text-[#49605a] dark:text-[#95ADA5] leading-relaxed">
                {material.summary}
              </p>
            </div>

            {headings.length >= 2 && (
              <nav
                aria-label="Daftar isi rangkuman"
                className="rounded-xl bg-[#F5F8F6] dark:bg-[#08110F] border border-[#DDE6E0] dark:border-[#223630] p-4 space-y-2"
              >
                <p className="text-xs font-extrabold text-[#2d423c] dark:text-[#C3D2C8]">
                  Daftar Isi Rangkuman
                </p>
                <ol className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 text-xs">
                  {headings.map((h) => (
                    <li key={h.id}>
                      <a
                        href={`#${h.id}`}
                        className="text-[#117560] dark:text-[#5EEAD4] hover:underline font-medium"
                      >
                        {h.text}
                      </a>
                    </li>
                  ))}
                </ol>
              </nav>
            )}

            <div className="space-y-3">{renderMarkdownBlocks(material.contentMarkdown)}</div>

            {/* Conversion CTA Banner */}
            <div className="mt-8 rounded-2xl bg-[#0a1f1b] text-white p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="space-y-1">
                <p className="text-xs font-bold text-[#5EEAD4]">SIAP UJI PEMAHAMANMU?</p>
                <p className="text-base sm:text-lg font-extrabold">
                  Kerjakan Simulasi CAT {material.topic.subtest.code} Lengkap dengan Pembahasan Gratis
                </p>
                <p className="text-xs text-slate-300">
                  Akses {skdPackageCount} Paket Tryout SKD, Mini Drill, Kuis Harian, &amp; Flashcard.
                </p>
              </div>
              <Link
                href={
                  user
                    ? material.topic.subtest.code === "SKB"
                      ? "/tryouts/skb"
                      : "/tryouts/skd"
                    : "/register"
                }
                className="inline-flex items-center justify-center min-h-[46px] px-6 rounded-full bg-[#5EEAD4] hover:bg-[#2DD4BF] text-[#0d1f1b] text-sm font-bold shrink-0 transition-colors"
              >
                {user ? "Mulai Latihan CAT →" : "Daftar Gratis Sekarang →"}
              </Link>
            </div>
          </article>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {prevItem ? (
              <Link
                href={`/kisi-kisi/${prevItem.slug}`}
                prefetch={false}
                className="rounded-xl bg-white dark:bg-[#101b18] border border-[#DDE6E0] dark:border-[#223630] hover:border-[#117560] p-4 space-y-1 transition-colors"
              >
                <p className="text-xs font-semibold text-[#49605a] dark:text-[#95ADA5]">
                  ← Kisi-kisi Sebelumnya
                </p>
                <p className="text-sm font-bold line-clamp-1">{prevItem.title}</p>
              </Link>
            ) : (
              <div />
            )}
            {nextItem && (
              <Link
                href={`/kisi-kisi/${nextItem.slug}`}
                prefetch={false}
                className="rounded-xl bg-white dark:bg-[#101b18] border border-[#DDE6E0] dark:border-[#223630] hover:border-[#117560] p-4 space-y-1 text-left sm:text-right transition-colors"
              >
                <p className="text-xs font-semibold text-[#49605a] dark:text-[#95ADA5]">
                  Kisi-kisi Berikutnya →
                </p>
                <p className="text-sm font-bold line-clamp-1">{nextItem.title}</p>
              </Link>
            )}
          </div>
        </main>
      </div>
    </div>
  );
}
