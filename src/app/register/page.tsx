import React from "react";
import { sanitizeInternalNextPath } from "@/lib/safe-redirect";
import { RegisterClient } from "./RegisterClient";

export const dynamic = "force-dynamic";

export default async function RegisterPage({
  searchParams,
}: {
  searchParams: Promise<{ next?: string; oauthError?: string }>;
}) {
  const params = await searchParams;
  const nextPath = sanitizeInternalNextPath(params.next);
  return <RegisterClient nextPath={nextPath} initialOAuthError={params.oauthError || ""} />;
}
