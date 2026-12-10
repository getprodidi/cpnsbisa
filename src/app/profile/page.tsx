import React from "react";
import { prisma } from "@/lib/prisma";
import { requireUser } from "@/lib/auth";
import { AppShell } from "@/components/AppShell";
import { ProfileForm } from "./ProfileForm";
import { PasswordCard } from "./PasswordCard";
import { EmailVerifyBanner } from "@/components/EmailVerifyBanner";

export const dynamic = "force-dynamic";

export default async function ProfilePage() {
  const user = await requireUser();
  const [formasiList, authRow, latestVerifyTok] = await Promise.all([
    prisma.formasi.findMany({
      select: { id: true, name: true },
      orderBy: { name: "asc" },
    }),
    prisma.user.findUnique({
      where: { id: user.id },
      select: { passwordHash: true },
    }),
    user.emailVerifiedAt
      ? Promise.resolve(null)
      : prisma.authEmailToken.findFirst({
          where: { userId: user.id, purpose: "VERIFY_EMAIL" },
          orderBy: { createdAt: "desc" },
          select: { createdAt: true },
        }),
  ]);

  const hasPassword = Boolean(authRow?.passwordHash && !authRow.passwordHash.startsWith("!oauth:"));
  const emailVerified = Boolean(user.emailVerifiedAt);
  const emailServiceReady = Boolean(process.env.RESEND_API_KEY?.trim());
  const verifyCooldownSec = latestVerifyTok
    ? Math.max(0, Math.ceil((60_000 - (Date.now() - latestVerifyTok.createdAt.getTime())) / 1000))
    : 0;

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
          formasiList={formasiList}
        />
        <PasswordCard initialHasPassword={hasPassword} />
      </div>
    </AppShell>
  );
}
