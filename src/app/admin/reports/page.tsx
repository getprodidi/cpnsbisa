import React from "react";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/auth";
import { AppShell } from "@/components/AppShell";
import { AdminReportsClient } from "./AdminReportsClient";

export const dynamic = "force-dynamic";

export default async function AdminReportsPage() {
  const user = await requireAdmin();
  const [reports, comments] = await Promise.all([
    prisma.questionReport.findMany({
      include: {
        user: { select: { name: true } },
        question: { select: { content: true } },
      },
      orderBy: { createdAt: "desc" },
      take: 30,
    }),
    prisma.questionComment.findMany({
      include: {
        user: { select: { name: true } },
        question: { select: { content: true } },
      },
      orderBy: { createdAt: "desc" },
      take: 30,
    }),
  ]);

  return (
    <AppShell user={user} mode="admin" title="Moderasi Laporan & Diskusi">
      <AdminReportsClient
        reports={reports.map((r) => ({
          id: r.id,
          reason: r.reason,
          status: r.status,
          createdAt: r.createdAt.toISOString(),
          reporterName: r.user.name,
          questionSnippet: r.question.content.replace(/\[VISUAL:[^\]]+\]/g, "[Diagram Visual]").trim(),
        }))}
        comments={comments.map((c) => ({
          id: c.id,
          body: c.body,
          isPinned: c.isPinned,
          authorName: c.user.name,
          questionSnippet: c.question.content.replace(/\[VISUAL:[^\]]+\]/g, "[Diagram Visual]").trim(),
          createdAt: c.createdAt.toISOString(),
        }))}
      />
    </AppShell>
  );
}
