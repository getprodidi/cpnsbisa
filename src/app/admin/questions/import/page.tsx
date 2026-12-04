import React from "react";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/auth";
import { AppShell } from "@/components/AppShell";
import { BulkImportClient } from "./BulkImportClient";

export const dynamic = "force-dynamic";

export default async function AdminBulkImportPage() {
  const user = await requireAdmin();
  const [packages, topics] = await Promise.all([
    prisma.examPackage.findMany({
      select: { id: true, title: true },
      orderBy: { createdAt: "desc" },
    }),
    prisma.topic.findMany({
      include: { subtest: { select: { code: true } } },
      orderBy: { slug: "asc" },
    }),
  ]);

  return (
    <AppShell user={user} mode="admin" title="Import Bank Soal">
      <BulkImportClient
        packages={packages}
        topics={topics.map((t) => ({
          slug: t.slug,
          name: t.name,
          subtestCode: t.subtest.code,
        }))}
      />
    </AppShell>
  );
}
