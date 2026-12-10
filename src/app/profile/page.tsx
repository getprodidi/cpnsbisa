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
  const [formasiList, authRow] = await Promise.all([
    prisma.formasi.findMany({
      select: { id: true, name: true },
      orderBy: { name: "asc" },
    }),
    prisma.user.findUnique({
      where: { id: user.id },
      select: { passwordHash: true },
    }),
  ]);

  const hasPassword = Boolean(authRow?.passwordHash && !authRow.passwordHash.startsWith("!oauth:"));
  const emailVerified = Boolean(user.emailVerifiedAt);
  const emailServiceReady = Boolean(process.env.RESEND_API_KEY?.trim());

  return (
    <AppShell user={user} mode="member" title="Profil & Target Belajar">
      <div className="space-y-6 max-w-2xl">
        {!emailVerified && (
          <EmailVerifyBanner
            email={user.email}
            emailServiceReady={emailServiceReady}
            returnPath="/profile"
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
