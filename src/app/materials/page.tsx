import React from "react";
import { prisma } from "@/lib/prisma";
import { requireUser } from "@/lib/auth";
import { AppShell } from "@/components/AppShell";
import { MaterialsExplorer, MaterialCardItem } from "./MaterialsExplorer";

export const dynamic = "force-dynamic";

export default async function MaterialsListPage({
  searchParams,
}: {
  searchParams: Promise<{ subtest?: string; q?: string }>;
}) {
  const user = await requireUser();
  const { subtest, q } = await searchParams;

  const [allPublished, progressList] = await Promise.all([
    prisma.studyMaterial.findMany({
      where: { isPublished: true },
      include: { topic: { include: { subtest: true } } },
      orderBy: { orderNumber: "asc" },
    }),
    prisma.userMaterialProgress.findMany({
      where: { userId: user.id, isCompleted: true },
      select: { materialId: true },
    }),
  ]);

  const completedSet = new Set(progressList.map((p) => p.materialId));

  const items: MaterialCardItem[] = allPublished.map((m) => ({
    id: m.id,
    slug: m.slug,
    title: m.title,
    summary: m.summary,
    estimatedReadMin: m.estimatedReadMin,
    subtestCode: m.topic.subtest.code,
    topicName: m.topic.name,
    searchText: `${m.title} ${m.summary} ${m.topic.name} ${m.topic.subtest.code} ${m.contentMarkdown}`.toLowerCase(),
    isCompleted: completedSet.has(m.id),
  }));

  return (
    <AppShell user={user} mode="member" title="Materi Bacaan & Kisi-kisi">
      <MaterialsExplorer
        items={items}
        initialSubtest={(subtest || "ALL").toUpperCase()}
        initialQuery={(q || "").trim()}
      />
    </AppShell>
  );
}
