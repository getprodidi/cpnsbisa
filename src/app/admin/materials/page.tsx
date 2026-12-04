import React from "react";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/auth";
import { AppShell } from "@/components/AppShell";
import { AdminMaterialsClient } from "./AdminMaterialsClient";

export const dynamic = "force-dynamic";

export default async function AdminMaterialsPage() {
  const user = await requireAdmin();
  const [materials, topics] = await Promise.all([
    prisma.studyMaterial.findMany({
      include: { topic: { include: { subtest: true } } },
      orderBy: { orderNumber: "asc" },
    }),
    prisma.topic.findMany({
      include: { subtest: { select: { code: true } } },
      orderBy: { slug: "asc" },
    }),
  ]);

  return (
    <AppShell user={user} mode="admin" title="CMS Materi Bacaan">
      <AdminMaterialsClient
        materials={materials.map((m) => ({
          id: m.id,
          title: m.title,
          slug: m.slug,
          topicName: m.topic.name,
          subtestCode: m.topic.subtest.code,
          estimatedReadMin: m.estimatedReadMin,
          isPublished: m.isPublished,
        }))}
        topics={topics.map((t) => ({
          id: t.id,
          name: t.name,
          subtestCode: t.subtest.code,
        }))}
      />
    </AppShell>
  );
}
