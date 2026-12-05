import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { requireUser } from "@/lib/auth";
import { AppShell } from "@/components/AppShell";
import { ReadingProgressBar } from "@/components/ReadingProgressBar";
import { extractHeadings, renderMarkdownBlocks } from "@/lib/markdown";
import { MarkMaterialButton } from "./MarkMaterialButton";

export const dynamic = "force-dynamic";

export default async function MaterialDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const user = await requireUser();
  const { slug } = await params;

  const [material, orderedList] = await Promise.all([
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

  if (!material || (!material.isPublished && user.role !== "ADMIN")) {
    notFound();
  }

  const progress = await prisma.userMaterialProgress.findUnique({
    where: { userId_materialId: { userId: user.id, materialId: material.id } },
  });

  const headings = extractHeadings(material.contentMarkdown);
  const currentIdx = orderedList.findIndex((item) => item.slug === material.slug);
  const prevMaterial = currentIdx > 0 ? orderedList[currentIdx - 1] : null;
  const nextMaterial =
    currentIdx >= 0 && currentIdx < orderedList.length - 1 ? orderedList[currentIdx + 1] : null;

  return (
    <AppShell user={user} mode="member" title="Rangkuman Materi">
      <ReadingProgressBar />
      <div className="max-w-5xl space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <Link
            href={`/materials?subtest=${material.topic.subtest.code}`}
            prefetch={false}
            className="inline-flex items-center min-h-[44px] text-sm font-semibold text-[#0F6855] dark:text-[#6EE0CC] hover:underline"
          >
            Kembali ke daftar materi {material.topic.subtest.code}
          </Link>
          <span className="text-xs font-medium text-[#525E59] dark:text-[#9FB2AA] tabular-nums">
            Modul {currentIdx + 1} dari {orderedList.length}
          </span>
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-[minmax(0,1fr)_248px] gap-6 xl:gap-8 items-start">
          <article className="bg-white dark:bg-[#131917] border border-[#E5E3DB] dark:border-[#25302C] rounded-2xl p-6 sm:p-9 lg:p-10 space-y-6">
            <header className="space-y-3 pb-6 border-b border-[#E5E3DB] dark:border-[#25302C] max-w-[68ch]">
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
              <h2 className="font-editorial text-[26px] sm:text-[34px] font-bold tracking-[-0.02em] leading-[1.18] text-[#101A17] dark:text-[#F2F7F4]">
                {material.title}
              </h2>
              <p className="text-[15.5px] sm:text-[16.5px] text-[#3B4A45] dark:text-[#B3C3BC] leading-[1.72]">
                {material.summary}
              </p>
            </header>

            {/* Mobile / Tablet Inline Collapsible TOC */}
            {headings.length >= 2 && (
              <details className="xl:hidden rounded-2xl bg-[#FAF9F5] dark:bg-[#1B2320] border border-[#E5E3DB] dark:border-[#25302C] p-4">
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

            <div className="pt-6 border-t border-[#E5E3DB] dark:border-[#25302C] flex flex-wrap items-center justify-between gap-3">
              <MarkMaterialButton
                materialId={material.id}
                initialCompleted={Boolean(progress?.isCompleted)}
              />
              <Link
                href={material.topic.subtest.code === "SKB" ? "/tryouts/skb" : "/tryouts/skd"}
                className="inline-flex items-center justify-center min-h-[44px] px-5 rounded-xl bg-[#117560] hover:bg-[#0D5D4C] dark:bg-[#5EEAD4] dark:hover:bg-[#34D8C1] text-white dark:text-[#0C100F] text-sm font-bold transition-colors"
              >
                Mulai Latihan Soal Topik Ini
              </Link>
            </div>
          </article>

          {/* Sticky Desktop Editorial TOC Rail */}
          {headings.length >= 2 && (
            <aside className="hidden xl:block xl:sticky xl:top-24 space-y-5">
              <nav aria-label="Daftar isi rangkuman" className="space-y-3">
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
            </aside>
          )}
        </div>

        {/* Prev / Next Module Navigation */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 xl:pr-[280px]">
          {prevMaterial ? (
            <Link
              href={`/materials/${prevMaterial.slug}`}
              prefetch={false}
              className="group rounded-2xl bg-white dark:bg-[#131917] border border-[#E5E3DB] dark:border-[#25302C] hover:border-[#117560] dark:hover:border-[#6EE0CC]/50 p-4 sm:p-5 space-y-1 transition-colors"
            >
              <p className="text-xs font-medium text-[#525E59] dark:text-[#9FB2AA]">
                Materi sebelumnya
              </p>
              <p className="font-editorial text-base font-bold text-[#101A17] dark:text-[#F2F7F4] group-hover:text-[#0F6855] dark:group-hover:text-[#6EE0CC] line-clamp-1">
                {prevMaterial.title}
              </p>
            </Link>
          ) : (
            <div />
          )}
          {nextMaterial && (
            <Link
              href={`/materials/${nextMaterial.slug}`}
              prefetch={false}
              className="group rounded-2xl bg-white dark:bg-[#131917] border border-[#E5E3DB] dark:border-[#25302C] hover:border-[#117560] dark:hover:border-[#6EE0CC]/50 p-4 sm:p-5 space-y-1 text-left sm:text-right transition-colors"
            >
              <p className="text-xs font-medium text-[#525E59] dark:text-[#9FB2AA]">
                Materi berikutnya
              </p>
              <p className="font-editorial text-base font-bold text-[#101A17] dark:text-[#F2F7F4] group-hover:text-[#0F6855] dark:group-hover:text-[#6EE0CC] line-clamp-1">
                {nextMaterial.title}
              </p>
            </Link>
          )}
        </div>
      </div>
    </AppShell>
  );
}
