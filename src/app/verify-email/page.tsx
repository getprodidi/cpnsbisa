import React from "react";
import type { Metadata } from "next";
import { getSessionUser } from "@/lib/auth";
import { VerifyEmailClient } from "./VerifyEmailClient";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Verifikasi Email | CPNSbisa!",
  robots: { index: false, follow: false },
};

export default async function VerifyEmailPage({
  searchParams,
}: {
  searchParams: Promise<{ token?: string }>;
}) {
  const [user, sp] = await Promise.all([getSessionUser(), searchParams]);
  return <VerifyEmailClient token={typeof sp.token === "string" ? sp.token : ""} isLoggedIn={Boolean(user)} />;
}
