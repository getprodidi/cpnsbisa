import React from "react";
import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { requireUser } from "@/lib/auth";
import { AppShell } from "@/components/AppShell";
import { StartExamButton } from "@/components/StartExamButton";
import { SkbRequestBoard } from "@/components/SkbRequestBoard";
import { getBknJabatanCatalog, SKB_MATERIAL_SLUG_BY_FORMASI } from "@/lib/casn-formasi";
import { SkbFormasiFilter } from "./SkbFormasiFilter";
import { BknJabatanSkbFinder } from "./BknJabatanSkbFinder";

export const dynamic = "force-dynamic";

export default async function TryoutsSkbPage({
  searchParams,
}: {
  searchParams: Promise<{ formasi?: string }>;
}) {
  const user = await requireUser();
  const { formasi } = await searchParams;
  const activeSlug = formasi || "all";

  const [formasiList, packages, userAttempts, bknCatalog] = await Promise.all([
    prisma.formasi.findMany({
      include: {
        _count: {
          select: {
            packages: { where: { isPublished: true, type: "SKB" } },
          },
        },
      },
      orderBy: { name: "asc" },
    }),
    prisma.examPackage.findMany({
      where: {
        isPublished: true,
        type: "SKB",
        ...(activeSlug !== "all" ? { formasi: { slug: activeSlug } } : {}),
      },
      include: {
        formasi: true,
        _count: { select: { questions: true } },
      },
      orderBy: { createdAt: "asc" },
    }),
    prisma.examAttempt.findMany({
      where: { userId: user.id },
      orderBy: { startedAt: "desc" },
    }),
    getBknJabatanCatalog().catch(() => []),
  ]);

  const targetFormasi = user.targetFormasi
    ? { slug: user.targetFormasi.slug, name: user.targetFormasi.name }
    : null;
  const now = new Date();

  return (
    <AppShell user={user} mode="member" title="Latihan SKB per Formasi">
      <div className="space-y-4 sm:space-y-6">
        <div className="bg-white dark:bg-[#131917] border border-[#E5E3DB] dark:border-[#25302C] shadow-[var(--shadow-border)] rounded-2xl p-4 sm:p-5 flex flex-col xl:flex-row xl:items-center justify-between gap-3.5 sm:gap-4">
          <div className="space-y-0.5 min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <h2 className="font-editorial text-lg sm:text-xl font-bold">Pilih Rumpun Formasi SKB</h2>
              <span className="px-2 py-0.5 rounded-full bg-[#EBF3EF] dark:bg-[#172420] text-[#0F6855] dark:text-[#5EEAD4] text-xs font-bold tabular-nums">
                {packages.length} Paket
              </span>
            </div>
            <p className="text-xs sm:text-sm text-[#3B4A45] dark:text-[#9FB2AA]">
              Soal kompetensi teknis untuk {formasiList.length} rumpun formasi SKB sesuai regulasi
              dan seluruh jabatan resmi API BKN 2026.
            </p>
          </div>

          <SkbFormasiFilter
            formasiList={formasiList.map((f) => ({
              id: f.id,
              name: f.name,
              slug: f.slug,
              packageCount: f._count.packages,
            }))}
            activeSlug={activeSlug}
            targetFormasi={targetFormasi}
          />
        </div>

        <BknJabatanSkbFinder
          items={bknCatalog}
          activeFormasiSlug={activeSlug}
          formasiCount={formasiList.length}
        />

        {packages.length === 0 ? (
          <div className="bg-white dark:bg-[#131917] border border-[#E5E3DB] dark:border-[#25302C] rounded-2xl p-6 sm:p-8 text-center space-y-2">
            <p className="font-bold">Belum ada paket SKB untuk formasi ini.</p>
            <Link
              href="/tryouts/skb"
              className="inline-flex items-center justify-center min-h-[44px] px-3 text-sm font-semibold text-[#117560] dark:text-[#5EEAD4] hover:underline"
            >
              Lihat semua formasi SKB
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-5">
            {packages.map((pkg) => {
              const pkgAttempts = userAttempts.filter((a) => a.packageId === pkg.id);
              const openAttempt = pkgAttempts.find(
                (a) => a.status === "IN_PROGRESS" && !a.strictMode && a.expiresAt > now
              );
              const best = pkgAttempts
                .filter((a) => a.status === "SUBMITTED")
                .sort((a, b) => b.totalScore - a.totalScore)[0];
              const isTargetPkg = pkg.formasiId && pkg.formasiId === user.targetFormasiId;

              return (
                <article
                  key={pkg.id}
                  className={`bg-white dark:bg-[#131917] border shadow-[var(--shadow-border)] rounded-2xl p-4 sm:p-6 flex flex-col justify-between gap-4 sm:gap-5 ${
                    isTargetPkg
                      ? "border-[#117560] dark:border-[#5EEAD4]"
                      : "border-[#E5E3DB] dark:border-[#25302C]"
                  }`}
                >
                  <div className="space-y-2.5 sm:space-y-3">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="px-2.5 py-0.5 rounded-md bg-[#EBF3EF] dark:bg-[#172420] text-[#0F6855] dark:text-[#7FD9C8] text-xs font-semibold">
                        {pkg.formasi?.name || "SKB Umum"}
                      </span>
                      {best ? (
                        <span className="px-2.5 py-0.5 rounded-md bg-[#EBF3EF] dark:bg-[#172420] text-[#0F6855] dark:text-[#6EE0CC] border border-[#C6DED4] dark:border-[#2A423A] text-xs font-bold tabular-nums">
                          Skor Terbaik: {best.totalScore}
                        </span>
                      ) : (
                        <span className="px-2.5 py-0.5 rounded-md bg-[#F3F2EC] dark:bg-[#1B2320] text-[#525E59] dark:text-[#9FB2AA] border border-[#E5E3DB] dark:border-[#25302C] text-xs font-semibold">
                          GRATIS
                        </span>
                      )}
                    </div>
                    <h3 className="text-base sm:text-lg font-extrabold leading-snug">{pkg.title}</h3>
                    <p className="text-xs sm:text-sm text-[#3B4A45] dark:text-[#9FB2AA] leading-relaxed">
                      {pkg.description}
                    </p>
                    <p className="text-xs font-medium text-[#3B4A45] dark:text-[#9FB2AA]">
                      {pkg._count.questions} soal terverifikasi • Durasi {pkg.durationMinutes} menit
                    </p>
                  </div>

                  <div className="pt-3.5 sm:pt-4 border-t border-[#E5E3DB] dark:border-[#25302C] flex flex-col sm:flex-row sm:flex-wrap sm:items-center sm:justify-between gap-2.5 sm:gap-3">
                    {openAttempt ? (
                      <Link
                        href={`/exam/${openAttempt.id}`}
                        className="w-full sm:w-auto inline-flex items-center justify-center min-h-[46px] sm:min-h-[44px] px-4 rounded-xl bg-[#B45309] hover:bg-[#92400E] active:scale-[0.98] text-white text-sm font-semibold transition-[transform,background-color]"
                      >
                        Lanjutkan Sesi Berjalan
                      </Link>
                    ) : (
                      <StartExamButton
                        packageId={pkg.id}
                        label={best ? "Latihan Ulang SKB" : "Mulai Latihan SKB"}
                        forceNew={Boolean(best)}
                        allowNetraDuration={pkg.durationMinutes === 90}
                        netraMinutes={120}
                      />
                    )}
                    <div className="flex flex-wrap items-center gap-2">
                      {pkg.formasi?.slug && SKB_MATERIAL_SLUG_BY_FORMASI[pkg.formasi.slug] && (
                        <Link
                          href={`/materials/${SKB_MATERIAL_SLUG_BY_FORMASI[pkg.formasi.slug]}`}
                          className="flex-1 sm:flex-initial inline-flex items-center justify-center min-h-[44px] px-3.5 rounded-xl border border-[#E5E3DB] dark:border-[#25302C] bg-[#FAF9F5] dark:bg-[#1B2320] hover:border-[#117560] text-xs font-bold text-[#24322D] dark:text-[#D8E2DD] transition-colors"
                        >
                          Baca Kisi-kisi
                        </Link>
                      )}
                      {best && (
                        <Link
                          href={`/history/${best.id}/review`}
                          className="flex-1 sm:flex-initial inline-flex items-center justify-center min-h-[44px] px-3.5 rounded-xl border border-[#E5E3DB] dark:border-[#25302C] bg-[#FAF9F5] dark:bg-[#1B2320] hover:border-[#117560] active:bg-[#EBF3EF] dark:active:bg-[#172420] text-xs font-bold text-[#117560] dark:text-[#5EEAD4] transition-colors"
                        >
                          Pembahasan
                        </Link>
                      )}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}

        {/* Board Request & Upvote Soal SKB */}
        <SkbRequestBoard />
      </div>
    </AppShell>
  );
}
