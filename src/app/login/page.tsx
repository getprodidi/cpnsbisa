import React from "react";
import { LoginClient } from "./LoginClient";

export const dynamic = "force-dynamic";

function sanitizeInternalNextPath(raw?: string): string {
  if (typeof raw !== "string") return "/dashboard";
  const trimmed = raw.trim();
  if (!trimmed.startsWith("/") || trimmed.startsWith("//") || trimmed.startsWith("/\\")) {
    return "/dashboard";
  }
  return trimmed;
}

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ next?: string }>;
}) {
  const params = await searchParams;
  const nextPath = sanitizeInternalNextPath(params.next);
  return <LoginClient nextPath={nextPath} />;
}
