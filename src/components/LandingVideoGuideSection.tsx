"use client";

import React, { useState } from "react";
import Link from "next/link";

export interface PublicTutorialVideo {
  id: string;
  title: string;
  description: string;
  category: string;
  youtubeId: string;
  duration: string;
}

function buildGuideSteps(materialCount: number, skdDrillCount: number) {
  return [
    {
      step: "01",
      title: "Cari & Bandingkan Formasi 2026",
      desc: "Ketik jurusanmu di /formasi, filter instansi tujuan, lalu bandingkan gaji & kuota hingga 3 formasi sekaligus tanpa login.",
      href: "/formasi",
      cta: "Buka Formasi 2026",
    },
    {
      step: "02",
      title: "Impor ke Checklist Berkas",
      desc: "Klik impor syarat dokumen resmi BKN ke /checklist agar seluruh berkas wajib terpantau rapi dan anti-TMS.",
      href: "/checklist",
      cta: "Coba Checklist Berkas",
    },
    {
      step: "03",
      title: "Pelajari Kisi-kisi & Tryout CAT",
      desc: `Baca ${materialCount} modul kisi-kisi resmi gratis, lalu uji kemampuan lewat Tryout Akbar 110 soal, ${skdDrillCount} paket Drill SKD, atau Custom Drill.`,
      href: "/kisi-kisi",
      cta: `Baca ${materialCount} Modul Kisi-kisi`,
    },
    {
      step: "04",
      title: "Jaga Konsistensi 5 Menit/Hari",
      desc: "Kerjakan Kuis Harian 5 soal, ulangi 52 Flashcard hafalan, dan pasang CPNSbisa! ke layar utama HP seperti aplikasi.",
      href: "/register",
      cta: "Mulai Gratis Sekarang",
    },
  ];
}

export function LandingVideoGuideSection({
  videos,
  materialCount = 31,
  skdDrillCount = 12,
}: {
  videos: PublicTutorialVideo[];
  materialCount?: number;
  skdDrillCount?: number;
}) {
  const [selectedIdx, setSelectedIdx] = useState(0);
  const [playingId, setPlayingId] = useState<string | null>(null);

  const activeVideo = videos[selectedIdx] || videos[0] || null;
  const guideSteps = buildGuideSteps(materialCount, skdDrillCount);

  return (
    <section
      id="panduan-video"
      className="px-4 sm:px-8 lg:px-12 2xl:px-16 pb-10 sm:pb-14 xl:pb-16 space-y-6"
    >
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div className="space-y-1.5">
          <p className="text-xs font-bold text-[#3445C2] dark:text-[#93B4FF]">
            Panduan memulai
          </p>
          <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#111318] dark:text-white">
            {activeVideo
              ? "Tonton Video Panduan Singkat Sebelum Mulai"
              : "Cara Pakai CPNSbisa! dalam 4 Langkah Mudah"}
          </h2>
          <p className="text-sm text-[#475569] dark:text-[#94A3B8] max-w-2xl">
            {activeVideo
              ? "Pelajari alur tercepat mencari formasi 2026, menyiapkan berkas anti-TMS, hingga latihan CAT SKD & SKB."
              : "Alur belajar terstruktur dari riset formasi 2026 sampai simulasi CAT BKN 110 soal yang semuanya gratis."}
          </p>
        </div>
      </div>

      {activeVideo ? (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
          {/* Primary Lite YouTube Player */}
          <div className="lg:col-span-8 rounded-3xl overflow-hidden bg-[#121728] border border-[#1E293B] shadow-lg">
            <div className="relative w-full aspect-video bg-black">
              {playingId === activeVideo.youtubeId ? (
                <iframe
                  title={activeVideo.title}
                  src={`https://www.youtube-nocookie.com/embed/${activeVideo.youtubeId}?autoplay=1&rel=0`}
                  className="absolute inset-0 w-full h-full"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              ) : (
                <button
                  type="button"
                  onClick={() => setPlayingId(activeVideo.youtubeId)}
                  aria-label={`Putar video ${activeVideo.title}`}
                  className="group relative w-full h-full block text-left"
                >
                  <img
                    src={`https://i.ytimg.com/vi/${activeVideo.youtubeId}/hqdefault.jpg`}
                    alt={activeVideo.title}
                    width={480}
                    height={360}
                    loading="lazy"
                    className="w-full h-full object-cover opacity-85 group-hover:opacity-95 transition-opacity"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0B1120]/80 via-[#0B1120]/20 to-transparent flex items-center justify-center">
                    <span className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-[#D9FA4D] group-hover:scale-105 text-[#111318] inline-flex items-center justify-center shadow-2xl transition-transform">
                      <svg viewBox="0 0 24 24" className="w-8 h-8 ml-1" fill="currentColor">
                        <path d="M8 5v14l11-7z" />
                      </svg>
                    </span>
                  </div>
                  <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between gap-3">
                    <span className="px-3 py-1 rounded-full bg-[#121728]/90 text-[#D9FA4D] text-xs font-extrabold">
                      {activeVideo.category} • {activeVideo.duration}
                    </span>
                    <span className="px-3 py-1 rounded-full bg-white/90 text-[#111318] text-xs font-bold">
                      Klik untuk memutar ▶
                    </span>
                  </div>
                </button>
              )}
            </div>
            <div className="p-5 text-white space-y-1">
              <h3 className="text-base sm:text-lg font-extrabold">{activeVideo.title}</h3>
              {activeVideo.description && (
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                  {activeVideo.description}
                </p>
              )}
            </div>
          </div>

          {/* Right side: Playlist (if > 1 video) or Quick 4-step companion */}
          <div className="lg:col-span-4 space-y-3">
            {videos.length > 1 ? (
              <div className="rounded-3xl bg-[#F5F6FA] dark:bg-[#111827] border border-[#E5E9F8] dark:border-[#263348] p-4 space-y-2.5">
                <p className="text-xs font-extrabold uppercase tracking-wide text-[#475569] dark:text-[#94A3B8] px-1">
                  Daftar Video Panduan ({videos.length})
                </p>
                {videos.map((v, idx) => {
                  const isSelected = idx === selectedIdx;
                  return (
                    <button
                      key={v.id}
                      type="button"
                      onClick={() => {
                        setSelectedIdx(idx);
                        setPlayingId(null);
                      }}
                      className={`w-full text-left flex gap-3 p-2.5 rounded-2xl border transition-colors ${
                        isSelected
                          ? "bg-white dark:bg-[#1E293B] border-[#3445C2] shadow-xs"
                          : "bg-transparent border-transparent hover:bg-white/70 dark:hover:bg-[#1E293B]/60"
                      }`}
                    >
                      <img
                        src={`https://i.ytimg.com/vi/${v.youtubeId}/hqdefault.jpg`}
                        alt={v.title}
                        width={160}
                        height={112}
                        loading="lazy"
                        className="w-20 h-14 object-cover rounded-xl shrink-0 bg-slate-900"
                      />
                      <div className="min-w-0">
                        <p className="text-[10px] font-extrabold text-[#3445C2] dark:text-[#93B4FF]">
                          {v.category} • {v.duration}
                        </p>
                        <p className="text-xs font-bold text-[#111318] dark:text-white line-clamp-2 mt-0.5">
                          {v.title}
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>
            ) : (
              <div className="rounded-3xl bg-[#F5F6FA] dark:bg-[#111827] border border-[#E5E9F8] dark:border-[#263348] p-5 space-y-3">
                <p className="text-xs font-extrabold uppercase tracking-wide text-[#3445C2] dark:text-[#93B4FF]">
                  Ringkasan 4 Langkah di Video
                </p>
                {guideSteps.map((s) => (
                  <Link
                    key={s.step}
                    href={s.href}
                    className="group flex items-start gap-3 p-2.5 rounded-2xl hover:bg-white dark:hover:bg-[#1E293B] transition-colors"
                  >
                    <span className="w-7 h-7 rounded-full bg-[#121728] dark:bg-[#D9FA4D] text-white dark:text-[#111318] text-xs font-extrabold inline-flex items-center justify-center shrink-0">
                      {s.step}
                    </span>
                    <div>
                      <p className="text-xs font-extrabold text-[#111318] dark:text-white group-hover:text-[#3445C2] dark:group-hover:text-[#93B4FF]">
                        {s.title}
                      </p>
                      <p className="text-[11px] text-[#475569] dark:text-[#94A3B8] mt-0.5 leading-relaxed">
                        {s.desc}
                      </p>
                    </div>
                  </Link>
                ))}
              </div>
            )}
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {guideSteps.map((s) => (
            <Link
              key={s.step}
              href={s.href}
              className="group rounded-3xl bg-[#F5F6FA] dark:bg-[#111827] border border-[#E5E9F8] dark:border-[#263348] hover:border-[#3445C2] p-5 flex flex-col justify-between gap-4 transition-colors"
            >
              <div className="space-y-2.5">
                <span className="inline-flex items-center justify-center w-9 h-9 rounded-xl bg-[#121728] dark:bg-[#D9FA4D] text-[#D9FA4D] dark:text-[#111318] text-xs font-extrabold font-mono">
                  {s.step}
                </span>
                <h3 className="text-base font-extrabold text-[#111318] dark:text-white group-hover:text-[#3445C2] dark:group-hover:text-[#93B4FF] leading-snug">
                  {s.title}
                </h3>
                <p className="text-xs text-[#475569] dark:text-[#94A3B8] leading-relaxed">
                  {s.desc}
                </p>
              </div>
              <span className="text-xs font-bold text-[#3445C2] dark:text-[#93B4FF]">
                {s.cta}
              </span>
            </Link>
          ))}
        </div>
      )}
    </section>
  );
}
