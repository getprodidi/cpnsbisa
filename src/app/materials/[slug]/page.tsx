import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { requireUser } from "@/lib/auth";
import { AppShell } from "@/components/AppShell";
import { MarkMaterialButton } from "./MarkMaterialButton";

export const dynamic = "force-dynamic";

function slugifyHeading(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-");
}

function extractHeadings(markdown: string): Array<{ id: string; text: string }> {
  const headings: Array<{ id: string; text: string }> = [];
  for (const rawLine of markdown.split("\n")) {
    const line = rawLine.trim();
    if (line.startsWith("## ")) {
      const text = line.slice(3).trim();
      headings.push({ id: `sec-${slugifyHeading(text)}`, text });
    }
  }
  return headings;
}

function renderInlineFormatting(text: string): React.ReactNode[] {
  const parts = text.split(/(\*\*[^*]+\*\*|`[^`]+`|\*[^*]+\*)/g);
  return parts.map((part, i) => {
    if (part.startsWith("**") && part.endsWith("**")) {
      return (
        <strong key={i} className="font-bold text-[#0F172A] dark:text-white">
          {part.slice(2, -2)}
        </strong>
      );
    }
    if (part.startsWith("`") && part.endsWith("`")) {
      return (
        <code
          key={i}
          className="px-1.5 py-0.5 rounded bg-[#E8F1FD] dark:bg-[#172554] text-[#174AC0] dark:text-[#93C5FD] text-xs font-mono"
        >
          {part.slice(1, -1)}
        </code>
      );
    }
    if (part.startsWith("*") && part.endsWith("*")) {
      return <em key={i}>{part.slice(1, -1)}</em>;
    }
    return <React.Fragment key={i}>{part}</React.Fragment>;
  });
}

function renderMarkdownBlocks(markdown: string) {
  const lines = markdown.split("\n");
  const blocks: React.ReactNode[] = [];
  let i = 0;

  while (i < lines.length) {
    const line = lines[i].trim();
    if (!line) {
      i++;
      continue;
    }

    if (line === "---") {
      blocks.push(<hr key={i} className="my-4 border-[#DCE4F0] dark:border-[#263348]" />);
      i++;
    } else if (line.startsWith("## ")) {
      const text = line.slice(3).trim();
      blocks.push(
        <h2
          key={i}
          id={`sec-${slugifyHeading(text)}`}
          className="text-lg sm:text-xl font-extrabold pt-4 scroll-mt-20 text-[#0F172A] dark:text-white border-b border-[#E8F1FD] dark:border-[#1E293B] pb-1.5"
        >
          {text}
        </h2>
      );
      i++;
    } else if (line.startsWith("### ")) {
      blocks.push(
        <h3 key={i} className="text-base font-bold pt-2 text-[#174AC0] dark:text-[#60A5FA]">
          {line.slice(4)}
        </h3>
      );
      i++;
    } else if (line.startsWith("> ")) {
      const quoteLines: string[] = [];
      while (i < lines.length && lines[i].trim().startsWith("> ")) {
        quoteLines.push(lines[i].trim().slice(2));
        i++;
      }
      blocks.push(
        <blockquote
          key={`bq-${i}`}
          className="my-2 rounded-xl bg-[#EEF4FF] dark:bg-[#172554]/70 border border-[#C7DCFC] dark:border-[#263E7A] p-4 space-y-1.5 text-sm leading-relaxed text-[#1E293B] dark:text-slate-200"
        >
          {quoteLines.map((ql, idx) => (
            <p key={idx}>{renderInlineFormatting(ql)}</p>
          ))}
        </blockquote>
      );
    } else if (line.startsWith("|")) {
      const tableLines: string[] = [];
      while (i < lines.length && lines[i].trim().startsWith("|")) {
        tableLines.push(lines[i].trim());
        i++;
      }
      const parsed = tableLines
        .filter((l) => !/^\|[\s:|-]+\|$/.test(l))
        .map((l) =>
          l
            .split("|")
            .slice(1, -1)
            .map((c) => c.trim())
        );
      if (parsed.length > 0) {
        blocks.push(
          <div key={`tbl-${i}`} className="overflow-x-auto my-2">
            <table className="w-full text-sm border border-[#DCE4F0] dark:border-[#263348] rounded-lg">
              <thead className="bg-[#F4F7FB] dark:bg-[#1E293B]">
                <tr>
                  {parsed[0].map((h, hi) => (
                    <th
                      key={hi}
                      className="px-3 py-2 text-left font-bold border-b border-[#DCE4F0] dark:border-[#263348] text-[#0F172A] dark:text-white"
                    >
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-[#DCE4F0] dark:divide-[#263348]">
                {parsed.slice(1).map((row, ri) => (
                  <tr key={ri} className="even:bg-[#F8FAFC] dark:even:bg-[#0F172A]/40">
                    {row.map((cell, ci) => (
                      <td key={ci} className="px-3 py-2 align-top text-[#1E293B] dark:text-slate-200">
                        {renderInlineFormatting(cell)}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        );
      }
    } else if (line.startsWith("- ")) {
      const items: string[] = [];
      while (i < lines.length && lines[i].trim().startsWith("- ")) {
        items.push(lines[i].trim().slice(2));
        i++;
      }
      blocks.push(
        <ul
          key={`ul-${i}`}
          className="list-disc pl-5 space-y-1.5 text-sm leading-relaxed text-[#1E293B] dark:text-slate-200"
        >
          {items.map((item, idx) => (
            <li key={idx}>{renderInlineFormatting(item)}</li>
          ))}
        </ul>
      );
    } else if (/^\d+\.\s/.test(line)) {
      const items: string[] = [];
      while (i < lines.length && /^\d+\.\s/.test(lines[i].trim())) {
        items.push(lines[i].trim().replace(/^\d+\.\s/, ""));
        i++;
      }
      blocks.push(
        <ol
          key={`ol-${i}`}
          className="list-decimal pl-5 space-y-1.5 text-sm leading-relaxed text-[#1E293B] dark:text-slate-200"
        >
          {items.map((item, idx) => (
            <li key={idx}>{renderInlineFormatting(item)}</li>
          ))}
        </ol>
      );
    } else {
      blocks.push(
        <p key={i} className="text-sm leading-relaxed text-[#1E293B] dark:text-slate-200">
          {renderInlineFormatting(line)}
        </p>
      );
      i++;
    }
  }

  return blocks;
}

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
      <div className="max-w-4xl space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <Link
            href={`/materials?subtest=${material.topic.subtest.code}`}
            prefetch={false}
            className="inline-flex items-center text-sm font-semibold text-[#1D5CE5] dark:text-[#60A5FA] hover:underline"
          >
            Kembali ke daftar materi {material.topic.subtest.code}
          </Link>
          <span className="text-xs font-semibold text-[#475569] dark:text-[#94A3B8] tabular-nums">
            Modul {currentIdx + 1} dari {orderedList.length}
          </span>
        </div>

        <article className="bg-white dark:bg-[#111827] border border-[#DCE4F0] dark:border-[#263348] rounded-2xl p-6 sm:p-8 space-y-5">
          <div className="space-y-2 pb-4 border-b border-[#DCE4F0] dark:border-[#263348]">
            <div className="flex flex-wrap items-center gap-2">
              <span className="px-2.5 py-0.5 rounded-md bg-[#E8F1FD] dark:bg-[#172554] text-[#174AC0] dark:text-[#60A5FA] text-xs font-bold">
                {material.topic.subtest.code}: {material.topic.name}
              </span>
              <span className="text-xs text-[#475569] dark:text-[#94A3B8]">
                Estimasi baca {material.estimatedReadMin} menit
              </span>
            </div>
            <h2 className="text-2xl font-extrabold tracking-tight">{material.title}</h2>
            <p className="text-sm text-[#475569] dark:text-[#94A3B8] leading-relaxed">
              {material.summary}
            </p>
          </div>

          {/* Clickable Table of Contents */}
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
                      className="text-[#1D5CE5] dark:text-[#60A5FA] hover:underline font-medium"
                    >
                      {h.text}
                    </a>
                  </li>
                ))}
              </ol>
            </nav>
          )}

          <div className="space-y-3">{renderMarkdownBlocks(material.contentMarkdown)}</div>

          <div className="pt-6 border-t border-[#DCE4F0] dark:border-[#263348] flex flex-wrap items-center justify-between gap-3">
            <MarkMaterialButton
              materialId={material.id}
              initialCompleted={Boolean(progress?.isCompleted)}
            />
            <Link
              href={material.topic.subtest.code === "SKB" ? "/tryouts/skb" : "/tryouts/skd"}
              className="inline-flex items-center justify-center min-h-[44px] px-5 rounded-lg bg-[#1D5CE5] hover:bg-[#174AC0] text-white text-sm font-semibold transition-colors"
            >
              Mulai Latihan Soal Topik Ini
            </Link>
          </div>
        </article>

        {/* Prev / Next Module Navigation */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {prevMaterial ? (
            <Link
              href={`/materials/${prevMaterial.slug}`}
              prefetch={false}
              className="rounded-xl bg-white dark:bg-[#111827] border border-[#DCE4F0] dark:border-[#263348] hover:border-[#1D5CE5] p-4 space-y-1 transition-colors"
            >
              <p className="text-xs font-semibold text-[#475569] dark:text-[#94A3B8]">
                ← Materi Sebelumnya
              </p>
              <p className="text-sm font-bold line-clamp-1">{prevMaterial.title}</p>
            </Link>
          ) : (
            <div />
          )}
          {nextMaterial && (
            <Link
              href={`/materials/${nextMaterial.slug}`}
              prefetch={false}
              className="rounded-xl bg-white dark:bg-[#111827] border border-[#DCE4F0] dark:border-[#263348] hover:border-[#1D5CE5] p-4 space-y-1 text-left sm:text-right transition-colors"
            >
              <p className="text-xs font-semibold text-[#475569] dark:text-[#94A3B8]">
                Materi Berikutnya →
              </p>
              <p className="text-sm font-bold line-clamp-1">{nextMaterial.title}</p>
            </Link>
          )}
        </div>
      </div>
    </AppShell>
  );
}
