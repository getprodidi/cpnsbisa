import React from "react";
import type { Metadata } from "next";
import { buildPublicMetadata } from "@/lib/seo-meta";
import Link from "next/link";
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
import { RuangBelajarLobbyClient, type StudyRoomHistoryItem } from "./RuangBelajarLobbyClient";
import { IconArrowRight, IconClock, IconTrophy, IconUser } from "@/components/Icons";

export const dynamic = "force-dynamic";

export const metadata: Metadata = buildPublicMetadata({
  path: "/ruang-belajar",
  title: "Ruang Mabar Tryout CPNS 2026 (3-20 Orang)",
  description:
    "Buat ruang belajar bersama 3 sampai 20 peserta CPNS dalam 1 kode room: soal serentak, timer sinkron, klasemen live, dan pembahasan lengkap gratis.",
});

const STUDY_ROOM_FAQS = [
  {
    question: "Berapa peserta yang bisa bergabung dalam satu Ruang Mabar CPNS?",
    answer:
      "Host dapat memilih kapasitas ruang mulai dari 5, 10, 15, hingga maksimal 20 peserta sekaligus dalam satu kode undangan yang sama.",
  },
  {
    question: "Subtes apa saja yang tersedia di Ruang Mabar CPNSbisa!?",
    answer:
      "Kamu bisa memilih latihan Campuran SKD (TWK, TIU, TKP) maupun fokus satu subtes spesifik seperti TWK saja, TIU saja, atau TKP saja dengan durasi 5 hingga 20 menit.",
  },
  {
    question: "Apakah Ruang Mabar grup ini benar-benar gratis?",
    answer:
      "Ya, seluruh fitur pembuatan ruang, pengerjaan soal serentak, papan peringkat langsung, hingga pembahasan lengkap tersedia 100% gratis dengan akun CPNSbisa!.",
  },
];

export default async function RuangBelajarPage() {
  const user = await getSessionUser();

  if (!user) {
    return (
      <div className="min-h-screen bg-[#FAF9F5] dark:bg-[#0C100F] text-[#101A17] dark:text-[#F2F7F4]">
        <JsonLd
          data={[
            buildWebAppJsonLd({
              name: "Ruang Mabar Tryout CPNS 2026 (3-20 Orang)",
              description:
                "Ruang belajar bersama 3 sampai 20 peserta CPNS dalam satu kode room dengan soal serentak, timer sinkron, dan klasemen langsung.",
              path: "/ruang-belajar",
            }),
            buildBreadcrumbJsonLd([
              { name: "Beranda", path: "/" },
              { name: "Ruang Mabar Grup", path: "/ruang-belajar" },
            ]),
            buildFaqJsonLd(STUDY_ROOM_FAQS),
          ]}
        />
        <LandingNavbar isLoggedIn={false} isAdmin={false} />
        <main id="main-content" className="max-w-4xl mx-auto px-4 sm:px-6 py-12 space-y-8">
          <section className="rounded-2xl bg-[#EBF3EF] dark:bg-[#172420] border border-[#CADED5] dark:border-[#28443C] p-6 sm:p-8 space-y-4">
            <p className="text-xs font-bold uppercase tracking-wider text-[#0F6855] dark:text-[#6EE0CC]">
              Belajar Bareng Komunitas • 3 sampai 20 Peserta
            </p>
            <h1 className="font-editorial text-3xl sm:text-4xl font-bold leading-tight">
              Ruang Mabar Grup CPNS 2026
            </h1>
            <p className="text-sm sm:text-base text-[#3B4A45] dark:text-[#B3C3BC] max-w-2xl leading-relaxed">
              Buat 1 kode ruang, bagikan ke teman satu jurusan atau grup belajar, lalu kerjakan
              set soal TWK, TIU, TKP, atau SKB serentak dengan timer sinkron dan papan peringkat
              langsung.
            </p>
            <div className="flex flex-wrap gap-3 pt-1">
              <Link
                href="/login?next=/ruang-belajar"
                className="inline-flex items-center gap-2 min-h-[46px] px-5 rounded-xl bg-[#117560] dark:bg-[#5EEAD4] text-white dark:text-[#0C100F] text-sm font-bold"
              >
                Masuk untuk Buat Ruang Mabar
                <IconArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/register"
                className="inline-flex items-center min-h-[46px] px-5 rounded-xl border border-[#117560] dark:border-[#5EEAD4] text-sm font-bold text-[#0F6855] dark:text-[#6EE0CC]"
              >
                Daftar Akun Gratis
              </Link>
            </div>
          </section>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="rounded-2xl border border-[#E5E3DB] dark:border-[#25302C] bg-white dark:bg-[#131917] p-5 space-y-2">
              <IconUser className="w-5 h-5 text-[#0F6855] dark:text-[#6EE0CC]" />
              <h2 className="text-sm font-extrabold">Hingga 20 Peserta Serentak</h2>
              <p className="text-xs text-[#3B4A45] dark:text-[#9FB2AA] leading-relaxed">
                Cocok untuk kelas bimbel mandiri, grup WhatsApp jurusan, atau sparring mingguan
                bersama teman kampus.
              </p>
            </div>
            <div className="rounded-2xl border border-[#E5E3DB] dark:border-[#25302C] bg-white dark:bg-[#131917] p-5 space-y-2">
              <IconClock className="w-5 h-5 text-[#0F6855] dark:text-[#6EE0CC]" />
              <h2 className="text-sm font-extrabold">Timer &amp; Soal Identik</h2>
              <p className="text-xs text-[#3B4A45] dark:text-[#9FB2AA] leading-relaxed">
                Seluruh peserta mendapatkan urutan soal dan waktu hitung mundur yang sama begitu
                host menekan tombol mulai.
              </p>
            </div>
            <div className="rounded-2xl border border-[#E5E3DB] dark:border-[#25302C] bg-white dark:bg-[#131917] p-5 space-y-2">
              <IconTrophy className="w-5 h-5 text-[#0F6855] dark:text-[#6EE0CC]" />
              <h2 className="text-sm font-extrabold">Papan Skor &amp; Bedah Soal</h2>
              <p className="text-xs text-[#3B4A45] dark:text-[#9FB2AA] leading-relaxed">
                Setelah semua selesai atau waktu habis, klasemen grup dan pembahasan lengkap tiap
                soal langsung terbuka otomatis.
              </p>
            </div>
          </div>

          <section className="rounded-2xl border border-[#E5E3DB] dark:border-[#25302C] bg-white dark:bg-[#131917] p-6 space-y-4">
            <h2 className="font-editorial text-xl font-bold">Cara Mengadakan Mabar Tryout Grup</h2>
            <ol className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs sm:text-sm text-[#3B4A45] dark:text-[#B3C3BC]">
              <li className="rounded-xl bg-[#FAF9F5] dark:bg-[#0F1513] border border-[#E5E3DB] dark:border-[#25302C] p-4 space-y-1">
                <p className="font-mono text-xs font-bold text-[#0F6855] dark:text-[#6EE0CC]">LANGKAH 1</p>
                <p className="font-bold text-[#101A17] dark:text-[#F2F7F4]">Atur Ruang &amp; Subtes</p>
                <p>Beri judul sesi, pilih kapasitas 5-20 peserta, jumlah soal, serta durasi timer.</p>
              </li>
              <li className="rounded-xl bg-[#FAF9F5] dark:bg-[#0F1513] border border-[#E5E3DB] dark:border-[#25302C] p-4 space-y-1">
                <p className="font-mono text-xs font-bold text-[#0F6855] dark:text-[#6EE0CC]">LANGKAH 2</p>
                <p className="font-bold text-[#101A17] dark:text-[#F2F7F4]">Bagikan ke Grup Belajar</p>
                <p>Kirim tautan room ke grup WhatsApp, Telegram, atau Discord komunitas CPNS-mu.</p>
              </li>
              <li className="rounded-xl bg-[#FAF9F5] dark:bg-[#0F1513] border border-[#E5E3DB] dark:border-[#25302C] p-4 space-y-1">
                <p className="font-mono text-xs font-bold text-[#0F6855] dark:text-[#6EE0CC]">LANGKAH 3</p>
                <p className="font-bold text-[#101A17] dark:text-[#F2F7F4]">Mulai Serentak &amp; Evaluasi</p>
                <p>Pantau progres live, adu skor klasemen grup, lalu bedah kunci jawaban bersama.</p>
              </li>
            </ol>
          </section>

          <section className="rounded-2xl border border-[#E5E3DB] dark:border-[#25302C] bg-white dark:bg-[#131917] p-6 space-y-4">
            <h2 className="font-editorial text-xl font-bold">Pertanyaan Umum Ruang Mabar</h2>
            <div className="divide-y divide-[#E5E3DB] dark:divide-[#25302C]">
              {STUDY_ROOM_FAQS.map((faq) => (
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

  const entries = await prisma.studyRoomParticipant.findMany({
    where: { userId: user.id },
    include: {
      room: {
        include: {
          host: { select: { name: true } },
          _count: { select: { participants: true } },
        },
      },
    },
    orderBy: { joinedAt: "desc" },
    take: 16,
  });

  const history: StudyRoomHistoryItem[] = entries.map((e) => ({
    code: e.room.code,
    title: e.room.title,
    status: e.room.status,
    subtestFilter: e.room.subtestFilter,
    questionCount: e.room.questionCount,
    durationSec: e.room.durationSec,
    maxParticipants: e.room.maxParticipants,
    participantCount: e.room._count.participants,
    hostName: e.room.host.name,
    isHost: e.room.hostId === user.id,
    myScore: e.score,
    maxScore: e.maxScore || e.room.questionCount * 5,
    finished: e.finishedAt !== null,
    createdAtIso: e.room.createdAt.toISOString(),
  }));

  return (
    <AppShell user={user} mode="member" title="Ruang Mabar Grup">
      <div className="max-w-5xl space-y-5">
        <section className="rounded-2xl bg-[#EBF3EF] dark:bg-[#172420] border border-[#CADED5] dark:border-[#28443C] p-5 sm:p-6 space-y-1.5">
          <p className="text-xs font-semibold text-[#0F6855] dark:text-[#6EE0CC]">
            Mabar Komunitas • 3 sampai 20 Peserta per Ruang
          </p>
          <h1 className="font-editorial text-2xl sm:text-3xl font-bold text-[#101A17] dark:text-[#F2F7F4]">
            Ruang Mabar Grup CPNS 2026
          </h1>
          <p className="text-sm text-[#3B4A45] dark:text-[#B3C3BC] max-w-2xl">
            Buat ruang belajar bersama dengan 1 kode undangan. Kerjakan soal yang sama serentak,
            pantau progres teman secara langsung, dan bahas jawabannya bersama.
          </p>
        </section>
        <RuangBelajarLobbyClient history={history} />
      </div>
    </AppShell>
  );
}
