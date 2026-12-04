import React from "react";
import { requireUser } from "@/lib/auth";
import { AppShell } from "@/components/AppShell";
import { FlashcardsClient } from "./FlashcardsClient";

export const dynamic = "force-dynamic";

export default async function FlashcardsPage() {
  const user = await requireUser();

  return (
    <AppShell user={user} mode="member" title="Flashcard Hafalan Cepat">
      <FlashcardsClient />
    </AppShell>
  );
}
