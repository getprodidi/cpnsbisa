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
  searchParams: Promise<{ next?: string; instansi?: string; jabatan?: string }>;
}) {
  const user = await requireUser();
  const params = await searchParams;
  const rawNext = sanitizeInternalNextPath(params.next);
  const nextPath = rawNext.startsWith("/onboarding") ? "/dashboard" : rawNext;

  const formasiList = await prisma.formasi.findMany({
    select: { id: true, name: true, slug: true },
    orderBy: { name: "asc" },
  });

  const prefilledInstansi =
    typeof params.instansi === "string" ? params.instansi.trim().slice(0, 120) : "";
  const prefilledJabatan =
    typeof params.jabatan === "string" ? params.jabatan.trim().slice(0, 120) : "";

  let matchedFormasiId = user.targetFormasiId || "";
  if (prefilledJabatan) {
    const lowJab = prefilledJabatan.toLowerCase();
    const matched = formasiList.find((f) => {
      const fLow = f.name.toLowerCase();
      if (lowJab.includes(fLow) || fLow.includes(lowJab)) return true;
      const tokens = fLow
        .split(/[\s/&,-]+/)
        .filter((t) => t.length >= 5 && !["ahli", "pertama", "terampil", "pelaksana", "umum"].includes(t));
      return tokens.length > 0 && tokens.every((t) => lowJab.includes(t));
    });
    if (matched) {
      matchedFormasiId = matched.id;
    }
  }

  return (
    <OnboardingClient
      userName={user.name}
      initialInstansi={prefilledInstansi || user.targetInstansi || ""}
      initialFormasiId={matchedFormasiId}
      initialDailyTarget={user.dailyTargetQuestions}
      formasiList={formasiList}
      nextPath={nextPath}
      prefilledFromFormasi={Boolean(prefilledInstansi)}
      prefilledJabatan={prefilledJabatan}
    />
  );
}
