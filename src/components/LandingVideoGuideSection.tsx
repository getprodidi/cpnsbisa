"use client";

import React, { useState } from "react";
import Link from "next/link";
import { extractDirectVideoUrl, extractYoutubeId } from "@/lib/youtube";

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
  const activeDirectUrl = activeVideo ? extractDirectVideoUrl(activeVideo.youtubeId) : null;
  const activeYoutubeId =
    activeVideo && !activeDirectUrl ? extractYoutubeId(activeVideo.youtubeId) : null;
  const guideSteps = buildGuideSteps(materialCount, skdDrillCount);

  return (
    <section
      id="panduan-video"
      className="px-4 sm:px-8 lg:px-12 2xl:px-16 pb-10 sm:pb-14 xl:pb-16 space-y-6"
    >
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div className="space-y-1.5">
          <p className="text-xs font-semibold text-[#0F6855] dark:text-[#6EE0CC]">
            Panduan memulai
          </p>
          <h2 className="font-editorial text-2xl sm:text-3xl font-bold tracking-[-0.015em] text-[#101A17] dark:text-[#F2F7F4]">
            {activeVideo
              ? "Tonton Video Panduan Singkat Sebelum Mulai"
              : "Cara Pakai CPNSbisa! dalam 4 Langkah Mudah"}
          </h2>
          <p className="text-[15px] text-[#3B4A45] dark:text-[#9FB2AA] max-w-2xl leading-[1.72]">
            {activeVideo
              ? "Pelajari alur tercepat mencari formasi 2026, menyiapkan berkas anti-TMS, hingga latihan CAT SKD & SKB."
              : "Alur belajar terstruktur dari riset formasi 2026 sampai simulasi CAT BKN 110 soal yang semuanya gratis."}
          </p>
        </div>
        <Link
          href="/bedah-tiu"
          className="inline-flex items-center justify-center min-h-[44px] px-4 rounded-xl bg-white dark:bg-[#131917] border border-[#DDDAD0] dark:border-[#25302C] hover:border-[#117560] dark:hover:border-[#5EEAD4] text-xs sm:text-sm font-bold text-[#0F6855] dark:text-[#6EE0CC] transition-[transform,border-color,color] duration-150 ease-out active:scale-[0.96] shrink-0"
        >
          Tonton Seri Video Bedah TIU (12 Eps) -&gt;
        </Link>
      </div>

      {activeVideo ? (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
          {/* Primary Lite YouTube or Cloudflare R2 MP4 Player */}
          <div className="lg:col-span-8 rounded-2xl overflow-hidden bg-[#131917] border border-[#25302C]">
            <div className="relative w-full aspect-video bg-black">
              {activeDirectUrl ? (
                <video
                  key={activeDirectUrl}
                  src={activeDirectUrl}
                  controls
                  playsInline
                  preload="metadata"
                  className="absolute inset-0 w-full h-full object-contain bg-black"
                />
              ) : activeYoutubeId && playingId === activeYoutubeId ? (
                <iframe
                  title={activeVideo.title}
                  src={`https://www.youtube-nocookie.com/embed/${activeYoutubeId}?autoplay=1&rel=0`}
                  className="absolute inset-0 w-full h-full"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              ) : activeYoutubeId ? (
                <button
                  type="button"
                  onClick={() => setPlayingId(activeYoutubeId)}
                  aria-label={`Putar video ${activeVideo.title}`}
                  className="group relative w-full h-full block text-left"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={`https://i.ytimg.com/vi/${activeYoutubeId}/hqdefault.jpg`}
                    alt={activeVideo.title}
                    width={480}
                    height={360}
                    loading="lazy"
                    className="w-full h-full object-cover opacity-85 group-hover:opacity-95 outline outline-1 -outline-offset-1 outline-black/10 dark:outline-white/10 transition-opacity duration-200"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0C100F]/80 via-[#0C100F]/20 to-transparent flex items-center justify-center">
                    <span className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-white group-hover:scale-105 group-active:scale-[0.96] text-[#101A17] inline-flex items-center justify-center shadow-xl transition-transform duration-150 ease-out">
                      <svg aria-hidden="true" viewBox="0 0 24 24" className="w-8 h-8 ml-1" fill="currentColor">
                        <path d="M8 5v14l11-7z" />
                      </svg>
                    </span>
                  </div>
                  <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between gap-3">
                    <span className="px-3 py-1 rounded-lg bg-[#131917]/90 text-[#F2F7F4] text-xs font-bold">
                      {activeVideo.category} • {activeVideo.duration}
                    </span>
                    <span className="px-3 py-1 rounded-lg bg-white/95 text-[#101A17] text-xs font-bold">
                      Putar video
                    </span>
                  </div>
                </button>
              ) : (
                <div className="w-full h-full flex items-center justify-center text-xs text-slate-300 px-6 text-center">
                  Sumber video sedang dalam pembaruan.
                </div>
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
              <div className="rounded-[20px] bg-white dark:bg-[#131917] border border-[#E5E3DB] dark:border-[#25302C] p-2 space-y-1.5">
                <p className="text-xs font-semibold text-[#525E59] dark:text-[#9FB2AA] px-2 pt-1">
                  Daftar video panduan ({videos.length})
                </p>
                {videos.map((v, idx) => {
                  const isSelected = idx === selectedIdx;
                  const itemDirect = extractDirectVideoUrl(v.youtubeId);
                  const itemYtId = itemDirect ? null : extractYoutubeId(v.youtubeId);
                  return (
                    <button
                      key={v.id}
                      type="button"
                      onClick={() => {
                        setSelectedIdx(idx);
                        setPlayingId(null);
                      }}
                      className={`w-full text-left flex gap-3 p-1.5 rounded-xl border transition-[transform,background-color,border-color] duration-150 ease-out active:scale-[0.96] ${
                        isSelected
                          ? "bg-[#FAF9F5] dark:bg-[#1B2320] border-[#117560] dark:border-[#6EE0CC]/60"
                          : "bg-transparent border-transparent hover:bg-[#FAF9F5] dark:hover:bg-[#1B2320]/60"
                      }`}
                    >
                      {itemDirect ? (
                        <div className="w-20 h-14 rounded-md shrink-0 bg-[#101A17] outline outline-1 -outline-offset-1 outline-white/10 flex items-center justify-center font-mono text-[10px] font-bold text-[#5EEAD4]">
                          R2 MP4
                        </div>
                      ) : itemYtId ? (
                        /* eslint-disable-next-line @next/next/no-img-element */
                        <img
                          src={`https://i.ytimg.com/vi/${itemYtId}/hqdefault.jpg`}
                          alt={v.title}
                          width={160}
                          height={112}
                          loading="lazy"
                          className="w-20 h-14 object-cover rounded-md shrink-0 bg-slate-900 outline outline-1 -outline-offset-1 outline-black/10 dark:outline-white/10"
                        />
                      ) : (
                        <div className="w-20 h-14 rounded-md shrink-0 bg-[#101A17] outline outline-1 -outline-offset-1 outline-white/10 flex items-center justify-center font-mono text-[10px] font-bold text-[#9FB2AA]">
                          VIDEO
                        </div>
                      )}
                      <div className="min-w-0">
                        <p className="text-[11px] font-semibold text-[#0F6855] dark:text-[#6EE0CC]">
                          {v.category} • {v.duration}
                        </p>
                        <p className="text-xs font-bold text-[#101A17] dark:text-[#F2F7F4] line-clamp-2 mt-0.5">
                          {v.title}
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>
            ) : (
              <div className="rounded-[20px] bg-white dark:bg-[#131917] border border-[#E5E3DB] dark:border-[#25302C] p-3 space-y-1.5">
                <p className="text-xs font-semibold text-[#0F6855] dark:text-[#6EE0CC] px-2.5 pt-1">
                  Ringkasan 4 langkah di video
                </p>
                {guideSteps.map((s) => (
                  <Link
                    key={s.step}
                    href={s.href}
                    className="group flex items-start gap-3 p-2.5 rounded-lg hover:bg-[#FAF9F5] dark:hover:bg-[#1B2320] transition-colors"
                  >
                    <span className="font-editorial w-7 h-7 rounded-full bg-[#F3F2EC] dark:bg-[#1B2320] text-[#0F6855] dark:text-[#6EE0CC] border border-[#E5E3DB] dark:border-[#25302C] text-xs font-bold inline-flex items-center justify-center shrink-0 tabular-nums">
                      {s.step}
                    </span>
                    <div>
                      <p className="text-xs font-extrabold text-[#101A17] dark:text-[#F2F7F4] group-hover:text-[#0F6855] dark:group-hover:text-[#6EE0CC]">
                        {s.title}
                      </p>
                      <p className="text-xs text-[#525E59] dark:text-[#9FB2AA] mt-0.5 leading-relaxed">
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
              className="group rounded-2xl bg-white dark:bg-[#131917] border border-[#E5E3DB] dark:border-[#25302C] hover:border-[#117560] dark:hover:border-[#6EE0CC]/50 p-5 sm:p-6 flex flex-col justify-between gap-4 transition-colors"
            >
              <div className="space-y-2.5">
                <span className="font-editorial text-2xl font-bold italic text-[#0F6855] dark:text-[#6EE0CC] block leading-none tabular-nums">
                  {s.step}
                </span>
                <h3 className="text-base font-extrabold text-[#101A17] dark:text-[#F2F7F4] group-hover:text-[#0F6855] dark:group-hover:text-[#6EE0CC] leading-snug">
                  {s.title}
                </h3>
                <p className="text-[13.5px] text-[#3B4A45] dark:text-[#9FB2AA] leading-[1.68]">
                  {s.desc}
                </p>
              </div>
              <span className="text-xs font-bold text-[#0F6855] dark:text-[#6EE0CC] group-hover:underline">
                {s.cta}
              </span>
            </Link>
          ))}
        </div>
      )}
    </section>
  );
}
