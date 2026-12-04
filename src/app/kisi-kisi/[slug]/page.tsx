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
  const [user, material, orderedList] = await Promise.all([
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
    <div className="min-h-screen bg-[#F8FAFC] dark:bg-[#0B1120] text-[#111318] dark:text-[#F8FAFC]">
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
              className="font-semibold text-[#3445C2] dark:text-[#93B4FF] hover:underline"
            >
              ← Kembali ke Semua Kisi-kisi ({orderedList.length} Modul)
            </Link>
            <span className="text-[#475569] dark:text-[#94A3B8] font-semibold tabular-nums">
              Modul {currentIdx + 1} dari {orderedList.length}
            </span>
          </div>

          <article className="bg-white dark:bg-[#111827] border border-[#DCE4F0] dark:border-[#263348] rounded-3xl p-6 sm:p-9 space-y-5 shadow-xs">
            <div className="space-y-2.5 pb-4 border-b border-[#DCE4F0] dark:border-[#263348]">
              <div className="flex flex-wrap items-center gap-2">
                <span className="px-2.5 py-0.5 rounded-md bg-[#E8EEFE] dark:bg-[#1E2B58] text-[#3445C2] dark:text-[#93B4FF] text-xs font-bold">
                  {material.topic.subtest.code}: {material.topic.name}
                </span>
                <span className="text-xs text-[#475569] dark:text-[#94A3B8]">
                  Estimasi baca {material.estimatedReadMin} menit
                </span>
              </div>
              <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight leading-snug">
                {material.title}
              </h1>
              <p className="text-sm sm:text-base text-[#475569] dark:text-[#94A3B8] leading-relaxed">
                {material.summary}
              </p>
            </div>

            {headings.length >= 2 && (
              <nav
                aria-label="Daftar isi rangkuman"
                className="rounded-xl bg-[#F4F7FB] dark:bg-[#0B1120] border border-[#DCE4F0] dark:border-[#263348] p-4 space-y-2"
              >
                <p className="text-xs font-extrabold text-[#334155] dark:text-[#CBD5E1]">
                  Daftar Isi Rangkuman
                </p>
                <ol className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 text-xs">
                  {headings.map((h) => (
                    <li key={h.id}>
                      <a
                        href={`#${h.id}`}
                        className="text-[#3445C2] dark:text-[#93B4FF] hover:underline font-medium"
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
            <div className="mt-8 rounded-2xl bg-[#121728] text-white p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="space-y-1">
                <p className="text-xs font-bold text-[#D9FA4D]">SIAP UJI PEMAHAMANMU?</p>
                <p className="text-base sm:text-lg font-extrabold">
                  Kerjakan Simulasi CAT {material.topic.subtest.code} Lengkap dengan Pembahasan Gratis
                </p>
                <p className="text-xs text-slate-300">
                  Akses 3 Paket Tryout Akbar SKD (110 soal), Mini Drill 100 soal, Kuis Harian, &amp; Flashcard.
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
                className="inline-flex items-center justify-center min-h-[46px] px-6 rounded-full bg-[#D9FA4D] hover:bg-[#C8F03A] text-[#111318] text-sm font-bold shrink-0 transition-colors"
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
                className="rounded-xl bg-white dark:bg-[#111827] border border-[#DCE4F0] dark:border-[#263348] hover:border-[#3445C2] p-4 space-y-1 transition-colors"
              >
                <p className="text-xs font-semibold text-[#475569] dark:text-[#94A3B8]">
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
                className="rounded-xl bg-white dark:bg-[#111827] border border-[#DCE4F0] dark:border-[#263348] hover:border-[#3445C2] p-4 space-y-1 text-left sm:text-right transition-colors"
              >
                <p className="text-xs font-semibold text-[#475569] dark:text-[#94A3B8]">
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
