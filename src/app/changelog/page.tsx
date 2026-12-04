import React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import { getSessionUser } from "@/lib/auth";
import { LandingNavbar } from "@/components/LandingNavbar";
import { CHANGELOG_RELEASES, type ReleaseItem } from "@/lib/changelog-data";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Changelog & Pembaruan Fitur | CPNSbisa!",
  description:
    "Catatan riwayat pembaruan fitur, peningkatan performa, dan penguatan keamanan platform latihan CAT CPNS gratis CPNSbisa!.",
  alternates: { canonical: "/changelog" },
};

function badgeStyle(badge: ReleaseItem["badge"]): string {
  if (badge === "Fitur Baru") {
    return "bg-[#D9FA4D] text-[#111318]";
  }
  if (badge === "Keamanan") {
    return "bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300";
  }
  return "bg-[#DBEAFE] dark:bg-blue-950 text-[#1D4ED8] dark:text-blue-300";
}

export default async function ChangelogPage() {
  const user = await getSessionUser();

  return (
    <div className="min-h-screen bg-[#F8FAFC] dark:bg-[#0B1120] text-[#111318] dark:text-[#F8FAFC]">
      <div className="max-w-[1440px] mx-auto px-3 sm:px-6 pt-3 pb-16 space-y-8">
        <div>
          <LandingNavbar isLoggedIn={Boolean(user)} isAdmin={user?.role === "ADMIN"} />
          <section className="rounded-b-3xl bg-gradient-to-b from-[#CBE0FD] via-[#B2D3FC] to-[#8BC0FB] dark:from-[#122346] dark:via-[#162D5B] dark:to-[#1B356B] border-b border-x border-[#C3DBFA] dark:border-[#243B6B] px-5 sm:px-10 py-8 sm:py-11">
            <div className="max-w-2xl space-y-3">
              <span className="inline-block px-3 py-1 rounded-full bg-[#D9FA4D] text-[#111318] text-xs font-extrabold">
                CHANGELOG • CATATAN PEMBARUAN
              </span>
              <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight leading-tight text-[#111318] dark:text-white">
                Riwayat Pembaruan CPNSbisa!
              </h1>
              <p className="text-sm sm:text-base text-[#1E293B] dark:text-[#CBD5E1] leading-relaxed">
                Daftar fitur baru, penyempurnaan pengalaman belajar, dan peningkatan keamanan yang
                sudah dirilis di CPNSbisa!.
              </p>
            </div>
          </section>
        </div>

        <main id="main-content" className="max-w-[960px] mx-auto space-y-5">
          {CHANGELOG_RELEASES.map((rel) => (
            <article
              key={rel.version}
              className="rounded-3xl bg-white dark:bg-[#111827] border border-[#E5E9F8] dark:border-[#263348] p-5 sm:p-7 space-y-4"
            >
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="px-3 py-1 rounded-full bg-[#121728] dark:bg-white text-white dark:text-[#111318] text-xs font-extrabold font-mono">
                  {rel.version}
                </span>
                <span className={`px-2.5 py-1 rounded-full text-xs font-extrabold ${badgeStyle(rel.badge)}`}>
                  {rel.badge}
                </span>
                <span className="text-xs font-semibold text-[#64748B] dark:text-[#94A3B8]">
                  {rel.date}
                </span>
              </div>

              <div className="space-y-1.5">
                <h2 className="text-lg sm:text-xl font-extrabold leading-snug text-[#111318] dark:text-white">
                  {rel.title}
                </h2>
                <p className="text-sm text-[#475569] dark:text-[#94A3B8] leading-relaxed">
                  {rel.summary}
                </p>
              </div>

              <ul className="space-y-2 text-sm text-[#334155] dark:text-[#CBD5E1] list-disc pl-5">
                {rel.highlights.map((item) => (
                  <li key={item} className="leading-relaxed">
                    {item}
                  </li>
                ))}
              </ul>

              {rel.links && rel.links.length > 0 && (
                <div className="flex flex-wrap gap-2 pt-2">
                  {rel.links.map((lnk) =>
                    lnk.href.startsWith("https://") ? (
                      <a
                        key={lnk.href}
                        href={lnk.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center min-h-[44px] px-4 rounded-full bg-[#4752C4] hover:bg-[#3B44A8] text-xs font-bold text-white transition-colors"
                      >
                        {lnk.label}
                      </a>
                    ) : (
                      <Link
                        key={lnk.href}
                        href={lnk.href}
                        className="inline-flex items-center min-h-[44px] px-4 rounded-full bg-[#F4F7FB] dark:bg-[#1E293B] border border-[#DCE4F0] dark:border-[#334155] hover:border-[#3445C2] text-xs font-bold text-[#111318] dark:text-white transition-colors"
                      >
                        {lnk.label}
                      </Link>
                    )
                  )}
                </div>
              )}
            </article>
          ))}
        </main>
      </div>
    </div>
  );
}
