import React from "react";
import type { Metadata } from "next";
import { prisma } from "@/lib/prisma";
import { requireUser } from "@/lib/auth";
import { sanitizeInternalNextPath } from "@/lib/safe-redirect";
import { OnboardingClient } from "./OnboardingClient";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Atur Target Persiapan CPNS | CPNSbisa!",
  description:
    "Pilih target instansi dan formasi SKB CPNS secara opsional agar rekomendasi latihan dan analisis skor SKD di CPNSbisa! lebih relevan.",
};

export default async function OnboardingPage({
  searchParams,
}: {
  searchParams: Promise<{ next?: string }>;
}) {
  const user = await requireUser();
  const params = await searchParams;
  const rawNext = sanitizeInternalNextPath(params.next);
  const nextPath = rawNext.startsWith("/onboarding") ? "/dashboard" : rawNext;

  const formasiList = await prisma.formasi.findMany({
    select: { id: true, name: true, slug: true },
    orderBy: { name: "asc" },
  });

  return (
    <OnboardingClient
      userName={user.name}
      initialInstansi={user.targetInstansi || ""}
      initialFormasiId={user.targetFormasiId || ""}
      initialDailyTarget={user.dailyTargetQuestions}
      formasiList={formasiList}
      nextPath={nextPath}
    />
  );
}
