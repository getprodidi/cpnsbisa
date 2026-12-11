import React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import { prisma } from "@/lib/prisma";
import { getSessionUser } from "@/lib/auth";
import { AppShell } from "@/components/AppShell";
import { LandingNavbar } from "@/components/LandingNavbar";
import { SiteFooter } from "@/components/SiteFooter";
import { JsonLd, buildBreadcrumbJsonLd, buildWebAppJsonLd } from "@/components/JsonLd";
import {
  BEDAH_TIU_EPISODES,
  resolveR2PublicBaseUrl,
  type BedahTiuEpisode,
} from "@/lib/bedah-tiu-series";
import { extractDirectVideoUrl, extractYoutubeId } from "@/lib/youtube";
import { BedahTiuClient } from "./BedahTiuClient";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Seri Video Bedah TIU Bareng Mimin (12 Episode)",
  description:
    "Tonton 12 episode seri Bedah TIU CPNS 2026: trik cepat 3-5 detik aljabar, Hukum De Morgan, pecahan 1/8, deret 2 larik, analitis 5 kotak, kubus 3D, analogi kalimat, dan E-J-O-T-Y lengkap dengan mini kuis interaktif.",
  alternates: { canonical: "/bedah-tiu" },
};

export default async function BedahTiuPage({
  searchParams,
}: {
  searchParams: Promise<{ ep?: string }>;
}) {
  const [user, query, adminTiuVideos] = await Promise.all([
    getSessionUser(),
    searchParams,
    prisma.tutorialVideo
      .findMany({
        where: { isActive: true, category: "TIU" },
        orderBy: [{ orderNumber: "asc" }, { createdAt: "asc" }],
      })
      .catch(() => []),
  ]);

  const r2BaseUrl = resolveR2PublicBaseUrl();

  // Merge any Admin-managed TIU videos (Cloudflare R2 MP4 or YouTube):
  // - If title mentions "Episode N" / "Eps N" (1..12), attach its URL as override for that episode.
  // - Otherwise append as Episode 13, 14, ... so future episodes go live straight from /admin.
  const episodes: BedahTiuEpisode[] = BEDAH_TIU_EPISODES.map((ep) => ({ ...ep }));
  let nextNum = episodes.length + 1;

  for (const row of adminTiuVideos) {
    const safeDirectUrl = extractDirectVideoUrl(row.youtubeId);
    const safeYtId = safeDirectUrl ? null : extractYoutubeId(row.youtubeId);
    if (!safeDirectUrl && !safeYtId) continue;
    const epMatch = row.title.match(/(?:episode|eps\.?)\s*#?(\d{1,2})/i);
    const matchedNum = epMatch ? Number(epMatch[1]) : null;
    const existing = matchedNum
      ? episodes.find((e) => e.episodeNumber === matchedNum)
      : undefined;

    if (existing) {
      if (safeDirectUrl) {
        existing.overrideVideoUrl = safeDirectUrl;
      } else if (safeYtId) {
        existing.overrideYoutubeId = safeYtId;
      }
      continue;
    }

    episodes.push({
      episodeNumber: nextNum,
      slug: `eps-${String(nextNum).padStart(2, "0")}`,
      fileName: `eps-${String(nextNum).padStart(2, "0")}.mp4`,
      posterName: `eps-${String(nextNum).padStart(2, "0")}.jpg`,
      title: row.title,
      shortTitle: row.title.slice(0, 28),
      category: "Numerik",
      subtopic: "Episode Tambahan",
      durationLabel: row.duration || "1:30",
      durationSec: 90,
      trickBadge: "Episode Baru",
      hookSummary:
        row.description ||
        "Pembahasan cepat soal TIU CPNS 2026 langsung dari seri Bedah TIU Bareng Mimin.",
      trapWarning: "Perhatikan kata kunci pertanyaan dan batasi waktu pengerjaan maksimal 50 detik per soal.",
      cheatSteps: [
        "Tonton pembahasan video secara utuh lalu catat pola inti yang dipakai.",
        "Uji langsung di paket Drill TIU atau Sprint TIU 60 Detik agar refleks makin tajam.",
        "Tandai episode selesai untuk melacak progres belajarmu.",
      ],
      question: {
        stem: "Setelah menonton episode ini, langkah terbaik untuk mengunci pola soalnya di hari H CAT BKN adalah ...",
        options: [
          { label: "A", text: "Menghafal satu soal saja tanpa latihan ulang" },
          { label: "B", text: "Langsung praktik 5-10 soal sejenis memakai batas timer CAT" },
          { label: "C", text: "Menghitung manual seluruh angka tanpa penyederhanaan" },
          { label: "D", text: "Melewati seluruh soal TIU saat ujian" },
          { label: "E", text: "Menebak jawaban dari angka yang paling besar" },
        ],
        correctLabel: "B",
        explanation:
          "Kecepatan TIU terbentuk dari latihan berulang pada pola yang sama dengan timer realistis.",
      },
      practiceHref: "/tryouts/skd?tab=tiu",
      practiceLabel: "Latihan Drill TIU Sekarang",
      overrideVideoUrl: safeDirectUrl,
      overrideYoutubeId: safeYtId,
    });
    nextNum += 1;
  }

  const parsedEp = Number(query.ep ?? "1");
  const initialEpisodeNumber =
    Number.isFinite(parsedEp) && parsedEp >= 1 ? Math.floor(parsedEp) : 1;

  const HeadingTag = user ? "h2" : "h1";

  const heroInner = (
    <>
      <div className="space-y-2 max-w-3xl">
        <p className="text-xs font-semibold text-[#0F6855] dark:text-[#6EE0CC]">
          Seri Video Vertikal 9:16 • {episodes.length} Episode • Gratis Tanpa Login
        </p>
        <HeadingTag className="font-editorial text-3xl sm:text-[40px] font-bold tracking-[-0.02em] leading-[1.12] text-[#101A17] dark:text-[#F2F7F4]">
          Bedah TIU Bareng Mimin
        </HeadingTag>
        <p className="text-[15.5px] sm:text-base text-[#3B4A45] dark:text-[#B3C3BC] leading-[1.72] max-w-[62ch]">
          Maraton trik 3 sampai 5 detik untuk soal Numerik, Verbal, dan Figural CAT BKN. Setiap
          episode langsung dilengkapi catatan rumus cepat dan 1 soal uji paham interaktif.
        </p>
      </div>

      <div className="flex flex-col sm:flex-row lg:flex-col gap-2.5 w-full lg:w-auto lg:shrink-0">
        <Link
          href="/sprint-tiu"
          className="w-full sm:w-auto inline-flex items-center justify-center min-h-[46px] px-5 rounded-xl bg-[#117560] hover:bg-[#0D5D4C] dark:bg-[#5EEAD4] dark:hover:bg-[#34D8C1] text-white dark:text-[#0C100F] text-sm font-semibold transition-colors text-center"
        >
          Tes Refleks Sprint TIU 60d
        </Link>
        <Link
          href="/latihan-matriks"
          className="w-full sm:w-auto inline-flex items-center justify-center min-h-[44px] px-4 rounded-xl bg-white dark:bg-[#131917] border border-[#DDDAD0] dark:border-[#25302C] text-[#101A17] dark:text-[#F2F7F4] hover:border-[#117560] text-sm font-semibold transition-colors text-center"
        >
          Latihan Matriks Figural 3x3
        </Link>
      </div>
    </>
  );

  if (user) {
    return (
      <AppShell user={user} mode="member" title="Bedah TIU">
        <div className="space-y-6">
          <section className="rounded-2xl bg-white dark:bg-[#131917] border border-[#E5E3DB] dark:border-[#25302C] p-5 sm:p-7 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            {heroInner}
          </section>
          <BedahTiuClient
            episodes={episodes}
            r2BaseUrl={r2BaseUrl}
            initialEpisodeNumber={initialEpisodeNumber}
            isLoggedIn={true}
          />
        </div>
      </AppShell>
    );
  }

  return (
    <div className="min-h-screen bg-[#FAF9F5] dark:bg-[#0C100F] text-[#101A17] dark:text-[#F2F7F4]">
      <JsonLd
        data={[
          buildWebAppJsonLd({
            name: "Seri Video Bedah TIU Bareng Mimin (12 Episode) CPNS 2026",
            description:
              "Maraton 12 episode video panduan vertikal 9:16 trik 3-5 detik soal Numerik, Verbal, dan Figural TIU CPNS 2026 lengkap dengan catatan rumus cepat dan mini kuis interaktif.",
            path: "/bedah-tiu",
            category: "EducationalApplication",
          }),
          buildBreadcrumbJsonLd([
            { name: "Beranda", path: "/" },
            { name: "Bedah TIU 12 Episode", path: "/bedah-tiu" },
          ]),
        ]}
      />
      <LandingNavbar isLoggedIn={false} isAdmin={false} />
      <section className="bg-[#FCFBF8] dark:bg-[#101514] border-b border-[#E5E3DB] dark:border-[#25302C]">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-7 sm:py-9 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          {heroInner}
        </div>
      </section>

      <main id="main-content" className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-6 pb-24">
        <BedahTiuClient
          episodes={episodes}
          r2BaseUrl={r2BaseUrl}
          initialEpisodeNumber={initialEpisodeNumber}
          isLoggedIn={false}
        />
      </main>
      <SiteFooter />
    </div>
  );
}
