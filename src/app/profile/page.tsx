import React from "react";
import { prisma } from "@/lib/prisma";
import { requireUser } from "@/lib/auth";
import { AppShell } from "@/components/AppShell";
import { ProfileForm } from "./ProfileForm";

export const dynamic = "force-dynamic";

export default async function ProfilePage() {
  const user = await requireUser();
  const formasiList = await prisma.formasi.findMany({
    select: { id: true, name: true },
    orderBy: { name: "asc" },
  });

  return (
    <AppShell user={user} mode="member" title="Profil & Target Belajar">
      <ProfileForm
        initialName={user.name}
        email={user.email}
        initialInstansi={user.targetInstansi || ""}
        initialFormasiId={user.targetFormasiId || ""}
        initialDailyTarget={user.dailyTargetQuestions}
        formasiList={formasiList}
      />
    </AppShell>
  );
}
