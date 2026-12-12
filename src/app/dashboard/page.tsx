import React from "react";
import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { requireUser } from "@/lib/auth";
import { AppShell } from "@/components/AppShell";
import { EditorialCta } from "@/components/EditorialCta";
import { EmailVerifyBanner } from "@/components/EmailVerifyBanner";
import { PejuangBadgesCard } from "@/components/PejuangBadgesCard";
import { computePejuangBadges } from "@/lib/pejuang-badges";
import {
  IconAnimatedCheckAll,
  IconArrowRight,
  IconBookmark,
  IconBook,
  IconCalculator,
  IconCalendar,
  IconChart,
  IconChat,
  IconCheckCircle,
  IconDuel,
  IconExam,
  IconSearch,
  IconTarget,
  IconTrophy,
  IconUpload,
} from "@/components/Icons";
import { computeStreak, formatTodayIso, SubtestScoreMap } from "@/lib/scoring";
import { getTodayWibIso } from "@/lib/daily-quiz";
import { sanitizeSafeHref } from "@/lib/safe-redirect";
import { getCasnNasionalSchedule } from "@/lib/bkn-tahapan";
import { findBknPelamarByInstansi, BKN_PELAMAR_2026_SHORT_AS_OF } from "@/lib/bkn-pelamar-2026";
import { INSTANSI_SEO_LIST } from "@/lib/seo-catalog";
import { getInstansiLogoPath } from "@/lib/instansi-logos";

export const dynamic = "force-dynamic";

const DAY_INITIAL_ID = ["M", "S", "S", "R", "K", "J", "S"];
const DAY_SHORT_ID = ["Min", "Sen", "Sel", "Rab", "Kam", "Jum", "Sab"];

export default async function MemberDashboardPage() {
  const user = await requireUser();
  const todayIso = formatTodayIso();

  const [
    attempts,
    totalMaterials,
    completedMaterials,
    activities,
    bookmarkCount,
    unreadMaterials,
    activeAnnouncements,
    todayDailyQuiz,
    nasionalSchedule,
    latestVerifyTok,
    totalDailyQuizzes,
    duelCount,
    studyRoomCount,
  ] = await Promise.all([
    prisma.examAttempt.findMany({
      where: { userId: user.id },
      include: { package: { select: { id: true, title: true, slug: true, type: true } } },
      orderBy: { startedAt: "desc" },
      take: 25,
    }),
    prisma.studyMaterial.count({ where: { isPublished: true } }),
    prisma.userMaterialProgress.count({ where: { userId: user.id, isCompleted: true } }),
    prisma.studyActivity.findMany({
      where: { userId: user.id },
      orderBy: { activityDate: "desc" },
      take: 30,
    }),
    prisma.questionBookmark.count({ where: { userId: user.id } }),
    prisma.studyMaterial.findMany({
      where: {
        isPublished: true,
        progress: { none: { userId: user.id, isCompleted: true } },
      },
      include: { topic: { include: { subtest: true } } },
      orderBy: { orderNumber: "asc" },
      take: 3,
    }),
    prisma.announcement.findMany({
      where: { isActive: true },
      orderBy: { createdAt: "desc" },
      take: 1,
    }),
    prisma.dailyQuizAttempt.findUnique({
      where: { userId_quizDate: { userId: user.id, quizDate: getTodayWibIso() } },
    }),
    getCasnNasionalSchedule().catch(() => null),
    user.emailVerifiedAt
      ? Promise.resolve(null)
      : prisma.authEmailToken.findFirst({
          where: { userId: user.id, purpose: "VERIFY_EMAIL" },
          orderBy: { createdAt: "desc" },
          select: { createdAt: true },
        }),
    prisma.dailyQuizAttempt.count({ where: { userId: user.id } }),
    prisma.duelRoom.count({
      where: { OR: [{ hostId: user.id }, { opponentId: user.id }] },
    }),
    prisma.studyRoomParticipant.count({ where: { userId: user.id } }),
  ]);

  const submittedAttempts = attempts.filter((a) => a.status === "SUBMITTED");
  const skdAttempts = submittedAttempts.filter((a) => a.package.type === "SKD");
  const avgSkd =
    skdAttempts.length > 0
      ? Math.round(skdAttempts.reduce((s, a) => s + a.totalScore, 0) / skdAttempts.length)
      : null;

  const activeResumableAttempt = attempts.find(
    (a) => a.status === "IN_PROGRESS" && !a.strictMode
  );

  const passedCount = submittedAttempts.filter((a) => a.isPassed).length;
  const passRate =
    submittedAttempts.length > 0
      ? Math.round((passedCount / submittedAttempts.length) * 100)
      : 0;

  const activityDates = activities.map((a) => a.activityDate);
  const streak = computeStreak(activityDates);
  const todayActivity = activities.find((a) => a.activityDate === todayIso);
  const todayQuestions = todayActivity?.questionsAnswered ?? 0;

  // Subtest mastery aggregation from submitted attempts
  const subtestTotals: Record<string, { earned: number; max: number }> = {
    TWK: { earned: 0, max: 0 },
    TIU: { earned: 0, max: 0 },
    TKP: { earned: 0, max: 0 },
    SKB: { earned: 0, max: 0 },
  };
  for (const att of submittedAttempts) {
    try {
      const map = JSON.parse(att.subtestScoresJson) as SubtestScoreMap;
      for (const [code, val] of Object.entries(map)) {
        if (!subtestTotals[code]) subtestTotals[code] = { earned: 0, max: 0 };
        subtestTotals[code].earned += val.score;
        subtestTotals[code].max += val.maxScore;
      }
    } catch {
      // Ignore malformed JSON
    }
  }

  // Last 14 calendar days in WIB (UTC+7)
  const activitySet = new Set(activityDates);
  const wibOffsetMs = 7 * 60 * 60 * 1000;
  const oneDayMs = 24 * 60 * 60 * 1000;
  const nowMs = Date.now();
  const last14Days = Array.from({ length: 14 }, (_, idx) => {
    const dtWib = new Date(nowMs + wibOffsetMs - (13 - idx) * oneDayMs);
    const iso = `${dtWib.getUTCFullYear()}-${String(dtWib.getUTCMonth() + 1).padStart(2, "0")}-${String(dtWib.getUTCDate()).padStart(2, "0")}`;
    const dow = dtWib.getUTCDay();
    return {
      iso,
      dayNum: dtWib.getUTCDate(),
      dayInitial: DAY_INITIAL_ID[dow],
      dayShort: DAY_SHORT_ID[dow],
      active: activitySet.has(iso),
      isToday: iso === todayIso,
    };
  });
  const last7Days = last14Days.slice(-7);
  const active7Count = last7Days.filter((d) => d.active).length;
  const active14Count = last14Days.filter((d) => d.active).length;
  const active14Pct = Math.round((active14Count / 14) * 100);

  const dailyGoalTotal = Math.max(1, user.dailyTargetQuestions || 20);
  const dailyGoalPct = Math.min(100, Math.round((todayQuestions / dailyGoalTotal) * 100));

  const materialPct =
    totalMaterials > 0 ? Math.round((completedMaterials / totalMaterials) * 100) : 0;

  const donutRadius = 42;
  const donutCircumference = 2 * Math.PI * donutRadius;
  const donutOffset = donutCircumference - (passRate / 100) * donutCircumference;

  // Compute upcoming SKD milestone days from live BKN tahapan schedule
  const skdStage = nasionalSchedule?.tahapan?.find((t) =>
    /pelaksanaan\s+skd/i.test(t.nama)
  );
  let skdDaysRemaining: number | null = null;
  if (skdStage?.tanggalMulaiIso) {
    const targetMs = new Date(skdStage.tanggalMulaiIso).getTime();
    if (!Number.isNaN(targetMs) && targetMs > nowMs) {
      skdDaysRemaining = Math.ceil((targetMs - nowMs) / oneDayMs);
    }
  }

  const todayLabelWib = new Date(nowMs).toLocaleDateString("id-ID", {
    weekday: "long",
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "Asia/Jakarta",
  });

  const latestAnnouncement = activeAnnouncements[0] ?? null;
  const nextUnreadMaterial = unreadMaterials[0] ?? null;

  const targetInstansiNorm = (user.targetInstansi || "").trim().toLowerCase();
  const matchedInstansiSeo = targetInstansiNorm
    ? INSTANSI_SEO_LIST.find(
        (i) =>
          i.canonicalName.toLowerCase() === targetInstansiNorm ||
          i.shortName.toLowerCase() === targetInstansiNorm ||
          targetInstansiNorm.includes(i.shortName.toLowerCase()) ||
          i.canonicalName.toLowerCase().includes(targetInstansiNorm)
      ) ?? null
    : null;
  const matchedInstansiPelamar = matchedInstansiSeo
    ? findBknPelamarByInstansi(matchedInstansiSeo.canonicalName)
    : null;
  const matchedInstansiLogo = matchedInstansiSeo
    ? getInstansiLogoPath(matchedInstansiSeo.canonicalName)
    : null;

  const emailVerified = Boolean(user.emailVerifiedAt);
  const emailServiceReady = Boolean(process.env.RESEND_API_KEY?.trim());
  const verifyCooldownSec = latestVerifyTok
    ? Math.max(0, Math.ceil((60_000 - (Date.now() - latestVerifyTok.createdAt.getTime())) / 1000))
    : 0;

  const pejuangBadges = computePejuangBadges({
    emailVerified,
    hasTarget: Boolean(user.targetInstansi || user.targetFormasiId),
    submittedAttemptCount: submittedAttempts.length,
    passedAttemptCount: passedCount,
    hotsAttemptCount: submittedAttempts.filter((a) => /hots/i.test(a.package.slug)).length,
    dailyQuizCount: totalDailyQuizzes,
    completedMaterials,
    streakDays: streak,
    activeDaysCount: activities.length,
    arenaParticipationCount: duelCount + studyRoomCount,
  });

  const isNewMember = submittedAttempts.length === 0 && !activeResumableAttempt;

  const kpiStatsSection = (
    <section aria-label="Ringkasan statistik belajar" className="grid grid-cols-2 xl:grid-cols-4 gap-3 sm:gap-4">
      <div className="bg-white dark:bg-[#131917] border border-[#E5E3DB] dark:border-[#25302C] shadow-[var(--shadow-border)] rounded-xl p-4 space-y-1.5">
        <div className="flex items-center justify-between gap-2">
          <p className="text-xs font-medium text-[#525E59] dark:text-[#9FB2AA] truncate">
            Rata-rata SKD
          </p>
          <IconExam aria-hidden="true" className="w-4 h-4 text-[#525E59] dark:text-[#9FB2AA] shrink-0" />
        </div>
        <p className="text-2xl sm:text-[26px] font-extrabold tracking-tight tabular-nums text-[#101A17] dark:text-[#F2F7F4]">
          {avgSkd !== null ? avgSkd : "-"}
        </p>
        <p className="text-xs text-[#525E59] dark:text-[#9FB2AA] tabular-nums truncate">
          {skdAttempts.length} sesi SKD selesai
        </p>
      </div>

      <div className="bg-white dark:bg-[#131917] border border-[#E5E3DB] dark:border-[#25302C] shadow-[var(--shadow-border)] rounded-xl p-4 space-y-1.5">
        <div className="flex items-center justify-between gap-2">
          <p className="text-xs font-medium text-[#525E59] dark:text-[#9FB2AA] truncate">
            Tryout Selesai
          </p>
          <IconCheckCircle aria-hidden="true" className="w-4 h-4 text-[#525E59] dark:text-[#9FB2AA] shrink-0" />
        </div>
        <p className="text-2xl sm:text-[26px] font-extrabold tracking-tight tabular-nums text-[#101A17] dark:text-[#F2F7F4]">
          {submittedAttempts.length}
        </p>
        <p className="text-xs text-[#525E59] dark:text-[#9FB2AA] tabular-nums truncate">
          {passedCount} kali lulus PG ({passRate}%)
        </p>
      </div>

      <div className="bg-white dark:bg-[#131917] border border-[#E5E3DB] dark:border-[#25302C] shadow-[var(--shadow-border)] rounded-xl p-4 space-y-1.5">
        <div className="flex items-center justify-between gap-2">
          <p className="text-xs font-medium text-[#525E59] dark:text-[#9FB2AA] truncate">
            Materi Terbaca
          </p>
          <IconBook aria-hidden="true" className="w-4 h-4 text-[#525E59] dark:text-[#9FB2AA] shrink-0" />
        </div>
        <p className="text-2xl sm:text-[26px] font-extrabold tracking-tight tabular-nums text-[#101A17] dark:text-[#F2F7F4]">
          {completedMaterials}/{totalMaterials}
        </p>
        <p className="text-xs text-[#525E59] dark:text-[#9FB2AA] tabular-nums truncate">
          {materialPct}% modul selesai
        </p>
      </div>

      <Link
        href="/bookmarks"
        className="group cpns-card-interactive bg-white dark:bg-[#131917] border border-[#E5E3DB] dark:border-[#25302C] hover:border-[#117560] rounded-xl p-4 space-y-1.5 active:scale-[0.96]"
      >
        <div className="flex items-center justify-between gap-2">
          <p className="text-xs font-medium text-[#525E59] dark:text-[#9FB2AA] truncate">
            Soal Tersimpan
          </p>
          <IconBookmark aria-hidden="true" className="w-4 h-4 text-[#525E59] dark:text-[#9FB2AA] group-hover:text-[#117560] dark:group-hover:text-[#5EEAD4] shrink-0 transition-colors" />
        </div>
        <p className="text-2xl sm:text-[26px] font-extrabold tracking-tight tabular-nums text-[#101A17] dark:text-[#F2F7F4]">
          {bookmarkCount}
        </p>
        <p className="text-xs text-[#0F6855] dark:text-[#5EEAD4] font-medium truncate">
          Review soal bookmark
        </p>
      </Link>
    </section>
  );

  const quickAccessSection = (
    <section className="bg-white dark:bg-[#131917] border border-[#E5E3DB] dark:border-[#25302C] shadow-[var(--shadow-border)] rounded-2xl p-4 sm:p-5 space-y-3.5">
      <div className="flex items-center justify-between gap-2">
        <h3 className="font-bold text-base text-[#101A17] dark:text-[#F2F7F4]">
          Akses Cepat 2026
        </h3>
        <span className="font-mono text-[11px] text-[#525E59] dark:text-[#8CA098]">
          8 alat populer
        </span>
      </div>
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
        {[
          { href: "/kuadran-emas", label: "Kuadran Emas", icon: <IconChart className="w-5 h-5" /> },
          { href: "/formasi", label: "Cari Formasi", icon: <IconSearch className="w-5 h-5" /> },
          { href: "/cek-tms", label: "Cek TMS 60d", icon: <IconBookmark className="w-5 h-5" /> },
          { href: "/generator-surat", label: "Surat CPNS", icon: <IconBook className="w-5 h-5" /> },
          { href: "/alat-berkas?tab=emeterai", label: "Cek e-Meterai", icon: <IconUpload className="w-5 h-5" /> },
          { href: "/tryout-akbar", label: "Tryout Akbar", icon: <IconTrophy className="w-5 h-5" /> },
          { href: "/kartu-target", label: "Kartu Target", icon: <IconTarget className="w-5 h-5" /> },
          { href: "/calculator", label: "Simulasi 3x", icon: <IconCalculator className="w-5 h-5" /> },
        ].map((tile) => (
          <Link
            key={tile.href}
            href={tile.href}
            className="group cpns-card-interactive p-3 rounded-xl bg-[#FAF9F5] dark:bg-[#1B2320] hover:border-[#117560] border border-[#E5E3DB] dark:border-[#25302C] flex flex-col items-center justify-center gap-2 text-center min-h-[82px] active:scale-[0.96]"
          >
            <span className="icon-squircle-emerald !rounded-lg w-9 h-9 transition-transform duration-150 ease-out group-hover:-translate-y-0.5">
              {tile.icon}
            </span>
            <span className="text-xs font-semibold text-[#101A17] dark:text-[#F2F7F4]">
              {tile.label}
            </span>
          </Link>
        ))}
      </div>
    </section>
  );

  const recommendedMaterialsSection = (
    <section className="bg-white dark:bg-[#131917] border border-[#E5E3DB] dark:border-[#25302C] shadow-[var(--shadow-border)] rounded-2xl p-4 sm:p-5 space-y-3.5">
      <div className="flex items-center justify-between gap-2">
        <h3 className="font-bold text-base text-[#101A17] dark:text-[#F2F7F4]">
          Rekomendasi Materi
        </h3>
        <Link
          href="/materials"
          className="inline-flex items-center min-h-[44px] px-2 text-xs font-semibold text-[#117560] dark:text-[#5EEAD4] hover:underline"
        >
          Semua Materi
        </Link>
      </div>

      {unreadMaterials.length === 0 ? (
        <div className="p-4 rounded-xl bg-[#DCFCE7] dark:bg-green-950/40 text-sm font-semibold text-[#15803D] dark:text-[#4ADE80]">
          Semua modul rangkuman sudah kamu selesaikan. Fokus pertajam kecepatan di Simulasi CAT!
        </div>
      ) : (
        <ul className="space-y-2.5">
          {unreadMaterials.map((m) => (
            <li key={m.id}>
              <Link
                href={`/materials/${m.slug}`}
                className="group cpns-card-interactive flex items-start gap-3 p-3 rounded-xl bg-[#FAF9F5] dark:bg-[#1B2320] hover:border-[#117560] border border-[#E5E3DB] dark:border-[#25302C] active:scale-[0.96]"
              >
                <span className="w-9 h-9 rounded-lg bg-[#EBF3EF] dark:bg-[#172420] text-[#0F6855] dark:text-[#5EEAD4] font-mono font-bold text-xs flex items-center justify-center shrink-0">
                  {m.topic.subtest.code}
                </span>
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-bold leading-snug text-[#101A17] dark:text-[#F2F7F4] group-hover:text-[#0F6855] dark:group-hover:text-[#5EEAD4] transition-colors">
                    {m.title}
                  </p>
                  <p className="text-xs text-[#525E59] dark:text-[#9FB2AA] mt-0.5 line-clamp-2">
                    {m.summary}
                  </p>
                  <p className="font-mono text-[11px] font-semibold text-[#0F6855] dark:text-[#5EEAD4] tabular-nums mt-1">
                    Estimasi baca {m.estimatedReadMin} menit
                  </p>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </section>
  );

  const passRateSection = (
    <section className="bg-white dark:bg-[#131917] border border-[#E5E3DB] dark:border-[#25302C] shadow-[var(--shadow-border)] rounded-2xl p-4 sm:p-5 space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="font-bold text-base text-[#101A17] dark:text-[#F2F7F4]">
          Tingkat Kelulusan PG
        </h3>
        <Link
          href="/progress"
          className="inline-flex items-center min-h-[44px] px-2 text-xs font-semibold text-[#117560] dark:text-[#5EEAD4] hover:underline"
        >
          Detail
        </Link>
      </div>
      <div className="flex items-center gap-5">
        <div className="relative w-24 h-24 sm:w-28 sm:h-28 shrink-0">
          <svg viewBox="0 0 100 100" className="w-full h-full -rotate-90" aria-hidden="true">
            <circle
              cx="50"
              cy="50"
              r={donutRadius}
              fill="none"
              stroke="currentColor"
              strokeWidth="10"
              className="text-[#E5E3DB] dark:text-[#25302C]"
            />
            <circle
              cx="50"
              cy="50"
              r={donutRadius}
              fill="none"
              stroke="currentColor"
              strokeWidth="10"
              strokeLinecap="round"
              strokeDasharray={donutCircumference}
              strokeDashoffset={donutOffset}
              className="text-[#117560] dark:text-[#5EEAD4]"
            />
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className="text-xl font-extrabold tabular-nums">{passRate}%</span>
            <span className="text-[10px] text-[#525E59] dark:text-[#9FB2AA]">Lulus PG</span>
          </div>
        </div>

        <div className="flex-1 space-y-2.5 text-xs">
          {(["TWK", "TIU", "TKP", "SKB"] as const).map((code) => {
            const st = subtestTotals[code];
            const pct = st && st.max > 0 ? Math.round((st.earned / st.max) * 100) : null;
            return (
              <div key={code} className="space-y-1">
                <div className="flex items-center justify-between">
                  <span className="font-mono font-bold text-[#101A17] dark:text-[#F2F7F4]">
                    {code}
                  </span>
                  <span className="tabular-nums text-[#525E59] dark:text-[#9FB2AA] font-medium">
                    {pct !== null ? `${pct}% akurasi` : "Belum dites"}
                  </span>
                </div>
                <div className="h-1.5 rounded-full bg-[#F3F2EC] dark:bg-[#1B2320] overflow-hidden">
                  <div
                    className="h-full rounded-full bg-[#117560] dark:bg-[#5EEAD4] transition-[width] duration-300 ease-out"
                    style={{ width: `${pct !== null ? Math.max(6, pct) : 0}%` }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );

  const consistencySection = (
    <section className="bg-white dark:bg-[#131917] border border-[#E5E3DB] dark:border-[#25302C] shadow-[var(--shadow-border)] rounded-2xl p-4 sm:p-5 space-y-3.5">
      <div className="flex items-center justify-between gap-2">
        <div>
          <h3 className="font-bold text-base text-[#101A17] dark:text-[#F2F7F4]">
            Konsistensi 14 Hari
          </h3>
          <p className="text-[11px] text-[#525E59] dark:text-[#9FB2AA] tabular-nums">
            {active14Count}/14 hari aktif ({active14Pct}% konsisten)
          </p>
        </div>
        <span className="px-2.5 py-1 rounded-lg bg-[#EBF3EF] dark:bg-[#172420] text-xs font-bold font-mono text-[#0F6855] dark:text-[#5EEAD4] tabular-nums shrink-0">
          {activities.length} hari total
        </span>
      </div>
      <div className="grid grid-cols-7 gap-1.5">
        {last14Days.map((d) => (
          <div
            key={d.iso}
            aria-label={`${d.iso}: ${d.active ? "Aktif belajar" : "Belum ada aktivitas"}`}
            title={`${d.iso}: ${d.active ? "Aktif belajar" : "Belum ada aktivitas"}`}
            className={`relative h-9 rounded-lg flex flex-col items-center justify-center text-xs font-bold tabular-nums border ${
              d.active
                ? "bg-[#117560] border-[#117560] text-white"
                : d.isToday
                  ? "border-2 border-dashed border-[#117560] text-[#117560] dark:text-[#5EEAD4] bg-[#EBF3EF] dark:bg-[#172420]"
                  : "bg-[#F3F2EC] dark:bg-[#1B2320] border-[#E5E3DB] dark:border-[#25302C] text-[#525E59] dark:text-[#9FB2AA]"
            }`}
          >
            <span>{d.dayNum}</span>
          </div>
        ))}
      </div>
    </section>
  );

  return (
    <AppShell user={user} mode="member" title="Dashboard Peserta">
      <div className="space-y-4 sm:space-y-5">
        {!emailVerified && (
          <EmailVerifyBanner
            email={user.email}
            emailServiceReady={emailServiceReady}
            returnPath="/dashboard"
            initialSent={Boolean(latestVerifyTok)}
            initialCooldownSec={verifyCooldownSec}
          />
        )}
        {/* Compact single-row announcement strip (never pushes hero or KPIs below the fold) */}
        {latestAnnouncement && (() => {
          const safeHref = sanitizeSafeHref(latestAnnouncement.ctaHref);
          const showStandaloneChangelog = safeHref !== "/changelog";
          return (
            <section
              aria-label="Pengumuman terbaru"
              className="rounded-xl bg-[#EBF3EF] dark:bg-[#172420] border border-[#C6DED4] dark:border-[#2A423A] px-3.5 py-2.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5"
            >
              <div className="flex items-center gap-2 min-w-0 flex-1 text-xs sm:text-[13px]">
                <span className="px-2 py-0.5 rounded-md bg-[#117560] text-white font-mono text-[10px] font-bold uppercase tracking-wider shrink-0">
                  {latestAnnouncement.badge}
                </span>
                <p className="truncate text-[#101A17] dark:text-[#F2F7F4]">
                  <strong className="font-bold">{latestAnnouncement.title}</strong>
                  <span className="hidden xl:inline text-[#3B4A45] dark:text-[#9FB2AA]">
                    {" "}· {latestAnnouncement.body}
                  </span>
                </p>
              </div>
              <div className="flex items-center gap-3 shrink-0 text-xs font-semibold">
                {latestAnnouncement.ctaLabel && safeHref && (
                  safeHref.startsWith("https://") ? (
                    <a
                      href={safeHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-[#0F6855] dark:text-[#5EEAD4] hover:underline whitespace-nowrap"
                    >
                      <span>{latestAnnouncement.ctaLabel}</span>
                      <IconArrowRight className="w-3.5 h-3.5" />
                    </a>
                  ) : (
                    <Link
                      href={safeHref}
                      prefetch={false}
                      className="inline-flex items-center gap-1 text-[#0F6855] dark:text-[#5EEAD4] hover:underline whitespace-nowrap"
                    >
                      <span>{latestAnnouncement.ctaLabel}</span>
                      <IconArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  )
                )}
                {showStandaloneChangelog && (
                  <Link
                    href="/changelog"
                    className="text-[#525E59] dark:text-[#9FB2AA] hover:text-[#101A17] dark:hover:text-[#F2F7F4] whitespace-nowrap"
                  >
                    Changelog
                  </Link>
                )}
              </div>
            </section>
          );
        })()}

        <header className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 pt-0.5">
          <div className="space-y-1 min-w-0">
            <h2 className="font-editorial text-2xl sm:text-[30px] font-bold text-[#101A17] dark:text-[#F2F7F4] tracking-[-0.02em] leading-tight">
              Selamat datang kembali, {user.name}
            </h2>
            <p className="text-xs sm:text-sm text-[#525E59] dark:text-[#9FB2AA] leading-relaxed">
              {user.targetFormasi
                ? `Target SKB: ${user.targetFormasi.name}${user.targetInstansi ? ` (${user.targetInstansi})` : ""}`
                : user.targetInstansi
                  ? `Target Instansi: ${user.targetInstansi}`
                  : (
                    <>
                      Belum atur target instansi &amp; formasi?{" "}
                      <Link href="/onboarding" className="font-semibold text-[#0F6855] dark:text-[#6EE0CC] hover:underline">
                        Atur sekarang (opsional)
                      </Link>
                    </>
                  )}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <Link
              href="/jadwal"
              className="inline-flex items-center gap-2 min-h-[44px] px-3.5 rounded-xl bg-white dark:bg-[#131917] border border-[#E5E3DB] dark:border-[#25302C] shadow-[var(--shadow-border)] hover:border-[#117560] text-xs font-semibold text-[#24322D] dark:text-[#D8E2DD] transition-[transform,border-color,color] duration-150 ease-out active:scale-[0.96]"
            >
              <IconCalendar className="w-3.5 h-3.5 text-[#117560] dark:text-[#5EEAD4]" />
              <span>{todayLabelWib}</span>
              {skdDaysRemaining !== null && (
                <>
                  <span className="text-[#C6DED4] dark:text-[#2A423A]">|</span>
                  <span className="font-mono font-bold text-[#0F6855] dark:text-[#5EEAD4] tabular-nums">
                    H-{skdDaysRemaining} SKD
                  </span>
                </>
              )}
            </Link>
          </div>
        </header>

        {matchedInstansiSeo && (
          <section
            aria-label="Ringkasan instansi incaran"
            className="rounded-2xl bg-white dark:bg-[#131917] border border-[#E5E3DB] dark:border-[#25302C] shadow-[var(--shadow-border)] px-4 sm:px-5 py-3.5 flex flex-col md:flex-row md:items-center justify-between gap-3"
          >
            <div className="flex items-center gap-3 min-w-0">
              {matchedInstansiLogo && (
                <div className="w-10 h-10 rounded-xl bg-white outline outline-1 -outline-offset-1 outline-black/10 dark:outline-white/10 p-1.5 flex items-center justify-center shrink-0">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={matchedInstansiLogo}
                    alt={`Logo ${matchedInstansiSeo.shortName}`}
                    width={40}
                    height={40}
                    className="w-full h-full object-contain rounded-md"
                  />
                </div>
              )}
              <div className="min-w-0">
                <p className="text-[11px] font-bold text-[#0F6855] dark:text-[#6EE0CC]">
                  Instansi Incaranmu • CASN 2026
                </p>
                <p className="text-sm font-bold text-[#101A17] dark:text-[#F2F7F4] truncate">
                  {matchedInstansiSeo.canonicalName}
                </p>
                {matchedInstansiPelamar && (
                  <p className="text-xs text-[#525E59] dark:text-[#9FB2AA] tabular-nums">
                    {new Intl.NumberFormat("id-ID").format(matchedInstansiPelamar.pelamar)} pelamar (
                    {new Intl.NumberFormat("id-ID").format(matchedInstansiPelamar.submit)} submit) • Rank #{matchedInstansiPelamar.rank}/23 ({BKN_PELAMAR_2026_SHORT_AS_OF})
                  </p>
                )}
              </div>
            </div>
            <div className="flex flex-wrap items-center gap-2 shrink-0">
              <Link
                href={`/kartu-target?instansi=${encodeURIComponent(matchedInstansiSeo.canonicalName)}`}
                className="inline-flex items-center justify-center min-h-[44px] px-3.5 rounded-xl bg-[#117560] hover:bg-[#0D5D4C] dark:bg-[#5EEAD4] dark:hover:bg-[#34D8C1] text-white dark:text-[#0C100F] text-xs font-bold transition-[transform,background-color] duration-150 ease-out active:scale-[0.96]"
              >
                Unduh Kartu Target PNG
              </Link>
              <Link
                href={`/formasi/${matchedInstansiSeo.slug}`}
                className="inline-flex items-center justify-center min-h-[44px] px-3.5 rounded-xl bg-[#EBF3EF] dark:bg-[#172420] border border-[#C6DED4] dark:border-[#2A423A] hover:border-[#117560] text-xs font-semibold text-[#0F6855] dark:text-[#7FD9C8] transition-[transform,border-color,background-color] duration-150 ease-out active:scale-[0.96]"
              >
                Detail Formasi &amp; Gaji
              </Link>
              <Link
                href={`/generator-surat?instansi=${encodeURIComponent(matchedInstansiSeo.canonicalName)}`}
                className="inline-flex items-center justify-center min-h-[44px] px-3.5 rounded-xl bg-[#FAF9F5] dark:bg-[#192220] border border-[#DDDAD0] dark:border-[#2C3A34] hover:border-[#117560] text-xs font-semibold text-[#101A17] dark:text-[#F2F7F4] transition-[transform,border-color,background-color] duration-150 ease-out active:scale-[0.96]"
              >
                Buat Surat Lamaran
              </Link>
            </div>
          </section>
        )}

        <section className="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-5">
          <div className="lg:col-span-7 rounded-2xl bg-white dark:bg-[#131917] border border-[#E5E3DB] dark:border-[#25302C] shadow-[var(--shadow-border)] p-5 sm:p-6 flex flex-col justify-between gap-5">
            {activeResumableAttempt ? (
              <>
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#B45309] dark:text-[#FACC15]">
                      Sesi Sedang Berlangsung
                    </span>
                    <span className="px-2 py-0.5 rounded-md bg-[#FEF3C7] dark:bg-amber-950/60 text-[#92400E] dark:text-[#FACC15] text-[11px] font-bold tabular-nums">
                      Percobaan #{activeResumableAttempt.attemptNumber}
                    </span>
                  </div>
                  <h3 className="font-editorial text-xl sm:text-2xl font-bold text-[#101A17] dark:text-[#F2F7F4] leading-snug">
                    {activeResumableAttempt.package.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#525E59] dark:text-[#9FB2AA] leading-relaxed">
                    Simulasi CAT ini masih terbuka. Lanjutkan pengerjaan sekarang agar skor dan pembahasan langsung tersimpan ke radar nilai.
                  </p>
                </div>

                <div className="space-y-3">
                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between text-xs font-medium text-[#525E59] dark:text-[#9FB2AA]">
                      <span>Progres modul materi</span>
                      <span className="font-mono font-bold text-[#101A17] dark:text-[#F2F7F4] tabular-nums">
                        {completedMaterials}/{totalMaterials} ({materialPct}%)
                      </span>
                    </div>
                    <div className="h-2 rounded-full bg-[#F3F2EC] dark:bg-[#1B2320] overflow-hidden">
                      <div
                        className="h-full rounded-full bg-[#117560] dark:bg-[#5EEAD4]"
                        style={{ width: `${Math.max(4, materialPct)}%` }}
                      />
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-2.5 pt-1">
                    <EditorialCta
                      href={`/exam/${activeResumableAttempt.id}`}
                      variant="primary"
                      size="md"
                      mobileFullWidth
                    >
                      Lanjutkan Tryout
                    </EditorialCta>
                    <Link
                      href="/tryouts/skd"
                      className="inline-flex items-center justify-center min-h-[44px] px-4 rounded-xl bg-[#FAF9F5] dark:bg-[#1B2320] border border-[#E5E3DB] dark:border-[#25302C] hover:border-[#117560] text-xs sm:text-sm font-semibold text-[#101A17] dark:text-[#F2F7F4] transition-[transform,border-color,background-color] duration-150 ease-out active:scale-[0.96]"
                    >
                      Semua Paket SKD
                    </Link>
                    <Link
                      href="/ai-tutor"
                      className="inline-flex items-center justify-center gap-1.5 min-h-[44px] px-3.5 rounded-xl text-xs sm:text-sm font-semibold text-[#0F6855] dark:text-[#5EEAD4] hover:bg-[#EBF3EF] dark:hover:bg-[#172420] transition-[transform,background-color] duration-150 ease-out active:scale-[0.96]"
                    >
                      <IconChat className="w-4 h-4 shrink-0" />
                      <span>AI Tutor</span>
                    </Link>
                  </div>
                </div>
              </>
            ) : submittedAttempts.length === 0 ? (
              <>
                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#0F6855] dark:text-[#5EEAD4]">
                      Misi Hari 1 • Mulai dari yang Ringan
                    </span>
                    <span className="px-2 py-0.5 rounded-md bg-[#EBF3EF] dark:bg-[#172420] text-[#0F6855] dark:text-[#7FD9C8] font-mono text-[11px] font-bold">
                      0 sesi selesai
                    </span>
                  </div>
                  <h3 className="font-editorial text-xl sm:text-2xl font-bold text-[#101A17] dark:text-[#F2F7F4] leading-snug">
                    Raih Skor Pertama Tanpa Harus Langsung 110 Soal
                  </h3>
                  <p className="text-xs sm:text-sm text-[#525E59] dark:text-[#9FB2AA] leading-relaxed">
                    Mulai dari latihan singkat 3 sampai 30 menit di bawah ini agar radar nilai dan
                    peta topik terlemahmu langsung aktif hari ini.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                  <Link
                    href="/daily"
                    className="group cpns-card-interactive rounded-xl bg-[#EBF3EF]/85 dark:bg-[#15221E] border border-[#C6DED4] dark:border-[#28443C] hover:border-[#117560] p-3.5 flex flex-col justify-between gap-2 active:scale-[0.96]"
                  >
                    <div className="space-y-1">
                      <span className="font-mono text-[10.5px] font-bold text-[#0F6855] dark:text-[#6EE0CC]">
                        ~3 MENIT
                      </span>
                      <p className="text-xs sm:text-sm font-extrabold text-[#101A17] dark:text-[#F2F7F4] group-hover:text-[#0F6855] dark:group-hover:text-[#6EE0CC]">
                        Kuis Harian 5 Soal
                      </p>
                    </div>
                    <span className="text-[11px] font-bold text-[#0F6855] dark:text-[#7FD9C8]">
                      Mulai pemanasan
                    </span>
                  </Link>

                  <Link
                    href="/diagnostik"
                    className="group cpns-card-interactive rounded-xl bg-[#FAF9F5] dark:bg-[#192220] border border-[#E5E3DB] dark:border-[#2C3A34] hover:border-[#117560] p-3.5 flex flex-col justify-between gap-2 active:scale-[0.96]"
                  >
                    <div className="space-y-1">
                      <span className="font-mono text-[10.5px] font-bold text-[#0F6855] dark:text-[#6EE0CC]">
                        ~10 MENIT
                      </span>
                      <p className="text-xs sm:text-sm font-extrabold text-[#101A17] dark:text-[#F2F7F4] group-hover:text-[#0F6855] dark:group-hover:text-[#6EE0CC]">
                        Diagnostik 15 Soal
                      </p>
                    </div>
                    <span className="text-[11px] font-bold text-[#0F6855] dark:text-[#7FD9C8]">
                      Cek proyeksi PG
                    </span>
                  </Link>

                  <Link
                    href="/tryouts/skd"
                    className="group cpns-card-interactive rounded-xl bg-[#FAF9F5] dark:bg-[#192220] border border-[#E5E3DB] dark:border-[#2C3A34] hover:border-[#117560] p-3.5 flex flex-col justify-between gap-2 active:scale-[0.96]"
                  >
                    <div className="space-y-1">
                      <span className="font-mono text-[10.5px] font-bold text-[#0F6855] dark:text-[#6EE0CC]">
                        ~30 MENIT
                      </span>
                      <p className="text-xs sm:text-sm font-extrabold text-[#101A17] dark:text-[#F2F7F4] group-hover:text-[#0F6855] dark:group-hover:text-[#6EE0CC]">
                        Mini Tryout 30 Soal
                      </p>
                    </div>
                    <span className="text-[11px] font-bold text-[#0F6855] dark:text-[#7FD9C8]">
                      Pilih paket ringkas
                    </span>
                  </Link>
                </div>

                <div className="flex flex-wrap items-center gap-2.5 pt-1">
                  <EditorialCta href="/daily" variant="primary" size="md" mobileFullWidth>
                    Kerjakan Kuis 5 Soal Sekarang
                  </EditorialCta>
                  {nextUnreadMaterial && (
                    <Link
                      href={`/materials/${nextUnreadMaterial.slug}`}
                      className="inline-flex items-center justify-center min-h-[44px] px-4 rounded-xl bg-[#FAF9F5] dark:bg-[#1B2320] border border-[#E5E3DB] dark:border-[#25302C] hover:border-[#117560] text-xs sm:text-sm font-semibold text-[#101A17] dark:text-[#F2F7F4] transition-[transform,border-color,background-color] duration-150 ease-out active:scale-[0.96]"
                    >
                      Atau Baca Materi Pertama
                    </Link>
                  )}
                </div>
              </>
            ) : (
              <>
                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#0F6855] dark:text-[#5EEAD4]">
                      Lanjutkan Persiapan
                    </span>
                    <span className="font-mono text-[11px] font-semibold text-[#525E59] dark:text-[#9FB2AA] tabular-nums">
                      {submittedAttempts.length} sesi selesai
                    </span>
                  </div>
                  <h3 className="font-editorial text-xl sm:text-2xl font-bold text-[#101A17] dark:text-[#F2F7F4] leading-snug">
                    {nextUnreadMaterial
                      ? nextUnreadMaterial.title
                      : "Pertajam Kecepatan dengan Tryout SKD Terpadu"}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#525E59] dark:text-[#9FB2AA] leading-relaxed">
                    {nextUnreadMaterial
                      ? `${nextUnreadMaterial.topic.subtest.code} · Estimasi baca ${nextUnreadMaterial.estimatedReadMin} menit. Lanjutkan membaca atau langsung uji pemahaman di simulasi CAT.`
                      : "Seluruh modul rangkuman sudah selesai dibaca. Fokus tingkatkan akurasi & kecepatan waktu pada paket Tryout Akbar 110 soal."}
                  </p>
                </div>

                <div className="space-y-3">
                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-[#525E59] dark:text-[#9FB2AA] font-medium">
                        {completedMaterials} dari {totalMaterials} modul materi selesai
                      </span>
                      <span className="font-mono font-bold text-[#101A17] dark:text-[#F2F7F4] tabular-nums">
                        {materialPct}%
                      </span>
                    </div>
                    <div className="h-2 rounded-full bg-[#F3F2EC] dark:bg-[#1B2320] overflow-hidden">
                      <div
                        className="h-full rounded-full bg-[#117560] dark:bg-[#5EEAD4] transition-[width] duration-300 ease-out"
                        style={{ width: `${Math.max(materialPct > 0 ? 6 : 0, materialPct)}%` }}
                      />
                    </div>
                  </div>

                  <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-2.5 pt-1">
                    <EditorialCta
                      href="/tryouts/skd"
                      variant="primary"
                      size="md"
                      mobileFullWidth
                    >
                      Mulai Tryout SKD
                    </EditorialCta>
                    {nextUnreadMaterial && (
                      <Link
                        href={`/materials/${nextUnreadMaterial.slug}`}
                        className="inline-flex items-center justify-center min-h-[44px] px-4 rounded-xl bg-[#FAF9F5] dark:bg-[#1B2320] border border-[#E5E3DB] dark:border-[#25302C] hover:border-[#117560] text-xs sm:text-sm font-semibold text-[#101A17] dark:text-[#F2F7F4] transition-[transform,border-color,background-color] duration-150 ease-out active:scale-[0.96]"
                      >
                        Baca Materi ({nextUnreadMaterial.topic.subtest.code})
                      </Link>
                    )}
                    <div className="grid grid-cols-2 sm:flex items-center gap-2">
                      <Link
                        href="/ai-tutor"
                        className="inline-flex items-center justify-center gap-1.5 min-h-[44px] px-3.5 rounded-xl border border-[#E5E3DB] dark:border-[#25302C] sm:border-transparent text-xs sm:text-sm font-semibold text-[#0F6855] dark:text-[#5EEAD4] hover:bg-[#EBF3EF] dark:hover:bg-[#172420] transition-[transform,background-color] duration-150 ease-out active:scale-[0.96]"
                      >
                        <IconChat className="w-4 h-4 shrink-0" />
                        <span>AI Tutor</span>
                      </Link>
                      <Link
                        href="/progress"
                        className="inline-flex items-center justify-center min-h-[44px] px-3.5 rounded-xl border border-[#E5E3DB] dark:border-[#25302C] sm:border-transparent text-xs sm:text-sm font-semibold text-[#3B4A45] dark:text-[#B3C3BC] hover:bg-[#F3F2EC] dark:hover:bg-[#1B2320] transition-[transform,background-color] duration-150 ease-out active:scale-[0.96]"
                      >
                        Radar Nilai
                      </Link>
                    </div>
                  </div>
                </div>
              </>
            )}
          </div>

          <div className="lg:col-span-5 rounded-2xl bg-white dark:bg-[#131917] border border-[#E5E3DB] dark:border-[#25302C] shadow-[var(--shadow-border)] p-5 sm:p-6 flex flex-col justify-between gap-4">
            <div className="space-y-4">
              <div className="flex items-center justify-between gap-2">
                <div>
                  <h3 className="font-bold text-base text-[#101A17] dark:text-[#F2F7F4]">
                    Pekan Ini
                  </h3>
                  <p className="text-xs text-[#525E59] dark:text-[#9FB2AA] tabular-nums">
                    {active7Count} dari 7 hari aktif belajar
                  </p>
                </div>
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#EBF3EF] dark:bg-[#172420] border border-[#C6DED4] dark:border-[#2A423A] font-mono text-xs font-bold text-[#0F6855] dark:text-[#5EEAD4] tabular-nums shrink-0">
                  {streak} hari streak
                </span>
              </div>

              <div className="grid grid-cols-7 gap-1.5">
                {last7Days.map((d) => (
                  <div
                    key={d.iso}
                    title={`${d.dayShort}, ${d.iso}: ${d.active ? "Aktif belajar" : "Belum ada aktivitas"}`}
                    className="flex flex-col items-center gap-1"
                  >
                    <span
                      className={`w-9 h-9 rounded-full flex items-center justify-center text-xs font-bold transition-colors ${
                        d.active
                          ? "bg-[#117560] text-white"
                          : d.isToday
                            ? "border-2 border-dashed border-[#117560] dark:border-[#5EEAD4] bg-[#EBF3EF] dark:bg-[#172420] text-[#0F6855] dark:text-[#5EEAD4]"
                            : "bg-[#F3F2EC] dark:bg-[#1B2320] text-[#525E59] dark:text-[#9FB2AA]"
                      }`}
                    >
                      {d.dayInitial}
                    </span>
                    <span className="font-mono text-[10px] text-[#525E59] dark:text-[#8CA098] tabular-nums">
                      {d.dayNum}
                    </span>
                  </div>
                ))}
              </div>

              {/* Daily Goal Horizontal Bar */}
              <div className="space-y-1.5">
                <div className="flex items-center justify-between text-xs">
                  <span className="inline-flex items-center gap-1.5 font-medium text-[#3B4A45] dark:text-[#B3C3BC]">
                    <span>
                      Target harian:{" "}
                      <strong className="text-[#101A17] dark:text-[#F2F7F4] tabular-nums">
                        {todayQuestions}/{dailyGoalTotal} soal
                      </strong>
                    </span>
                    {dailyGoalPct >= 100 && (
                      <IconAnimatedCheckAll className="w-4 h-4 text-[#0F6855] dark:text-[#5EEAD4]" />
                    )}
                  </span>
                  <span className="font-mono font-bold text-[#0F6855] dark:text-[#5EEAD4] tabular-nums">
                    {dailyGoalPct}%
                  </span>
                </div>
                <div className="h-2 rounded-full bg-[#F3F2EC] dark:bg-[#1B2320] overflow-hidden">
                  <div
                    className="h-full rounded-full bg-[#117560] dark:bg-[#5EEAD4] transition-[width] duration-300 ease-out"
                    style={{ width: `${Math.max(dailyGoalPct > 0 ? 6 : 0, dailyGoalPct)}%` }}
                  />
                </div>
              </div>
            </div>

            {/* Integrated Daily 5-Question Quiz & Duel Strip */}
            <div className="pt-3.5 border-t border-[#E5E3DB] dark:border-[#25302C] space-y-2.5">
              <div className="flex items-center justify-between gap-2 text-xs">
                <span className="font-semibold text-[#101A17] dark:text-[#F2F7F4]">
                  Kuis Harian 5 Soal
                </span>
                {todayDailyQuiz ? (
                  <span className="font-mono font-bold text-[#0F6855] dark:text-[#5EEAD4] tabular-nums">
                    Selesai ({todayDailyQuiz.score}/{todayDailyQuiz.maxScore})
                  </span>
                ) : (
                  <span className="text-[#525E59] dark:text-[#9FB2AA]">
                    3 menit · 2 TWK, 2 TIU, 1 TKP
                  </span>
                )}
              </div>
              <div className="grid grid-cols-2 gap-2">
                <Link
                  href="/daily"
                  prefetch={false}
                  className="inline-flex items-center justify-center gap-1.5 min-h-[44px] px-3 rounded-xl bg-[#117560] hover:bg-[#0D5D4C] text-white text-xs font-bold transition-[transform,background-color] duration-150 ease-out active:scale-[0.96]"
                >
                  <span>{todayDailyQuiz ? "Skor Harian" : "Kerjakan Kuis"}</span>
                  <IconArrowRight className="w-3.5 h-3.5" />
                </Link>
                <Link
                  href="/duel"
                  prefetch={false}
                  className="inline-flex items-center justify-center gap-1.5 min-h-[44px] px-3 rounded-xl border border-[#E5E3DB] dark:border-[#25302C] bg-[#FAF9F5] dark:bg-[#1B2320] hover:border-[#117560] text-[#101A17] dark:text-[#F2F7F4] text-xs font-bold transition-[transform,border-color,background-color] duration-150 ease-out active:scale-[0.96]"
                >
                  <IconDuel aria-hidden="true" className="w-4 h-4 text-[#117560] dark:text-[#5EEAD4] shrink-0" />
                  <span>Duel 1v1</span>
                </Link>
              </div>
            </div>
          </div>
        </section>

        {isNewMember ? (
          <>
            {/* Focused 2-column action row for new members (no empty charts above the fold) */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-5 items-start">
              <div className="lg:col-span-7">{quickAccessSection}</div>
              <div className="lg:col-span-5">{recommendedMaterialsSection}</div>
            </div>

            <details className="group rounded-2xl bg-white dark:bg-[#131917] border border-[#E5E3DB] dark:border-[#25302C] shadow-[var(--shadow-border)]">
              <summary className="list-none cursor-pointer min-h-[52px] px-4 sm:px-5 py-3 flex items-center justify-between gap-3 text-sm font-bold text-[#101A17] dark:text-[#F2F7F4] hover:bg-[#FAF9F5] dark:hover:bg-[#17201D] rounded-2xl transition-colors">
                <div className="min-w-0">
                  <span>Statistik Nilai, Konsistensi &amp; 8 Lencana Pejuang</span>
                  <p className="text-xs font-normal text-[#525E59] dark:text-[#9FB2AA]">
                    Otomatis terisi penuh setelah kamu menyelesaikan latihan CAT pertama.
                  </p>
                </div>
                <span className="shrink-0 inline-flex items-center px-2.5 py-1 rounded-lg bg-[#F3F2EC] dark:bg-[#1B2320] text-xs font-semibold text-[#3B4A45] dark:text-[#C7D4CE] group-open:hidden">
                  Buka
                </span>
                <span className="shrink-0 hidden group-open:inline-flex items-center px-2.5 py-1 rounded-lg bg-[#EBF3EF] dark:bg-[#172420] text-xs font-semibold text-[#0F6855] dark:text-[#6EE0CC]">
                  Tutup
                </span>
              </summary>
              <div className="px-4 sm:px-5 pb-5 pt-2 space-y-4 border-t border-[#E5E3DB] dark:border-[#25302C]">
                {kpiStatsSection}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                  {passRateSection}
                  {consistencySection}
                </div>
                <PejuangBadgesCard badges={pejuangBadges} />
              </div>
            </details>
          </>
        ) : (
          <>
            {kpiStatsSection}

            {/* Main 2-Column Workspace (7/5): Recent Attempts + Quick Tools | Study Queue + PG Mastery + 14-Day Matrix */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-5 items-start">
              {/* Left Column (7 cols) */}
              <div className="lg:col-span-7 space-y-4 sm:space-y-5">
                {/* Recent Tryout Attempts */}
                <section className="bg-white dark:bg-[#131917] border border-[#E5E3DB] dark:border-[#25302C] shadow-[var(--shadow-border)] rounded-2xl p-4 sm:p-5 space-y-3.5 sm:space-y-4">
                  <div className="flex items-center justify-between gap-2">
                    <div>
                      <h3 className="font-bold text-base text-[#101A17] dark:text-[#F2F7F4]">
                        Hasil Tryout Terakhir
                      </h3>
                      <p className="text-xs text-[#525E59] dark:text-[#9FB2AA]">
                        5 riwayat simulasi CAT terbaru
                      </p>
                    </div>
                    <Link
                      href="/progress"
                      className="inline-flex items-center min-h-[44px] px-2 text-xs font-semibold text-[#117560] dark:text-[#5EEAD4] hover:underline shrink-0"
                    >
                      Lihat Semua
                    </Link>
                  </div>

                  {attempts.length === 0 ? (
                    <div className="p-5 sm:p-6 rounded-xl bg-[#FAF9F5] dark:bg-[#0C100F] border border-[#E5E3DB] dark:border-[#25302C] text-center space-y-3">
                      <p className="text-sm font-semibold">Belum ada riwayat simulasi CAT.</p>
                      <p className="text-xs text-[#525E59] dark:text-[#9FB2AA]">
                        Mulai dari Tryout SKD Terpadu untuk mengukur kesiapan TWK, TIU, dan TKP kamu.
                      </p>
                      <EditorialCta href="/tryouts/skd" variant="primary" size="md" mobileFullWidth>
                        Mulai Tryout Pertama
                      </EditorialCta>
                    </div>
                  ) : (
                    <>
                      {/* Mobile Stacked Cards (< sm) */}
                      <ul className="sm:hidden space-y-2.5">
                        {attempts.slice(0, 5).map((att) => {
                          const isClosed =
                            att.status === "CANCELLED" || (att.status === "IN_PROGRESS" && att.strictMode);
                          return (
                            <li
                              key={att.id}
                              className="rounded-xl bg-[#FAF9F5] dark:bg-[#0C100F] border border-[#E5E3DB] dark:border-[#25302C] p-3.5 space-y-2.5"
                            >
                              <div className="space-y-0.5">
                                <p className="font-bold text-sm text-[#101A17] dark:text-white leading-snug">
                                  {att.package.title}
                                </p>
                                <p className="text-xs text-[#525E59] dark:text-[#9FB2AA] tabular-nums">
                                  Percobaan #{att.attemptNumber} •{" "}
                                  {new Date(att.startedAt).toLocaleDateString("id-ID", {
                                    day: "2-digit",
                                    month: "short",
                                    year: "numeric",
                                  })}
                                </p>
                              </div>

                              <div className="flex items-center justify-between gap-2 pt-2 border-t border-[#E5E3DB] dark:border-[#25302C]">
                                <div className="flex items-center gap-2 min-w-0">
                                  {isClosed ? (
                                    <span className="inline-block px-2 py-0.5 rounded-md bg-[#F3F2EC] dark:bg-[#1B2320] text-[#3B4A45] dark:text-[#D8E2DD] text-xs font-bold">
                                      Tidak Selesai
                                    </span>
                                  ) : att.status === "IN_PROGRESS" ? (
                                    <span className="inline-block px-2 py-0.5 rounded-md bg-[#FEF3C7] dark:bg-amber-950/60 text-[#92400E] dark:text-[#FACC15] text-xs font-bold">
                                      Berlangsung
                                    </span>
                                  ) : att.isPassed ? (
                                    <span className="inline-block px-2 py-0.5 rounded-md bg-[#DCFCE7] dark:bg-green-950/50 text-[#15803D] dark:text-[#4ADE80] text-xs font-bold">
                                      Lulus PG
                                    </span>
                                  ) : (
                                    <span className="inline-block px-2 py-0.5 rounded-md bg-[#FEE2E2] dark:bg-red-950/50 text-[#B91C1C] dark:text-[#F87171] text-xs font-bold">
                                      Belum PG
                                    </span>
                                  )}
                                  {att.status === "SUBMITTED" && (
                                    <span className="text-sm font-extrabold tabular-nums text-[#101A17] dark:text-white">
                                      Skor {att.totalScore}
                                    </span>
                                  )}
                                </div>

                                {isClosed ? (
                                  <span className="text-xs font-medium text-[#525E59] dark:text-[#9FB2AA] px-2">
                                    Ditutup
                                  </span>
                                ) : att.status === "IN_PROGRESS" ? (
                                  <Link
                                    href={`/exam/${att.id}`}
                                    className="inline-flex items-center justify-center min-h-[44px] px-3.5 rounded-lg bg-[#B45309] hover:bg-[#92400E] text-white text-xs font-bold transition-[transform,background-color] duration-150 ease-out active:scale-[0.96] shrink-0"
                                  >
                                    Lanjutkan
                                  </Link>
                                ) : (
                                  <Link
                                    href={`/history/${att.id}/review`}
                                    className="inline-flex items-center justify-center min-h-[44px] px-3.5 rounded-lg bg-[#EBF3EF] dark:bg-[#172420] hover:bg-[#D4ECE5] dark:hover:bg-[#153830] text-[#0F6855] dark:text-[#5EEAD4] text-xs font-bold transition-[transform,background-color] duration-150 ease-out active:scale-[0.96] shrink-0"
                                  >
                                    Pembahasan
                                  </Link>
                                )}
                              </div>
                            </li>
                          );
                        })}
                      </ul>

                      {/* Tablet & Desktop Table (sm+) */}
                      <div className="hidden sm:block overflow-x-auto">
                        <table className="w-full text-sm text-left">
                          <thead className="text-[11px] font-mono uppercase tracking-wider text-[#525E59] dark:text-[#8CA098] border-b border-[#E5E3DB] dark:border-[#25302C]">
                            <tr>
                              <th className="py-2.5 pr-3">Paket Latihan</th>
                              <th className="py-2.5 px-2">Status</th>
                              <th className="py-2.5 px-2 text-right">Skor</th>
                              <th className="py-2.5 pl-2 text-right">Aksi</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-[#E5E3DB] dark:divide-[#25302C]">
                            {attempts.slice(0, 5).map((att) => (
                              <tr key={att.id} className="hover:bg-[#FAF9F5] dark:hover:bg-[#171E1C] transition-colors">
                                <td className="py-3 pr-3">
                                  <p className="font-semibold text-sm text-[#101A17] dark:text-[#F2F7F4]">
                                    {att.package.title}
                                  </p>
                                  <p className="text-xs text-[#525E59] dark:text-[#9FB2AA] tabular-nums">
                                    Percobaan #{att.attemptNumber} •{" "}
                                    {new Date(att.startedAt).toLocaleDateString("id-ID", {
                                      day: "2-digit",
                                      month: "short",
                                      year: "numeric",
                                    })}
                                  </p>
                                </td>
                                <td className="py-3 px-2 whitespace-nowrap">
                                  {att.status === "CANCELLED" || (att.status === "IN_PROGRESS" && att.strictMode) ? (
                                    <span className="inline-block px-2 py-0.5 rounded-md bg-[#F3F2EC] dark:bg-[#1B2320] text-[#3B4A45] dark:text-[#D8E2DD] text-xs font-bold">
                                      Tidak Selesai
                                    </span>
                                  ) : att.status === "IN_PROGRESS" ? (
                                    <span className="inline-block px-2 py-0.5 rounded-md bg-[#FEF3C7] dark:bg-amber-950/60 text-[#92400E] dark:text-[#FACC15] text-xs font-bold">
                                      Berlangsung
                                    </span>
                                  ) : att.isPassed ? (
                                    <span className="inline-block px-2 py-0.5 rounded-md bg-[#DCFCE7] dark:bg-green-950/50 text-[#15803D] dark:text-[#4ADE80] text-xs font-bold">
                                      Lulus PG
                                    </span>
                                  ) : (
                                    <span className="inline-block px-2 py-0.5 rounded-md bg-[#FEE2E2] dark:bg-red-950/50 text-[#B91C1C] dark:text-[#F87171] text-xs font-bold">
                                      Belum PG
                                    </span>
                                  )}
                                </td>
                                <td className="py-3 px-2 text-right font-extrabold tabular-nums">
                                  {att.status === "SUBMITTED" ? att.totalScore : "-"}
                                </td>
                                <td className="py-2 pl-2 text-right whitespace-nowrap">
                                  {att.status === "CANCELLED" || (att.status === "IN_PROGRESS" && att.strictMode) ? (
                                    <span className="text-xs text-[#525E59] dark:text-[#9FB2AA]">Ditutup</span>
                                  ) : att.status === "IN_PROGRESS" ? (
                                    <Link
                                      href={`/exam/${att.id}`}
                                      className="inline-flex items-center min-h-[44px] px-2 text-xs font-bold text-[#B45309] dark:text-[#FACC15] hover:underline"
                                    >
                                      Lanjutkan
                                    </Link>
                                  ) : (
                                    <Link
                                      href={`/history/${att.id}/review`}
                                      className="inline-flex items-center min-h-[44px] px-2 text-xs font-bold text-[#117560] dark:text-[#5EEAD4] hover:underline"
                                    >
                                      Pembahasan
                                    </Link>
                                  )}
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </>
                  )}
                </section>

                {quickAccessSection}
              </div>

              {/* Right Supporting Rail (5 cols) */}
              <div className="lg:col-span-5 space-y-4 sm:space-y-5">
                {recommendedMaterialsSection}
                {passRateSection}
                {consistencySection}
              </div>
            </div>

            <PejuangBadgesCard badges={pejuangBadges} />
          </>
        )}
      </div>
    </AppShell>
  );
}
