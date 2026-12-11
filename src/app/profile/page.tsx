import React from "react";
import { prisma } from "@/lib/prisma";
import { requireUser } from "@/lib/auth";
import { AppShell } from "@/components/AppShell";
import { ProfileForm } from "./ProfileForm";
import { PasswordCard } from "./PasswordCard";
import { EmailVerifyBanner } from "@/components/EmailVerifyBanner";
import { PejuangBadgesCard } from "@/components/PejuangBadgesCard";
import { computePejuangBadges } from "@/lib/pejuang-badges";
import { computeStreak } from "@/lib/scoring";

export const dynamic = "force-dynamic";

export default async function ProfilePage() {
  const user = await requireUser();
  const [
    formasiList,
    authRow,
    latestVerifyTok,
    submittedAttempts,
    dailyQuizCount,
    completedMaterials,
    activities,
    duelCount,
    studyRoomCount,
  ] = await Promise.all([
    prisma.formasi.findMany({
      select: { id: true, name: true },
      orderBy: { name: "asc" },
    }),
    prisma.user.findUnique({
      where: { id: user.id },
      select: { passwordHash: true, emailDigestEnabled: true },
    }),
    user.emailVerifiedAt
      ? Promise.resolve(null)
      : prisma.authEmailToken.findFirst({
          where: { userId: user.id, purpose: "VERIFY_EMAIL" },
          orderBy: { createdAt: "desc" },
          select: { createdAt: true },
        }),
    prisma.examAttempt.findMany({
      where: { userId: user.id, status: "SUBMITTED" },
      select: { isPassed: true, package: { select: { slug: true } } },
    }),
    prisma.dailyQuizAttempt.count({ where: { userId: user.id } }),
    prisma.userMaterialProgress.count({ where: { userId: user.id, isCompleted: true } }),
    prisma.studyActivity.findMany({
      where: { userId: user.id },
      select: { activityDate: true },
      orderBy: { activityDate: "desc" },
      take: 30,
    }),
    prisma.duelRoom.count({
      where: { OR: [{ hostId: user.id }, { opponentId: user.id }] },
    }),
    prisma.studyRoomParticipant.count({ where: { userId: user.id } }),
  ]);

  const hasPassword = Boolean(authRow?.passwordHash && !authRow.passwordHash.startsWith("!oauth:"));
  const emailVerified = Boolean(user.emailVerifiedAt);
  const emailDigestEnabled = authRow?.emailDigestEnabled ?? true;
  const emailServiceReady = Boolean(process.env.RESEND_API_KEY?.trim());
  const verifyCooldownSec = latestVerifyTok
    ? Math.max(0, Math.ceil((60_000 - (Date.now() - latestVerifyTok.createdAt.getTime())) / 1000))
    : 0;
  const badges = computePejuangBadges({
    emailVerified,
    hasTarget: Boolean(user.targetInstansi || user.targetFormasiId),
    submittedAttemptCount: submittedAttempts.length,
    passedAttemptCount: submittedAttempts.filter((a) => a.isPassed).length,
    hotsAttemptCount: submittedAttempts.filter((a) => /hots/i.test(a.package.slug)).length,
    dailyQuizCount,
    completedMaterials,
    streakDays: computeStreak(activities.map((a) => a.activityDate)),
    activeDaysCount: activities.length,
    arenaParticipationCount: duelCount + studyRoomCount,
  });

  return (
    <AppShell user={user} mode="member" title="Profil & Target Belajar">
      <div className="space-y-6 max-w-2xl">
        {!emailVerified && (
          <EmailVerifyBanner
            email={user.email}
            emailServiceReady={emailServiceReady}
            returnPath="/profile"
            initialSent={Boolean(latestVerifyTok)}
            initialCooldownSec={verifyCooldownSec}
          />
        )}
        <ProfileForm
          initialName={user.name}
          email={user.email}
          emailVerified={emailVerified}
          initialInstansi={user.targetInstansi || ""}
          initialFormasiId={user.targetFormasiId || ""}
          initialDailyTarget={user.dailyTargetQuestions}
          initialEmailDigestEnabled={emailDigestEnabled}
          formasiList={formasiList}
        />
        <PejuangBadgesCard badges={badges} compact />
        <PasswordCard initialHasPassword={hasPassword} />
      </div>
    </AppShell>
  );
}
