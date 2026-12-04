import React from "react";
import type { Metadata } from "next";
import { getSessionUser } from "@/lib/auth";
import { getCasnNasionalSchedule } from "@/lib/bkn-tahapan";
import { LandingNavbar } from "@/components/LandingNavbar";
import { AppShell } from "@/components/AppShell";
import { JadwalLiveClient } from "./JadwalLiveClient";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Jadwal & Countdown Resmi CASN Nasional 2026 (Live BKN) | CPNSbisa!",
  description:
    "Jadwal serentak dan hitung mundur resmi pendaftaran, seleksi administrasi, SKD CAT, SKB, hingga DRH Seleksi CASN Nasional 2026 langsung dari API BKN.",
  alternates: { canonical: "/jadwal" },
};

export default async function JadwalPage() {
  const [user, schedule] = await Promise.all([
    getSessionUser(),
    getCasnNasionalSchedule(),
  ]);

  if (user) {
    return (
      <AppShell user={user} mode="member" title="Jadwal CPNS 2026">
        <div className="max-w-5xl space-y-5">
          <section className="rounded-2xl bg-[#121728] text-white p-5 sm:p-6 space-y-1.5">
            <span className="inline-block px-2.5 py-0.5 rounded-full bg-[#D9FA4D] text-[#111318] text-[11px] font-extrabold">
              DATA LIVE API RESMI BKN • JADWAL SERENTAK 2026
            </span>
            <h2 className="text-xl sm:text-2xl font-extrabold tracking-tight">
              Jadwal &amp; Countdown CASN Nasional 2026
            </h2>
            <p className="text-xs sm:text-sm text-slate-300 max-w-2xl">
              Jadwal resmi serentak untuk seluruh {schedule?.instansiCount ?? 22} instansi Seleksi
              CASN Nasional 2026, ditarik langsung dari API Rekrutmen BKN.
            </p>
          </section>
          <JadwalLiveClient schedule={schedule} />
        </div>
      </AppShell>
    );
  }

  return (
    <div className="min-h-screen bg-[#F8FAFC] dark:bg-[#0B1120] text-[#111318] dark:text-[#F8FAFC]">
      <div className="max-w-[1440px] mx-auto px-3 sm:px-6 pt-3 pb-16 space-y-6">
        <div>
          <LandingNavbar isLoggedIn={false} isAdmin={false} />
          <section className="rounded-b-3xl bg-gradient-to-b from-[#CBE0FD] via-[#B2D3FC] to-[#8BC0FB] dark:from-[#122346] dark:via-[#162D5B] dark:to-[#1B356B] border-b border-x border-[#C3DBFA] dark:border-[#243B6B] px-5 sm:px-10 py-8 sm:py-10">
            <div className="max-w-3xl space-y-3">
              <span className="inline-block px-3 py-1 rounded-full bg-[#D9FA4D] text-[#111318] text-xs font-extrabold">
                DATA LIVE API RESMI BKN • JADWAL SERENTAK 2026
              </span>
              <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight leading-tight text-[#111318] dark:text-white">
                Jadwal &amp; Countdown CASN Nasional 2026
              </h1>
              <p className="text-sm sm:text-base text-[#1E293B] dark:text-[#CBD5E1] leading-relaxed">
                Satu jadwal resmi serentak untuk seluruh {schedule?.instansiCount ?? 22} instansi
                Seleksi CASN Nasional 2026, ditarik langsung dari API Rekrutmen BKN.
              </p>
            </div>
          </section>
        </div>

        <main id="main-content" className="max-w-[1040px] mx-auto">
          <JadwalLiveClient schedule={schedule} />
        </main>
      </div>
    </div>
  );
}
