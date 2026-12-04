import React from "react";
import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { requireUser } from "@/lib/auth";
import { AppShell } from "@/components/AppShell";
import { getLockedQuestionFilters } from "@/lib/question-guard";
import { QuestionStem } from "@/components/FiguralDisplay";

export const dynamic = "force-dynamic";

export default async function BookmarksPage() {
  const user = await requireUser();

  const [rawBookmarks, rawWrongAnswers, locks] = await Promise.all([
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
    }),
    prisma.attemptAnswer.findMany({
      where: {
        attempt: { userId: user.id, status: "SUBMITTED" },
        OR: [{ selectedOptionId: null }, { selectedOption: { scoreWeight: { lt: 5 } } }],
      },
      include: {
        selectedOption: true,
        question: {
          include: {
            topic: { include: { subtest: true } },
            options: { orderBy: { label: "asc" } },
          },
        },
      },
      orderBy: { id: "desc" },
      take: 25,
    }),
    getLockedQuestionFilters(user.id),
  ]);

  const isLocked = (q: { id: string; packageId: string }) =>
    user.role !== "ADMIN" &&
    (locks.lockedPackageIds.has(q.packageId) || locks.lockedQuestionIds.has(q.id));

  const bookmarks = rawBookmarks.filter((bm) => !isLocked(bm.question));
  const wrongAnswers = rawWrongAnswers.filter((ans) => !isLocked(ans.question));

  // Deduplicate wrong questions by questionId
  const uniqueWrongMap = new Map<string, (typeof wrongAnswers)[number]>();
  for (const ans of wrongAnswers) {
    if (!uniqueWrongMap.has(ans.questionId)) {
      uniqueWrongMap.set(ans.questionId, ans);
    }
  }
  const uniqueWrong = Array.from(uniqueWrongMap.values());

  return (
    <AppShell user={user} mode="member" title="Bookmark & Soal Pernah Salah">
      <div className="space-y-8">
        {/* Bookmarked Questions */}
        <section className="space-y-4">
          <div>
            <h2 className="text-lg font-extrabold">Soal Tersimpan (Bookmark)</h2>
            <p className="text-sm text-[#475569] dark:text-[#94A3B8]">
              Simpan soal penting dari halaman Pembahasan agar mudah diulang sebelum hari ujian.
            </p>
          </div>

          {bookmarks.length === 0 ? (
            <div className="bg-white dark:bg-[#111827] border border-[#DCE4F0] dark:border-[#263348] rounded-2xl p-6 text-center space-y-2">
              <p className="text-sm font-semibold">Belum ada soal yang disimpan ke Bookmark.</p>
              <p className="text-xs text-[#475569] dark:text-[#94A3B8]">
                Klik tombol Bookmark pada halaman pembahasan soal setelah menyelesaikan simulasi CAT.
              </p>
            </div>
          ) : (
            <div className="space-y-3">
              {bookmarks.map((bm) => {
                const bestOpt = bm.question.options.find((o) => o.scoreWeight === 5);
                return (
                  <article
                    key={bm.id}
                    className="bg-white dark:bg-[#111827] border border-[#DCE4F0] dark:border-[#263348] rounded-2xl p-5 space-y-2.5"
                  >
                    <span className="inline-block px-2.5 py-0.5 rounded bg-[#E8F1FD] dark:bg-[#172554] text-[#174AC0] dark:text-[#60A5FA] text-xs font-bold">
                      {bm.question.topic.subtest.code}: {bm.question.topic.name}
                    </span>
                    <QuestionStem
                      content={bm.question.content}
                      textClassName="text-sm font-semibold leading-relaxed whitespace-pre-line"
                    />
                    {bestOpt && (
                      <p className="text-xs font-bold text-[#15803D] dark:text-[#4ADE80]">
                        Kunci (+5): {bestOpt.label}. {bestOpt.content}
                      </p>
                    )}
                    <p className="text-xs text-[#475569] dark:text-[#94A3B8] leading-relaxed">
                      {bm.question.explanation}
                    </p>
                  </article>
                );
              })}
            </div>
          )}
        </section>

        {/* Previously Wrong / Non-Max Questions */}
        <section className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className="text-lg font-extrabold">Bank Ulang Soal yang Pernah Salah / Belum Poin 5</h2>
              <p className="text-sm text-[#475569] dark:text-[#94A3B8]">
                Otomatis dikumpulkan dari riwayat tryout kamu untuk dipelajari kembali.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2.5">
              {(uniqueWrong.length > 0 || bookmarks.length > 0) && (
                <Link
                  href="/drill/wrong"
                  prefetch={false}
                  className="inline-flex items-center justify-center min-h-[44px] px-4 rounded-lg bg-[#D9FA4D] hover:bg-[#C8F03A] text-[#111318] text-xs font-extrabold transition-colors"
                >
                  Mulai Smart Drill Soal Salah &amp; Bookmark
                </Link>
              )}
              <Link
                href="/tryouts/skd"
                className="inline-flex items-center min-h-[44px] text-sm font-semibold text-[#1D5CE5] dark:text-[#60A5FA] hover:underline"
              >
                Latihan Ulang CAT
              </Link>
            </div>
          </div>

          {uniqueWrong.length === 0 ? (
            <div className="bg-white dark:bg-[#111827] border border-[#DCE4F0] dark:border-[#263348] rounded-2xl p-6 text-center">
              <p className="text-sm font-semibold">Belum ada daftar soal salah yang perlu diulang.</p>
            </div>
          ) : (
            <div className="space-y-3">
              {uniqueWrong.map((item) => {
                const bestOpt = item.question.options.find((o) => o.scoreWeight === 5);
                return (
                  <article
                    key={item.id}
                    className="bg-white dark:bg-[#111827] border border-[#DCE4F0] dark:border-[#263348] rounded-2xl p-5 space-y-2.5"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="px-2.5 py-0.5 rounded bg-[#E8F1FD] dark:bg-[#172554] text-[#174AC0] dark:text-[#60A5FA] text-xs font-bold">
                        {item.question.topic.subtest.code}: {item.question.topic.name}
                      </span>
                      <span className="px-2.5 py-0.5 rounded bg-[#FEE2E2] dark:bg-red-950/50 text-[#B91C1C] dark:text-[#F87171] text-xs font-bold">
                        Jawabanmu: {item.selectedOption ? `${item.selectedOption.label} (+${item.selectedOption.scoreWeight})` : "Kosong (0)"}
                      </span>
                    </div>
                    <QuestionStem
                      content={item.question.content}
                      textClassName="text-sm font-semibold leading-relaxed whitespace-pre-line"
                    />
                    {bestOpt && (
                      <p className="text-xs font-bold text-[#15803D] dark:text-[#4ADE80]">
                        Jawaban Terbaik (+5): {bestOpt.label}. {bestOpt.content}
                      </p>
                    )}
                    <p className="text-xs text-[#475569] dark:text-[#94A3B8] leading-relaxed">
                      {item.question.explanation}
                    </p>
                  </article>
                );
              })}
            </div>
          )}
        </section>
      </div>
    </AppShell>
  );
}
