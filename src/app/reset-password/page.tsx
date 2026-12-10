import React from "react";
import type { Metadata } from "next";
import { ResetPasswordClient } from "./ResetPasswordClient";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Reset Kata Sandi | CPNSbisa!",
  robots: { index: false, follow: false },
};

export default async function ResetPasswordPage({
  searchParams,
}: {
  searchParams: Promise<{ token?: string }>;
}) {
  const sp = await searchParams;
  return <ResetPasswordClient token={typeof sp.token === "string" ? sp.token : ""} />;
}
