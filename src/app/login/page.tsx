import React from "react";
import { sanitizeInternalNextPath } from "@/lib/safe-redirect";
import { LoginClient } from "./LoginClient";

export const dynamic = "force-dynamic";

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
