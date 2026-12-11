import React from "react";
import type { Metadata } from "next";
import { sanitizeInternalNextPath } from "@/lib/safe-redirect";
import { LoginClient } from "./LoginClient";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Masuk Akun",
  description: "Masuk ke akun CPNSbisa! untuk mengakses tryout CAT SKD/SKB, riwayat skor, dan rencana belajar.",
  robots: { index: false, follow: true },
};

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ next?: string; oauthError?: string }>;
}) {
  const params = await searchParams;
  const nextPath = sanitizeInternalNextPath(params.next);
  const emailResetEnabled = Boolean(process.env.RESEND_API_KEY?.trim());
  return (
    <LoginClient
      nextPath={nextPath}
      initialOAuthError={params.oauthError || ""}
      emailResetEnabled={emailResetEnabled}
    />
  );
}
