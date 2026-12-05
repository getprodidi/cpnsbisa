import React from "react";
import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { requireUser } from "@/lib/auth";
import { AppShell } from "@/components/AppShell";
import { WrongDrillClient, WrongDrillQuestion } from "./WrongDrillClient";
import { getLockedQuestionFilters } from "@/lib/question-guard";

export const dynamic = "force-dynamic";

export default async function WrongDrillPage() {
  const user = await requireUser();

  const [rawWrongAnswers, rawBookmarks, locks] = await Promise.all([
    prisma.attemptAnswer.findMany({
      where: {
        attempt: { userId: user.id, status: "SUBMITTED" },
        OR: [{ selectedOptionId: null }, { selectedOption: { scoreWeight: { lt: 5 } } }],
      },
      include: {
        question: {
          include: {
            topic: { include: { subtest: true } },
            options: { orderBy: { label: "asc" } },
          },
        },
      },
      orderBy: { id: "desc" },
      take: 80,
    }),
    prisma.questionBookmark.findMany({
      where: { userId: user.id, question: { package: { isPublished: true } } },
      include: {
        question: {
          include: {
            topic: { include: { subtest: true } },
            options: { orderBy: { label: "asc" } },
          },
        },
      },
      orderBy: { createdAt: "desc" },
      take: 50,
    }),
    getLockedQuestionFilters(user.id),
  ]);

  const isLocked = (q: { id: string; packageId: string }) =>
    user.role !== "ADMIN" &&
    (locks.lockedPackageIds.has(q.packageId) || locks.lockedQuestionIds.has(q.id));

  const wrongAnswers = rawWrongAnswers.filter((a) => !isLocked(a.question));
  const bookmarks = rawBookmarks.filter((b) => !isLocked(b.question));

  const seen = new Map<string, WrongDrillQuestion>();

  for (const ans of wrongAnswers) {
    const q = ans.question;
    if (!seen.has(q.id)) {
      seen.set(q.id, {
        id: q.id,
        subtestCode: q.topic.subtest.code,
        topicName: q.topic.name,
        sourceNote: q.sourceNote,
        content: q.content,
        explanation: q.explanation,
        origin: "WRONG",
        options: q.options.map((o) => ({
          id: o.id,
          label: o.label,
          content: o.content,
          scoreWeight: o.scoreWeight,
        })),
      });
    }
  }

  for (const bm of bookmarks) {
    const q = bm.question;
    if (!seen.has(q.id)) {
      seen.set(q.id, {
        id: q.id,
        subtestCode: q.topic.subtest.code,
        topicName: q.topic.name,
        sourceNote: q.sourceNote,
        content: q.content,
        explanation: q.explanation,
        origin: "BOOKMARK",
        options: q.options.map((o) => ({
          id: o.id,
          label: o.label,
          content: o.content,
          scoreWeight: o.scoreWeight,
        })),
      });
    }
  }

  return (
    <AppShell user={user} mode="member" title="Smart Review Drill">
      <div className="space-y-4">
        <Link
          href="/bookmarks"
          className="inline-flex items-center min-h-[44px] text-sm font-semibold text-[#117560] dark:text-[#5EEAD4] hover:underline"
        >
          Kembali ke Bookmark &amp; Soal Salah
        </Link>
        <WrongDrillClient questions={Array.from(seen.values())} />
      </div>
    </AppShell>
  );
}
