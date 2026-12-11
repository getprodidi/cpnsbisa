import React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import { prisma } from "@/lib/prisma";
import { getSessionUser } from "@/lib/auth";
import { AppShell } from "@/components/AppShell";
import { LandingNavbar } from "@/components/LandingNavbar";
import { SiteFooter } from "@/components/SiteFooter";
import {
  JsonLd,
  buildBreadcrumbJsonLd,
  buildFaqJsonLd,
  buildWebAppJsonLd,
} from "@/components/JsonLd";
import { buildPublicMetadata } from "@/lib/seo-meta";
import { IconArrowRight, IconClock, IconDuel, IconTrophy } from "@/components/Icons";
import { DuelLobbyClient, type DuelHistoryItem } from "./DuelLobbyClient";

export const dynamic = "force-dynamic";

export const metadata: Metadata = buildPublicMetadata({
  path: "/duel",
  title: "Duel Tryout CPNS 1v1 Gratis (Adu Skor Live)",
  description:
    "Tantang teman adu cepat soal TWK, TIU, TKP & SKB dalam Duel Tryout CPNS 1v1 gratis: 1 kode undangan, timer sinkron, dan kartu skor pemenang.",
});

const DUEL_FAQS = [
  {
    question: "Bagaimana cara bermain Duel Tryout CPNS 1v1 di CPNSbisa!?",
    answer:
      "Masuk dengan akun gratis CPNSbisa!, pilih subtes (Campuran SKD, TWK, TIU, TKP, atau SKB), jumlah soal, dan durasi. Bagikan kode atau tautan room ke temanmu agar kalian bisa bertanding serentak.",
  },
  {
    question: "Apakah soal dan timer antara kedua pemain benar-benar sama?",
    answer:
      "Ya. Server mengacak satu set soal yang identik untuk kedua pemain dan menyinkronkan hitung mundur serta skor langsung agar hasil duel 100% adil.",
  },
  {
    question: "Apakah pembahasan soal langsung muncul setelah duel selesai?",
    answer:
      "Benar. Begitu kedua peserta mengumpulkan jawaban atau waktu habis, papan hasil pemenang beserta kunci jawaban, bobot TKP, dan pembahasan setiap nomor langsung terbuka.",
  },
];

export default async function DuelLobbyPage() {
  const user = await getSessionUser();

  if (!user) {
    return (
      <div className="min-h-screen bg-[#FAF9F5] dark:bg-[#0C100F] text-[#101A17] dark:text-[#F2F7F4]">
        <JsonLd
          data={[
            buildWebAppJsonLd({
              name: "Duel Tryout CPNS 1v1 CPNSbisa!",
              description:
                "Arena tanding tryout cepat CPNS 1 lawan 1 secara gratis dengan soal serentak, timer sinkron, dan pembahasan lengkap.",
              path: "/duel",
            }),
            buildBreadcrumbJsonLd([
              { name: "Beranda", path: "/" },
              { name: "Duel Tryout 1v1", path: "/duel" },
            ]),
            buildFaqJsonLd(DUEL_FAQS),
          ]}
        />
        <LandingNavbar isLoggedIn={false} isAdmin={false} />
        <main id="main-content" className="max-w-4xl mx-auto px-4 sm:px-6 py-10 sm:py-12 space-y-8">
          <section className="rounded-2xl bg-[#EBF3EF] dark:bg-[#172420] border border-[#CADED5] dark:border-[#28443C] p-6 sm:p-8 space-y-4">
            <p className="text-xs font-bold uppercase tracking-wider text-[#0F6855] dark:text-[#6EE0CC]">
              Adu Cepat Head-to-Head • TWK, TIU, TKP &amp; SKB
            </p>
            <h1 className="font-editorial text-3xl sm:text-4xl font-bold leading-tight">
              Duel Tryout CPNS 1v1 Gratis
            </h1>
            <p className="text-sm sm:text-base text-[#3B4A45] dark:text-[#B3C3BC] max-w-2xl leading-relaxed">
              Latihan soal CPNS jadi lebih seru bersama teman seperjuangan. Buat 1 kode room dalam
              hitungan detik, pilih subtes TWK, TIU, TKP, atau Campuran SKD, lalu adu ketepatan dan
              kecepatan menjawab secara live.
            </p>
            <div className="flex flex-wrap gap-3 pt-1">
              <Link
                href="/login?next=/duel"
                className="inline-flex items-center gap-2 min-h-[46px] px-5 rounded-xl bg-[#117560] hover:bg-[#0D5D4C] dark:bg-[#5EEAD4] dark:hover:bg-[#34D8C1] text-white dark:text-[#0C100F] text-sm font-bold transition-colors"
              >
                Masuk &amp; Buat Room Duel
                <IconArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/register?next=/duel"
                className="inline-flex items-center min-h-[46px] px-5 rounded-xl border border-[#117560] dark:border-[#5EEAD4] text-sm font-bold text-[#0F6855] dark:text-[#6EE0CC] hover:bg-white/60 dark:hover:bg-[#131917] transition-colors"
              >
                Daftar Akun Gratis
              </Link>
            </div>
          </section>

          <section className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="rounded-2xl border border-[#E5E3DB] dark:border-[#25302C] bg-white dark:bg-[#131917] p-5 space-y-2">
              <IconDuel className="w-5 h-5 text-[#0F6855] dark:text-[#6EE0CC]" />
              <h2 className="text-sm font-extrabold">1 Kode Undangan Instan</h2>
              <p className="text-xs text-[#3B4A45] dark:text-[#9FB2AA] leading-relaxed">
                Kirim tautan room ke WhatsApp, Telegram, atau Discord temanmu. Begitu lawan masuk,
                hitung mundur 3-2-1 langsung berjalan.
              </p>
            </div>
            <div className="rounded-2xl border border-[#E5E3DB] dark:border-[#25302C] bg-white dark:bg-[#131917] p-5 space-y-2">
              <IconClock className="w-5 h-5 text-[#0F6855] dark:text-[#6EE0CC]" />
              <h2 className="text-sm font-extrabold">Soal &amp; Timer Sinkron</h2>
              <p className="text-xs text-[#3B4A45] dark:text-[#9FB2AA] leading-relaxed">
                Kedua peserta mendapat set soal acak identik dengan progres real-time dan penentuan
                pemenang berdasarkan skor serta kecepatan.
              </p>
            </div>
            <div className="rounded-2xl border border-[#E5E3DB] dark:border-[#25302C] bg-white dark:bg-[#131917] p-5 space-y-2">
              <IconTrophy className="w-5 h-5 text-[#0F6855] dark:text-[#6EE0CC]" />
              <h2 className="text-sm font-extrabold">Pembahasan &amp; Rematch 1-Klik</h2>
              <p className="text-xs text-[#3B4A45] dark:text-[#9FB2AA] leading-relaxed">
                Setelah duel berakhir, bandingkan jawaban tiap nomor, pelajari pembahasannya, unduh
                kartu skor, atau langsung ajak rematch.
              </p>
            </div>
          </section>

          <section className="rounded-2xl border border-[#E5E3DB] dark:border-[#25302C] bg-white dark:bg-[#131917] p-6 space-y-4">
            <h2 className="font-editorial text-xl font-bold">Cara Memulai Duel 1v1 CPNS</h2>
            <ol className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs sm:text-sm text-[#3B4A45] dark:text-[#B3C3BC]">
              <li className="rounded-xl bg-[#FAF9F5] dark:bg-[#0F1513] border border-[#E5E3DB] dark:border-[#25302C] p-4 space-y-1">
                <p className="font-mono text-xs font-bold text-[#0F6855] dark:text-[#6EE0CC]">LANGKAH 1</p>
                <p className="font-bold text-[#101A17] dark:text-[#F2F7F4]">Pilih Subtes &amp; Durasi</p>
                <p>Tentukan fokus TWK, TIU, TKP, atau Campuran SKD (5 sampai 20 soal).</p>
              </li>
              <li className="rounded-xl bg-[#FAF9F5] dark:bg-[#0F1513] border border-[#E5E3DB] dark:border-[#25302C] p-4 space-y-1">
                <p className="font-mono text-xs font-bold text-[#0F6855] dark:text-[#6EE0CC]">LANGKAH 2</p>
                <p className="font-bold text-[#101A17] dark:text-[#F2F7F4]">Bagikan Kode Room</p>
                <p>Salin kode 6 karakter atau tautan langsung lalu kirim ke partner belajarmu.</p>
              </li>
              <li className="rounded-xl bg-[#FAF9F5] dark:bg-[#0F1513] border border-[#E5E3DB] dark:border-[#25302C] p-4 space-y-1">
                <p className="font-mono text-xs font-bold text-[#0F6855] dark:text-[#6EE0CC]">LANGKAH 3</p>
                <p className="font-bold text-[#101A17] dark:text-[#F2F7F4]">Tanding &amp; Bedah Soal</p>
                <p>Selesaikan soal sebelum waktu habis, lihat skor pemenang, dan evaluasi bersama.</p>
              </li>
            </ol>
          </section>

          <section className="rounded-2xl border border-[#E5E3DB] dark:border-[#25302C] bg-white dark:bg-[#131917] p-6 space-y-4">
            <h2 className="font-editorial text-xl font-bold">Pertanyaan Umum Duel 1v1</h2>
            <div className="divide-y divide-[#E5E3DB] dark:divide-[#25302C]">
              {DUEL_FAQS.map((faq) => (
                <div key={faq.question} className="py-3.5 first:pt-0 last:pb-0 space-y-1">
                  <h3 className="text-sm font-bold text-[#101A17] dark:text-[#F2F7F4]">{faq.question}</h3>
                  <p className="text-xs sm:text-sm text-[#3B4A45] dark:text-[#9FB2AA] leading-relaxed">
                    {faq.answer}
                  </p>
                </div>
              ))}
            </div>
          </section>
        </main>
        <SiteFooter />
      </div>
    );
  }

  const [rooms, subtestCounts] = await Promise.all([
    prisma.duelRoom.findMany({
      where: {
        OR: [{ hostId: user.id }, { opponentId: user.id }],
        status: { not: "CANCELLED" },
      },
      include: {
        host: { select: { id: true, name: true } },
        opponent: { select: { id: true, name: true } },
      },
      orderBy: { createdAt: "desc" },
      take: 15,
    }),
    prisma.subtest.findMany({
      include: {
        topics: {
          include: {
            _count: {
              select: { questions: { where: { package: { isPublished: true } } } },
            },
          },
        },
      },
    }),
  ]);

  const countsByCode: Record<string, number> = {};
  let skdTotal = 0;
  for (const st of subtestCounts) {
    const sum = st.topics.reduce((acc, t) => acc + t._count.questions, 0);
    countsByCode[st.code] = sum;
    if (["TWK", "TIU", "TKP"].includes(st.code)) {
      skdTotal += sum;
    }
  }
  countsByCode.ALL = skdTotal;

  const completed = rooms.filter((r) => r.status === "COMPLETED");
  const wins = completed.filter((r) => r.winnerId === user.id).length;
  const draws = completed.filter((r) => r.winnerId === "DRAW").length;
  const losses = completed.length - wins - draws;

  const history: DuelHistoryItem[] = rooms.map((r) => {
    const isHost = r.hostId === user.id;
    const myScore = isHost ? r.hostScore : r.opponentScore;
    const oppScore = isHost ? r.opponentScore : r.hostScore;
    const maxScore = isHost ? r.hostMaxScore : r.opponentMaxScore;
    const oppName = isHost ? r.opponent?.name ?? null : r.host.name;

    return {
      code: r.code,
      status: r.status,
      subtestFilter: r.subtestFilter,
      questionCount: r.questionCount,
      durationSec: r.durationSec,
      isHost,
      opponentName: oppName,
      myScore,
      oppScore,
      maxScore,
      outcome:
        r.status !== "COMPLETED"
          ? "PENDING"
          : r.winnerId === "DRAW"
            ? "DRAW"
            : r.winnerId === user.id
              ? "WIN"
              : "LOSS",
      createdAtIso: r.createdAt.toISOString(),
    };
  });

  return (
    <AppShell user={user} mode="member" title="Duel 1v1 (Mabar)">
      <DuelLobbyClient
        countsByCode={countsByCode}
        stats={{ totalCompleted: completed.length, wins, draws, losses }}
        history={history}
      />
    </AppShell>
  );
}
