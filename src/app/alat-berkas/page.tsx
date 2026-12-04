import React from "react";
import type { Metadata } from "next";
import { getSessionUser } from "@/lib/auth";
import { LandingNavbar } from "@/components/LandingNavbar";
import { AppShell } from "@/components/AppShell";
import { AlatBerkasClient } from "./AlatBerkasClient";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Alat Cek & Kompres Berkas SSCASN CPNS 2026 (Pasfoto & PDF) | CPNSbisa!",
  description:
    "Kompres pasfoto 3x4 dan 4x6 ke bawah 200 KB, rapikan scan KTP, dan cek validitas ukuran PDF Ijazah/Transkrip sesuai batas resmi SSCASN CPNS 2026. 100% gratis dan diproses lokal di browser.",
  alternates: { canonical: "/alat-berkas" },
};

export default async function AlatBerkasPage() {
  const user = await getSessionUser();

  if (user) {
    return (
      <AppShell user={user} mode="member" title="Alat Berkas SSCASN">
        <div className="max-w-5xl space-y-5">
          <section className="rounded-2xl bg-[#121728] text-white p-5 sm:p-6 space-y-1.5">
            <span className="inline-block px-2.5 py-0.5 rounded-full bg-[#D9FA4D] text-[#111318] text-[11px] font-extrabold">
              ANTI-TMS • 100% PRIVAT DI BROWSER
            </span>
            <h2 className="text-xl sm:text-2xl font-extrabold tracking-tight">
              Alat Cek &amp; Kompres Berkas SSCASN 2026
            </h2>
            <p className="text-xs sm:text-sm text-slate-300 max-w-2xl">
              Crop dan kompres pasfoto 3x4 / 4x6 ke bawah 200 KB serta validasi ukuran PDF Ijazah,
              Transkrip, dan Surat Lamaran sebelum unggah ke portal SSCASN.
            </p>
          </section>
          <AlatBerkasClient />
        </div>
      </AppShell>
    );
  }

  return (
    <div className="min-h-screen bg-[#F8FAFC] dark:bg-[#0B1120] text-[#111318] dark:text-[#F8FAFC]">
      <div className="max-w-[1180px] mx-auto px-3 sm:px-6 pt-3 pb-14 space-y-6">
        <div>
          <LandingNavbar isLoggedIn={false} isAdmin={false} />
          <section className="rounded-b-3xl bg-gradient-to-b from-[#CBE0FD] via-[#B2D3FC] to-[#8BC0FB] dark:from-[#122346] dark:via-[#162D5B] dark:to-[#1B356B] border-b border-x border-[#C3DBFA] dark:border-[#243B6B] px-5 sm:px-10 py-7 sm:py-10">
            <div className="max-w-3xl space-y-3">
              <span className="inline-block px-3 py-1 rounded-full bg-[#D9FA4D] text-[#111318] text-xs font-extrabold">
                ANTI-TMS • GRATIS TANPA LOGIN
              </span>
              <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight leading-tight text-[#111318] dark:text-white">
                Alat Cek &amp; Kompres Berkas SSCASN 2026
              </h1>
              <p className="text-sm sm:text-base text-[#1E293B] dark:text-[#CBD5E1] leading-relaxed">
                Rapikan ukuran pasfoto 3x4 / 4x6 (&le; 200 KB), scan KTP, dan cek kelayakan file PDF
                sebelum mendaftar CPNS 2026. Diproses 100% langsung di perangkat kamu.
              </p>
            </div>
          </section>
        </div>

        <main id="main-content">
          <AlatBerkasClient />
        </main>
      </div>
    </div>
  );
}
