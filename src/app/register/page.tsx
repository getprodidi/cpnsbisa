import React from "react";
import type { Metadata } from "next";
import { sanitizeInternalNextPath } from "@/lib/safe-redirect";
import { RegisterClient } from "./RegisterClient";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Daftar Akun Gratis",
  description: "Buat akun gratis CPNSbisa! untuk mengikuti Tryout Akbar SKD 110 soal, Mini Drill, dan latihan SKB.",
  robots: { index: false, follow: true },
};

export default async function RegisterPage({
  searchParams,
}: {
  searchParams: Promise<{ next?: string; oauthError?: string; instansi?: string }>;
}) {
  const params = await searchParams;
  const fallbackFromInstansi =
    !params.next && typeof params.instansi === "string" && params.instansi.trim()
      ? `/onboarding?instansi=${encodeURIComponent(params.instansi.trim().slice(0, 120))}`
      : undefined;
  const nextPath = sanitizeInternalNextPath(params.next || fallbackFromInstansi);
  return <RegisterClient nextPath={nextPath} initialOAuthError={params.oauthError || ""} />;
}
