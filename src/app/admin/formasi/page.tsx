import React from "react";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/auth";
import { AppShell } from "@/components/AppShell";
import { AdminFormasiClient } from "./AdminFormasiClient";

export const dynamic = "force-dynamic";

export default async function AdminFormasiPage() {
  const user = await requireAdmin();
  const formasiList = await prisma.formasi.findMany({
    include: { _count: { select: { packages: true, users: true } } },
    orderBy: { name: "asc" },
  });

  return (
    <AppShell user={user} mode="admin" title="Kelola Formasi SKB">
      <AdminFormasiClient
        formasiList={formasiList.map((f) => ({
          id: f.id,
          name: f.name,
          slug: f.slug,
          description: f.description,
          packageCount: f._count.packages,
          userCount: f._count.users,
        }))}
      />
    </AppShell>
  );
}
