import React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { getSessionUser } from "@/lib/auth";
import { LandingNavbar } from "@/components/LandingNavbar";
import { SiteFooter } from "@/components/SiteFooter";
import { ReadingProgressBar } from "@/components/ReadingProgressBar";
import { JsonLd, buildBreadcrumbJsonLd } from "@/components/JsonLd";
import { extractHeadings, renderMarkdownBlocks } from "@/lib/markdown";
import { trimMetaText } from "@/lib/seo-meta";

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

  const rawTitle = `${material.title} (${material.topic.subtest.code})`;
  const title = rawTitle.length <= 52 ? rawTitle : trimMetaText(material.title, 52);
  const description = trimMetaText(material.summary, 158);

  return {
    title,
    description,
    alternates: { canonical: `/kisi-kisi/${material.slug}` },
    openGraph: {
      type: "article",
      locale: "id_ID",
      siteName: "CPNSbisa!",
      url: `https://cpnsbisa.com/kisi-kisi/${material.slug}`,
      title: `${title} | CPNSbisa!`,
      description,
      publishedTime: material.createdAt.toISOString(),
      modifiedTime: material.createdAt.toISOString(),
      section: material.topic.subtest.code,
    },
    twitter: {
      card: "summary_large_image",
      title: `${title} | CPNSbisa!`,
      description,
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

  const isoPublished = material.createdAt.toISOString();
  const pageUrl = `https://cpnsbisa.com/kisi-kisi/${material.slug}`;
  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: material.title,
    description: material.summary,
    inLanguage: "id-ID",
    articleSection: `${material.topic.subtest.code} - ${material.topic.name}`,
    datePublished: isoPublished,
    dateModified: isoPublished,
    image: `${pageUrl}/opengraph-image`,
    author: {
      "@type": "Organization",
      name: "Tim Akademik CPNSbisa!",
      url: "https://cpnsbisa.com",
    },
    publisher: {
      "@type": "Organization",
      name: "CPNSbisa!",
      url: "https://cpnsbisa.com",
      logo: {
        "@type": "ImageObject",
        url: "https://cpnsbisa.com/pwa-icon/512",
      },
    },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": pageUrl,
    },
  };

  return (
    <div className="min-h-screen bg-[#FAF9F5] dark:bg-[#0C100F] text-[#101A17] dark:text-[#F2F7F4]">
      <ReadingProgressBar />
      <JsonLd
        data={[
          articleJsonLd,
          buildBreadcrumbJsonLd([
            { name: "Beranda", path: "/" },
            { name: "Kisi-kisi & Materi", path: "/kisi-kisi" },
            { name: material.title, path: `/kisi-kisi/${material.slug}` },
          ]),
        ]}
      />

      <LandingNavbar isLoggedIn={Boolean(user)} isAdmin={user?.role === "ADMIN"} />

      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-16">
        <main id="main-content" className="max-w-5xl mx-auto space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs sm:text-sm">
            <Link
              href="/kisi-kisi"
              prefetch={false}
              className="inline-flex items-center min-h-[44px] font-semibold text-[#0F6855] dark:text-[#6EE0CC] hover:underline"
            >
              Kembali ke Semua Kisi-kisi ({orderedList.length} Modul)
            </Link>
            <span className="text-[#525E59] dark:text-[#9FB2AA] font-medium tabular-nums">
              Modul {currentIdx + 1} dari {orderedList.length}
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_256px] gap-6 lg:gap-8 items-start">
            {/* Primary Editorial Reading Sheet */}
            <article className="bg-white dark:bg-[#131917] border border-[#E5E3DB] dark:border-[#25302C] rounded-2xl p-6 sm:p-10 lg:p-11 space-y-6">
              <header className="space-y-3.5 pb-6 border-b border-[#E5E3DB] dark:border-[#25302C] max-w-[68ch]">
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs">
                  <span className="font-semibold text-[#0F6855] dark:text-[#6EE0CC]">
                    {material.topic.subtest.code} · {material.topic.name}
                  </span>
                  <span aria-hidden="true" className="text-[#B5BEB9] dark:text-[#3A4A44]">
                    •
                  </span>
                  <span className="text-[#525E59] dark:text-[#9FB2AA] tabular-nums">
                    Estimasi baca {material.estimatedReadMin} menit
                  </span>
                </div>
                <h1 className="font-editorial text-[28px] sm:text-[36px] font-bold tracking-[-0.02em] leading-[1.18] text-[#101A17] dark:text-[#F2F7F4]">
                  {material.title}
                </h1>
                <p className="text-[16px] sm:text-[17px] text-[#3B4A45] dark:text-[#B3C3BC] leading-[1.72]">
                  {material.summary}
                </p>
              </header>

              {/* Mobile / Tablet Inline Collapsible TOC */}
              {headings.length >= 2 && (
                <details className="lg:hidden rounded-2xl bg-[#FAF9F5] dark:bg-[#1B2320] border border-[#E5E3DB] dark:border-[#25302C] p-4">
                  <summary className="text-xs font-bold text-[#101A17] dark:text-[#F2F7F4] list-none flex items-center justify-between gap-2">
                    <span>Daftar isi rangkuman ({headings.length} bagian)</span>
                    <span className="text-[#0F6855] dark:text-[#6EE0CC] text-[11px] font-semibold">
                      Buka / tutup
                    </span>
                  </summary>
                  <ol className="mt-3 pt-3 border-t border-[#E5E3DB] dark:border-[#25302C] space-y-1.5 text-sm">
                    {headings.map((h) => (
                      <li key={h.id}>
                        <a
                          href={`#${h.id}`}
                          className="block py-1 text-[#0F6855] dark:text-[#6EE0CC] hover:underline font-medium"
                        >
                          {h.text}
                        </a>
                      </li>
                    ))}
                  </ol>
                </details>
              )}

              {/* Optimal 68ch Reading Prose Column */}
              <div className="max-w-[68ch] space-y-4">
                {renderMarkdownBlocks(material.contentMarkdown)}
              </div>

              {/* Conversion CTA Banner (Soft Botanical Wash instead of black box) */}
              <div className="mt-8 rounded-2xl bg-[#EBF3EF] dark:bg-[#172420] text-[#101A17] dark:text-[#F2F7F4] border border-[#C6DED4] dark:border-[#2A423A] p-6 sm:p-7 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="space-y-1.5">
                  <p className="text-xs font-semibold text-[#0F6855] dark:text-[#7FD9C8]">
                    Siap uji pemahamanmu?
                  </p>
                  <p className="font-editorial text-xl sm:text-2xl font-bold leading-snug">
                    Kerjakan Simulasi CAT {material.topic.subtest.code} Lengkap dengan Pembahasan
                  </p>
                  <p className="text-xs sm:text-sm text-[#3B4A45] dark:text-[#B3C3BC]">
                    Akses {skdPackageCount} Paket Tryout SKD, Mini Drill, Kuis Harian, &amp;
                    Flashcard secara gratis.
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
                  className="inline-flex items-center justify-center min-h-[46px] px-5 rounded-xl bg-[#117560] hover:bg-[#0D5D4C] dark:bg-[#5EEAD4] dark:hover:bg-[#34D8C1] text-white dark:text-[#0C100F] text-sm font-semibold shrink-0 transition-colors"
                >
                  {user ? "Mulai Latihan CAT" : "Daftar Gratis Sekarang"}
                </Link>
              </div>
            </article>

            {/* Sticky Desktop Editorial TOC & Reading Rail */}
            <aside className="hidden lg:block lg:sticky lg:top-8 space-y-6">
              {headings.length >= 2 && (
                <nav
                  aria-label="Daftar isi rangkuman"
                  className="space-y-3"
                >
                  <p className="text-xs font-bold text-[#101A17] dark:text-[#F2F7F4]">
                    Daftar isi
                  </p>
                  <ol className="border-l border-[#E5E3DB] dark:border-[#25302C] pl-3.5 space-y-2 text-[13px] leading-snug">
                    {headings.map((h) => (
                      <li key={h.id}>
                        <a
                          href={`#${h.id}`}
                          className="block py-0.5 text-[#525E59] dark:text-[#9FB2AA] hover:text-[#0F6855] dark:hover:text-[#6EE0CC] transition-colors"
                        >
                          {h.text}
                        </a>
                      </li>
                    ))}
                  </ol>
                </nav>
              )}

              <div className="rounded-2xl bg-white dark:bg-[#131917] border border-[#E5E3DB] dark:border-[#25302C] p-4 space-y-3">
                <p className="text-xs font-semibold text-[#525E59] dark:text-[#9FB2AA]">
                  Langkah selanjutnya
                </p>
                <p className="text-xs text-[#24322D] dark:text-[#D8E2DD] leading-relaxed">
                  Langsung praktikkan pemahaman {material.topic.subtest.code} di simulasi CAT
                  ber-timer dengan pembahasan tiap nomor.
                </p>
                <Link
                  href={
                    user
                      ? material.topic.subtest.code === "SKB"
                        ? "/tryouts/skb"
                        : "/tryouts/skd"
                      : "/register"
                  }
                  className="w-full inline-flex items-center justify-center min-h-[44px] px-4 rounded-xl bg-[#117560] hover:bg-[#0D5D4C] dark:bg-[#5EEAD4] dark:hover:bg-[#34D8C1] text-white dark:text-[#0C100F] text-xs font-bold transition-colors"
                >
                  Latihan CAT {material.topic.subtest.code}
                </Link>
              </div>
            </aside>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 max-w-[calc(100%-0px)] lg:pr-[288px]">
            {prevItem ? (
              <Link
                href={`/kisi-kisi/${prevItem.slug}`}
                prefetch={false}
                className="group rounded-2xl bg-white dark:bg-[#131917] border border-[#E5E3DB] dark:border-[#25302C] hover:border-[#117560] dark:hover:border-[#6EE0CC]/50 p-4 sm:p-5 space-y-1 transition-colors"
              >
                <p className="text-xs font-medium text-[#525E59] dark:text-[#9FB2AA]">
                  Kisi-kisi sebelumnya
                </p>
                <p className="font-editorial text-base font-bold text-[#101A17] dark:text-[#F2F7F4] group-hover:text-[#0F6855] dark:group-hover:text-[#6EE0CC] line-clamp-1">
                  {prevItem.title}
                </p>
              </Link>
            ) : (
              <div />
            )}
            {nextItem && (
              <Link
                href={`/kisi-kisi/${nextItem.slug}`}
                prefetch={false}
                className="group rounded-2xl bg-white dark:bg-[#131917] border border-[#E5E3DB] dark:border-[#25302C] hover:border-[#117560] dark:hover:border-[#6EE0CC]/50 p-4 sm:p-5 space-y-1 text-left sm:text-right transition-colors"
              >
                <p className="text-xs font-medium text-[#525E59] dark:text-[#9FB2AA]">
                  Kisi-kisi berikutnya
                </p>
                <p className="font-editorial text-base font-bold text-[#101A17] dark:text-[#F2F7F4] group-hover:text-[#0F6855] dark:group-hover:text-[#6EE0CC] line-clamp-1">
                  {nextItem.title}
                </p>
              </Link>
            )}
          </div>
        </main>
      </div>
      <SiteFooter />
    </div>
  );
}
