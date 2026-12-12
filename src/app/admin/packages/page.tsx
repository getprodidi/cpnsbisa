import React from "react";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/auth";
import { AppShell } from "@/components/AppShell";
import { AdminPackagesClient } from "./AdminPackagesClient";

export const dynamic = "force-dynamic";

export default async function AdminPackagesPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>;
}) {
  const [user, { q }] = await Promise.all([requireAdmin(), searchParams]);
  const [packages, formasiList] = await Promise.all([
    prisma.examPackage.findMany({
      include: {
        formasi: { select: { name: true } },
        _count: { select: { questions: true, attempts: true } },
      },
      orderBy: { createdAt: "desc" },
    }),
    prisma.formasi.findMany({ select: { id: true, name: true }, orderBy: { name: "asc" } }),
  ]);

  return (
    <AppShell user={user} mode="admin" title="Kelola Paket Tryout">
      <AdminPackagesClient
        initialQuery={(q || "").trim()}
        packages={packages.map((p) => ({
          id: p.id,
          title: p.title,
          type: p.type,
          durationMinutes: p.durationMinutes,
          isPublished: p.isPublished,
          formasiName: p.formasi?.name ?? null,
          questionCount: p._count.questions,
          attemptCount: p._count.attempts,
        }))}
        formasiList={formasiList}
      />
    </AppShell>
  );
}
