"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import {
  buildEpisodeMediaUrls,
  type BedahTiuCategory,
  type BedahTiuEpisode,
} from "@/lib/bedah-tiu-series";
import { extractYoutubeId } from "@/lib/youtube";
import {
  IconArrowLeft,
  IconArrowRight,
  IconBook,
  IconCheckCircle,
  IconClock,
  IconFlag,
  IconLink,
  IconTarget,
} from "@/components/Icons";

interface BedahTiuClientProps {
  episodes: BedahTiuEpisode[];
  r2BaseUrl: string;
  initialEpisodeNumber: number;
  isLoggedIn: boolean;
}

interface LocalBedahProgress {
  watched: number[];
  quizCorrect: number[];
}

const PROGRESS_KEY = "cpnsbisa_bedah_tiu_progress_v1";

function loadProgress(): LocalBedahProgress {
  if (typeof window === "undefined") return { watched: [], quizCorrect: [] };
  try {
    const raw = window.localStorage.getItem(PROGRESS_KEY);
    if (!raw) return { watched: [], quizCorrect: [] };
    const parsed = JSON.parse(raw) as Partial<LocalBedahProgress>;
    return {
      watched: Array.isArray(parsed.watched) ? parsed.watched.filter((n) => typeof n === "number") : [],
      quizCorrect: Array.isArray(parsed.quizCorrect)
        ? parsed.quizCorrect.filter((n) => typeof n === "number")
        : [],
    };
  } catch {
    return { watched: [], quizCorrect: [] };
  }
}

export function BedahTiuClient({
  episodes,
  r2BaseUrl,
  initialEpisodeNumber,
  isLoggedIn,
}: BedahTiuClientProps) {
  const [activeEpNum, setActiveEpNum] = useState<number>(() => {
    const exists = episodes.some((e) => e.episodeNumber === initialEpisodeNumber);
    return exists ? initialEpisodeNumber : episodes[0]?.episodeNumber ?? 1;
  });
  const [categoryFilter, setCategoryFilter] = useState<"Semua" | BedahTiuCategory>("Semua");
  const [progress, setProgress] = useState<LocalBedahProgress>({ watched: [], quizCorrect: [] });
  const [selectedAnswers, setSelectedAnswers] = useState<Record<number, "A" | "B" | "C" | "D" | "E">>({});
  const [playbackRate, setPlaybackRate] = useState<number>(1);
  const [videoFailedSlugs, setVideoFailedSlugs] = useState<Record<string, boolean>>({});
  const [posterFailedSlugs, setPosterFailedSlugs] = useState<Record<string, boolean>>({});
  const [ytPlayingSlug, setYtPlayingSlug] = useState<string | null>(null);
  const [copiedSlug, setCopiedSlug] = useState<string | null>(null);

  const videoRef = useRef<HTMLVideoElement | null>(null);

  useEffect(() => {
    setProgress(loadProgress());
  }, []);

  const persistProgress = (next: LocalBedahProgress) => {
    setProgress(next);
    try {
      window.localStorage.setItem(PROGRESS_KEY, JSON.stringify(next));
    } catch {
      // Ignore storage quota errors
    }
  };

  const activeEpisode = useMemo(
    () => episodes.find((e) => e.episodeNumber === activeEpNum) ?? episodes[0],
    [activeEpNum, episodes]
  );

  const activeMedia = useMemo(
    () => buildEpisodeMediaUrls(activeEpisode, r2BaseUrl),
    [activeEpisode, r2BaseUrl]
  );

  const filteredEpisodes = useMemo(() => {
    if (categoryFilter === "Semua") return episodes;
    return episodes.filter((e) => e.category === categoryFilter);
  }, [categoryFilter, episodes]);

  const activeIdx = episodes.findIndex((e) => e.episodeNumber === activeEpisode.episodeNumber);
  const prevEp = activeIdx > 0 ? episodes[activeIdx - 1] : null;
  const nextEp = activeIdx >= 0 && activeIdx < episodes.length - 1 ? episodes[activeIdx + 1] : null;

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.playbackRate = playbackRate;
    }
  }, [playbackRate, activeEpisode.slug]);

  const selectEpisode = (epNum: number) => {
    setActiveEpNum(epNum);
    setYtPlayingSlug(null);
    if (typeof window !== "undefined") {
      const url = new URL(window.location.href);
      url.searchParams.set("ep", String(epNum));
      window.history.replaceState({}, "", url.toString());
    }
  };

  const toggleWatched = (epNum: number, forceTrue = false) => {
    const already = progress.watched.includes(epNum);
    if (forceTrue && already) return;
    const watched = already && !forceTrue
      ? progress.watched.filter((n) => n !== epNum)
      : [...progress.watched, epNum];
    persistProgress({ ...progress, watched });
  };

  const handleAnswerQuiz = (label: "A" | "B" | "C" | "D" | "E") => {
    const epNum = activeEpisode.episodeNumber;
    if (selectedAnswers[epNum]) return;
    setSelectedAnswers((prev) => ({ ...prev, [epNum]: label }));

    if (label === activeEpisode.question.correctLabel && !progress.quizCorrect.includes(epNum)) {
      persistProgress({
        ...progress,
        quizCorrect: [...progress.quizCorrect, epNum],
      });
    }
  };

  const handleCopyEpisodeLink = async () => {
    if (typeof window === "undefined") return;
    const shareUrl = `${window.location.origin}/bedah-tiu?ep=${activeEpisode.episodeNumber}`;
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopiedSlug(activeEpisode.slug);
      window.setTimeout(() => setCopiedSlug(null), 2400);
    } catch {
      // Fallback: ignore if clipboard API unavailable
    }
  };

  const watchedCount = progress.watched.length;
  const quizSolvedCount = progress.quizCorrect.length;
  const watchedPct = episodes.length > 0 ? Math.round((watchedCount / episodes.length) * 100) : 0;

  const isActiveWatched = progress.watched.includes(activeEpisode.episodeNumber);
  const chosenAnswer = selectedAnswers[activeEpisode.episodeNumber] ?? null;
  const isQuizCorrect = chosenAnswer === activeEpisode.question.correctLabel;
  const isVideoAvailable = Boolean(activeMedia.videoUrl) && !videoFailedSlugs[activeEpisode.slug];

  const categoryCounts = useMemo(() => {
    const counts: Record<BedahTiuCategory, number> = { Numerik: 0, Verbal: 0, Figural: 0 };
    for (const ep of episodes) {
      counts[ep.category] += 1;
    }
    return counts;
  }, [episodes]);

  return (
    <div className="space-y-6">
      {/* Progress & Filter Strip */}
      <section className="rounded-2xl bg-white dark:bg-[#131917] border border-[#E5E3DB] dark:border-[#25302C] p-4 sm:p-5 space-y-4">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Filter kategori Bedah TIU">
            {(["Semua", "Numerik", "Verbal", "Figural"] as const).map((cat) => {
              const count = cat === "Semua" ? episodes.length : categoryCounts[cat];
              const active = categoryFilter === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCategoryFilter(cat)}
                  className={`min-h-[40px] px-3.5 rounded-xl text-xs font-bold transition-colors ${
                    active
                      ? "bg-[#117560] dark:bg-[#5EEAD4] text-white dark:text-[#0C100F]"
                      : "bg-[#F3F2EC] dark:bg-[#1B2320] text-[#354540] dark:text-[#C5D3CD] border border-[#E5E3DB] dark:border-[#25302C] hover:border-[#117560]"
                  }`}
                >
                  {cat} ({count})
                </button>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center gap-4 text-xs">
            <div className="flex items-center gap-2">
              <span className="text-[#525E59] dark:text-[#9FB2AA]">Progres Tonton:</span>
              <strong className="font-mono font-bold tabular-nums text-[#101A17] dark:text-[#F2F7F4]">
                {watchedCount}/{episodes.length} ({watchedPct}%)
              </strong>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-[#525E59] dark:text-[#9FB2AA]">Uji Paham Benar:</span>
              <strong className="font-mono font-bold tabular-nums text-[#0F6855] dark:text-[#6EE0CC]">
                {quizSolvedCount}/{episodes.length}
              </strong>
            </div>
          </div>
        </div>

        <div className="h-2 rounded-full bg-[#EFECE3] dark:bg-[#1E2724] overflow-hidden">
          <div
            className="h-full rounded-full bg-[#117560] dark:bg-[#5EEAD4] transition-all duration-300"
            style={{ width: `${watchedPct}%` }}
          />
        </div>
      </section>

      {/* Main Theater: Left 9:16 Vertical Player | Right Rumus + Mini Quiz */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        {/* Left Column: 9:16 Vertical Video Card */}
        <div className="lg:col-span-5 xl:col-span-4 rounded-2xl bg-white dark:bg-[#131917] border border-[#E5E3DB] dark:border-[#25302C] p-4 sm:p-5 space-y-4">
          <div className="flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#ECF7F4] dark:bg-[#112A24] border border-[#C6E5DC] dark:border-[#234C41] font-mono text-[11px] font-bold text-[#0F6855] dark:text-[#7FD9C8]">
              Episode {String(activeEpisode.episodeNumber).padStart(2, "0")}
            </span>
            <span className="inline-flex items-center gap-1 font-mono text-xs text-[#525E59] dark:text-[#9FB2AA] tabular-nums">
              <IconClock className="w-3.5 h-3.5" />
              <span>{activeEpisode.durationLabel}</span>
            </span>
          </div>

          {/* 9:16 Responsive Frame */}
          <div className="relative w-full max-w-[340px] mx-auto aspect-[9/16] rounded-2xl overflow-hidden bg-[#101514] border border-[#25302C] shadow-sm">
            {isVideoAvailable && activeMedia.videoUrl ? (
              <video
                ref={videoRef}
                key={activeMedia.videoUrl}
                src={activeMedia.videoUrl}
                poster={activeMedia.posterUrl ?? undefined}
                controls
                playsInline
                preload="metadata"
                onEnded={() => toggleWatched(activeEpisode.episodeNumber, true)}
                onError={() =>
                  setVideoFailedSlugs((prev) => ({ ...prev, [activeEpisode.slug]: true }))
                }
                className="w-full h-full object-cover bg-black"
              >
                Browser Anda belum mendukung pemutar video MP4 HTML5.
              </video>
            ) : activeMedia.youtubeId && extractYoutubeId(activeMedia.youtubeId) ? (
              (() => {
                const safeYtId = extractYoutubeId(activeMedia.youtubeId)!;
                return ytPlayingSlug === activeEpisode.slug ? (
                  <iframe
                    title={activeEpisode.title}
                    src={`https://www.youtube-nocookie.com/embed/${safeYtId}?autoplay=1&rel=0`}
                    className="absolute inset-0 w-full h-full"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  />
                ) : (
                  <button
                    type="button"
                    onClick={() => {
                      setYtPlayingSlug(activeEpisode.slug);
                      toggleWatched(activeEpisode.episodeNumber, true);
                    }}
                    className="group relative w-full h-full block text-left"
                    aria-label={`Putar video ${activeEpisode.title}`}
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={`https://i.ytimg.com/vi/${safeYtId}/hqdefault.jpg`}
                      alt={activeEpisode.title}
                      width={480}
                      height={360}
                      className="w-full h-full object-cover opacity-90 group-hover:opacity-100 transition-opacity"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/25 to-transparent flex flex-col items-center justify-center p-5 text-center">
                      <span className="w-14 h-14 rounded-full bg-[#117560] text-white flex items-center justify-center shadow-lg">
                        <svg className="w-6 h-6 ml-0.5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                          <path d="M8 5v14l11-7z" />
                        </svg>
                      </span>
                      <span className="mt-3 text-xs font-bold text-white/95">
                        Klik untuk Memutar Video
                      </span>
                    </div>
                  </button>
                );
              })()
            ) : (
              /* Honest Paper-Card Preview when Cloudflare R2 URL is not configured yet or object pending upload */
              <div className="w-full h-full bg-[#FCFBF6] dark:bg-[#131917] text-[#101A17] dark:text-[#F2F7F4] p-5 flex flex-col justify-between">
                <div className="flex items-center justify-between gap-2">
                  <span className="px-2.5 py-1 rounded-lg bg-[#ECF7F4] dark:bg-[#112A24] font-mono text-[11px] font-bold text-[#0F6855] dark:text-[#7FD9C8]">
                    Bedah TIU • Eps {activeEpisode.episodeNumber}
                  </span>
                  <span className="px-2 py-0.5 rounded-md bg-amber-50 dark:bg-amber-950/50 border border-amber-200 dark:border-amber-800 text-[11px] font-bold text-amber-800 dark:text-amber-300">
                    {activeEpisode.trickBadge}
                  </span>
                </div>

                <div className="space-y-3 my-auto py-4">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-[#0F6855] dark:text-[#7FD9C8]">
                    {activeEpisode.category} • {activeEpisode.subtopic}
                  </p>
                  <h2 className="font-editorial text-xl font-bold leading-snug text-[#101A17] dark:text-[#F2F7F4]">
                    {activeEpisode.title}
                  </h2>
                  <p className="text-xs text-[#3B4A45] dark:text-[#B3C3BC] leading-relaxed">
                    {activeEpisode.hookSummary}
                  </p>
                  <div className="rounded-xl bg-[#F3F2EC] dark:bg-[#1B2320] border border-[#E5E3DB] dark:border-[#25302C] p-3 text-[11px] text-[#3B4A45] dark:text-[#B3C3BC] leading-relaxed">
                    <p className="font-bold text-[#101A17] dark:text-[#F2F7F4] mb-1">
                      Stream Video Cloudflare R2
                    </p>
                    <p>
                      {r2BaseUrl
                        ? `Berkas ${activeEpisode.fileName} belum ditemukan di CDN R2. Kamu tetap bisa pelajari rumus cepat dan uji soalnya di panel sebelah.`
                        : "URL bucket Cloudflare R2 belum dihubungkan. Sambil menunggu video aktif, pelajari 3 langkah cepat dan kerjakan soal aslinya di samping."}
                    </p>
                  </div>
                </div>

                <div className="flex items-center justify-between text-[11px] font-mono text-[#525E59] dark:text-[#9FB2AA] pt-3 border-t border-[#E5E3DB] dark:border-[#25302C]">
                  <span>Format 9:16 HD</span>
                  <span>Durasi {activeEpisode.durationLabel}</span>
                </div>
              </div>
            )}
          </div>

          {/* Playback Speed + Episode Controls */}
          <div className="space-y-2.5 max-w-[340px] mx-auto">
            {isVideoAvailable && (
              <div className="flex items-center justify-between gap-2 text-xs">
                <span className="text-[#525E59] dark:text-[#9FB2AA] font-medium">Kecepatan:</span>
                <div className="flex items-center gap-1" role="group" aria-label="Kecepatan putar video">
                  {[1, 1.25, 1.5].map((rate) => (
                    <button
                      key={rate}
                      type="button"
                      onClick={() => setPlaybackRate(rate)}
                      className={`min-h-[34px] px-2.5 rounded-lg font-mono text-xs font-bold transition-colors ${
                        playbackRate === rate
                          ? "bg-[#117560] dark:bg-[#5EEAD4] text-white dark:text-[#0C100F]"
                          : "bg-[#F3F2EC] dark:bg-[#1B2320] text-[#354540] dark:text-[#C5D3CD]"
                      }`}
                    >
                      {rate}x
                    </button>
                  ))}
                </div>
              </div>
            )}

            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                disabled={!prevEp}
                onClick={() => prevEp && selectEpisode(prevEp.episodeNumber)}
                className="min-h-[42px] px-3 rounded-xl bg-white dark:bg-[#1B2320] hover:bg-[#F3F2EC] dark:hover:bg-[#222C28] border border-[#DDDAD0] dark:border-[#2C3A35] text-xs font-bold text-[#101A17] dark:text-[#F2F7F4] inline-flex items-center justify-center gap-1.5 disabled:opacity-40"
              >
                <IconArrowLeft className="w-3.5 h-3.5" />
                <span>Eps Sebelumnya</span>
              </button>
              <button
                type="button"
                disabled={!nextEp}
                onClick={() => nextEp && selectEpisode(nextEp.episodeNumber)}
                className="min-h-[42px] px-3 rounded-xl bg-[#117560] hover:bg-[#0D5D4C] dark:bg-[#5EEAD4] dark:hover:bg-[#34D8C1] text-xs font-bold text-white dark:text-[#0C100F] inline-flex items-center justify-center gap-1.5 disabled:opacity-40"
              >
                <span>Eps Berikutnya</span>
                <IconArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="flex items-center justify-between gap-2 pt-1">
              <button
                type="button"
                onClick={() => toggleWatched(activeEpisode.episodeNumber)}
                className={`min-h-[38px] px-3 rounded-xl text-xs font-bold border inline-flex items-center gap-1.5 transition-colors ${
                  isActiveWatched
                    ? "bg-[#ECF7F4] dark:bg-[#112A24] text-[#0F6855] dark:text-[#7FD9C8] border-[#9AD2C3] dark:border-[#285A4D]"
                    : "bg-white dark:bg-[#1B2320] hover:bg-[#F3F2EC] dark:hover:bg-[#222C28] text-[#354540] dark:text-[#C5D3CD] border-[#DDDAD0] dark:border-[#2C3A35]"
                }`}
              >
                <IconCheckCircle className="w-3.5 h-3.5" />
                <span>{isActiveWatched ? "Sudah Ditonton" : "Tandai Ditonton"}</span>
              </button>

              <button
                type="button"
                onClick={handleCopyEpisodeLink}
                className="min-h-[38px] px-3 rounded-xl bg-white dark:bg-[#1B2320] hover:bg-[#F3F2EC] dark:hover:bg-[#222C28] border border-[#DDDAD0] dark:border-[#2C3A35] text-xs font-bold text-[#354540] dark:text-[#C5D3CD] inline-flex items-center gap-1.5"
              >
                <IconLink className="w-3.5 h-3.5" />
                <span>{copiedSlug === activeEpisode.slug ? "Link Tersalin" : "Salin Link"}</span>
              </button>
            </div>
          </div>
        </div>

        {/* Right Column: Study Companion (Jebakan + Rumus 3 Langkah + Uji Paham 1 Soal) */}
        <div className="lg:col-span-7 xl:col-span-8 space-y-5">
          {/* Episode Header + Cheat Sheet */}
          <div className="rounded-2xl bg-white dark:bg-[#131917] border border-[#E5E3DB] dark:border-[#25302C] p-5 sm:p-6 space-y-5">
            <div className="space-y-2">
              <div className="flex flex-wrap items-center gap-2 text-xs">
                <span className="px-2.5 py-0.5 rounded-full bg-[#ECF7F4] dark:bg-[#112A24] text-[#0F6855] dark:text-[#7FD9C8] font-bold">
                  {activeEpisode.category}
                </span>
                <span className="px-2.5 py-0.5 rounded-full bg-[#F3F2EC] dark:bg-[#1B2320] text-[#3B4A45] dark:text-[#B3C3BC] font-semibold">
                  {activeEpisode.subtopic}
                </span>
                <span className="px-2.5 py-0.5 rounded-full bg-amber-50 dark:bg-amber-950/40 text-amber-800 dark:text-amber-300 border border-amber-200 dark:border-amber-800 font-bold">
                  {activeEpisode.trickBadge}
                </span>
              </div>
              <h2 className="font-editorial text-2xl sm:text-[28px] font-bold leading-tight text-[#101A17] dark:text-[#F2F7F4]">
                Episode {activeEpisode.episodeNumber}: {activeEpisode.title}
              </h2>
              <p className="text-sm text-[#3B4A45] dark:text-[#B3C3BC] leading-relaxed">
                {activeEpisode.hookSummary}
              </p>
            </div>

            {/* Jebakan Klasik BKN */}
            <div className="rounded-xl bg-rose-50/80 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-900/60 p-4 flex items-start gap-3">
              <IconFlag className="w-4 h-4 text-rose-700 dark:text-rose-300 shrink-0 mt-0.5" />
              <div className="space-y-0.5">
                <p className="text-xs font-extrabold uppercase tracking-wider text-rose-800 dark:text-rose-300">
                  Awas Jebakan Klasik BKN
                </p>
                <p className="text-xs sm:text-sm text-rose-950 dark:text-rose-100 leading-relaxed">
                  {activeEpisode.trapWarning}
                </p>
              </div>
            </div>

            {/* 3-Step Cheat Sheet */}
            <div className="space-y-2.5">
              <h3 className="text-xs font-extrabold uppercase tracking-wider text-[#525E59] dark:text-[#9FB2AA] flex items-center gap-1.5">
                <IconBook className="w-4 h-4 text-[#117560] dark:text-[#5EEAD4]" />
                <span>Catatan Rumus Cepat (3 Langkah)</span>
              </h3>
              <ol className="space-y-2">
                {activeEpisode.cheatSteps.map((step, i) => (
                  <li
                    key={i}
                    className="flex items-start gap-3 rounded-xl bg-[#FAF9F5] dark:bg-[#1B2320] border border-[#E5E3DB] dark:border-[#25302C] px-3.5 py-3 text-xs sm:text-sm text-[#1F2D28] dark:text-[#E2ECE7] leading-relaxed"
                  >
                    <span className="w-6 h-6 rounded-lg bg-[#117560] dark:bg-[#5EEAD4] text-white dark:text-[#0C100F] font-mono text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
                      {i + 1}
                    </span>
                    <span>{step}</span>
                  </li>
                ))}
              </ol>
            </div>
          </div>

          {/* Interactive 1-Question Mini Quiz directly from the Episode */}
          <div className="rounded-2xl bg-white dark:bg-[#131917] border border-[#E5E3DB] dark:border-[#25302C] p-5 sm:p-6 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="text-base font-extrabold text-[#101A17] dark:text-[#F2F7F4] flex items-center gap-2">
                <IconTarget className="w-4 h-4 text-[#117560] dark:text-[#5EEAD4]" />
                <span>Uji Paham Langsung (Soal Asli Episode {activeEpisode.episodeNumber})</span>
              </h3>
              {chosenAnswer && (
                <span
                  className={`px-2.5 py-1 rounded-full text-xs font-bold ${
                    isQuizCorrect
                      ? "bg-emerald-100 dark:bg-emerald-950/60 text-emerald-900 dark:text-emerald-200"
                      : "bg-rose-100 dark:bg-rose-950/60 text-rose-900 dark:text-rose-200"
                  }`}
                >
                  {isQuizCorrect
                    ? `Tepat! Kunci ${activeEpisode.question.correctLabel}`
                    : `Kunci: Opsi ${activeEpisode.question.correctLabel}`}
                </span>
              )}
            </div>

            <p className="text-sm sm:text-[15px] font-medium text-[#101A17] dark:text-[#F2F7F4] leading-relaxed rounded-xl bg-[#FAF9F5] dark:bg-[#1B2320] border border-[#E5E3DB] dark:border-[#25302C] p-4">
              {activeEpisode.question.stem}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {activeEpisode.question.options.map((opt) => {
                const isSelected = chosenAnswer === opt.label;
                const isRightOption = opt.label === activeEpisode.question.correctLabel;
                let cls =
                  "bg-white dark:bg-[#1B2320] border-[#DDDAD0] dark:border-[#2C3A35] hover:border-[#117560] dark:hover:border-[#5EEAD4] text-[#101A17] dark:text-[#F2F7F4]";

                if (chosenAnswer) {
                  if (isRightOption) {
                    cls =
                      "bg-emerald-50 dark:bg-emerald-950/50 border-emerald-500 dark:border-emerald-400 text-emerald-950 dark:text-emerald-100";
                  } else if (isSelected) {
                    cls =
                      "bg-rose-50 dark:bg-rose-950/50 border-rose-500 dark:border-rose-400 text-rose-950 dark:text-rose-100";
                  } else {
                    cls =
                      "bg-[#FAF9F5] dark:bg-[#131917] border-[#E5E3DB] dark:border-[#25302C] text-[#525E59] dark:text-[#869B92] opacity-70";
                  }
                }

                return (
                  <button
                    key={opt.label}
                    type="button"
                    disabled={Boolean(chosenAnswer)}
                    onClick={() => handleAnswerQuiz(opt.label)}
                    className={`min-h-[46px] px-3.5 py-2.5 rounded-xl border text-left text-xs sm:text-sm font-medium flex items-start gap-2.5 transition-colors ${cls}`}
                  >
                    <span className="font-mono font-bold text-[#0F6855] dark:text-[#7FD9C8] shrink-0">
                      {opt.label}.
                    </span>
                    <span className="leading-snug">{opt.text}</span>
                  </button>
                );
              })}
            </div>

            {chosenAnswer && (
              <div className="rounded-xl bg-[#ECF7F4] dark:bg-[#112A24] border border-[#C6E5DC] dark:border-[#234C41] p-4 text-xs sm:text-sm text-[#14372E] dark:text-[#D1F2E9] leading-relaxed">
                <strong className="font-bold block mb-1">Pembahasan Singkat:</strong>
                {activeEpisode.question.explanation}
              </div>
            )}

            <div className="pt-2 border-t border-[#E5E3DB] dark:border-[#25302C] flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-2.5">
                <Link
                  href={activeEpisode.practiceHref}
                  className="inline-flex items-center gap-1.5 min-h-[44px] px-4 rounded-xl bg-[#117560] hover:bg-[#0D5D4C] dark:bg-[#5EEAD4] dark:hover:bg-[#34D8C1] text-white dark:text-[#0C100F] text-xs sm:text-sm font-bold transition-colors"
                >
                  <span>{activeEpisode.practiceLabel}</span>
                  <IconArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  href="/trik-tiu"
                  className="inline-flex items-center gap-1.5 min-h-[44px] px-4 rounded-xl bg-white dark:bg-[#1B2320] hover:bg-[#F3F2EC] dark:hover:bg-[#222C28] border border-[#DDDAD0] dark:border-[#2C3A35] text-[#101A17] dark:text-[#F2F7F4] text-xs sm:text-sm font-bold transition-colors"
                >
                  <span>Buka 18 Cheat Sheet TIU</span>
                </Link>
              </div>
              {!isLoggedIn && (
                <Link
                  href="/register"
                  className="text-xs font-bold text-[#0F6855] dark:text-[#6EE0CC] hover:underline"
                >
                  Daftar gratis untuk Tryout 110 soal -&gt;
                </Link>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Full Playlist Grid */}
      <section className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
          <div>
            <h2 className="font-editorial text-xl sm:text-2xl font-bold text-[#101A17] dark:text-[#F2F7F4]">
              Daftar Lengkap Episode ({filteredEpisodes.length})
            </h2>
            <p className="text-xs sm:text-sm text-[#525E59] dark:text-[#9FB2AA]">
              Klik episode mana saja untuk memutar video, membaca catatan rumus 3 langkah, dan langsung uji soal aslinya.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3.5">
          {filteredEpisodes.map((ep) => {
            const isCurrent = ep.episodeNumber === activeEpisode.episodeNumber;
            const watched = progress.watched.includes(ep.episodeNumber);
            const solved = progress.quizCorrect.includes(ep.episodeNumber);
            const media = buildEpisodeMediaUrls(ep, r2BaseUrl);

            return (
              <button
                key={ep.slug}
                type="button"
                onClick={() => {
                  selectEpisode(ep.episodeNumber);
                  window.scrollTo({ top: 0, behavior: "smooth" });
                }}
                className={`text-left rounded-2xl border p-4 flex flex-col justify-between gap-3 transition-colors ${
                  isCurrent
                    ? "bg-[#ECF7F4] dark:bg-[#112A24] border-[#117560] dark:border-[#5EEAD4]"
                    : "bg-white dark:bg-[#131917] border-[#E5E3DB] dark:border-[#25302C] hover:border-[#117560] dark:hover:border-[#5EEAD4]"
                }`}
              >
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[11px] font-extrabold text-[#0F6855] dark:text-[#7FD9C8]">
                      EPS {String(ep.episodeNumber).padStart(2, "0")} • {ep.category}
                    </span>
                    <span className="font-mono text-[11px] text-[#525E59] dark:text-[#9FB2AA] tabular-nums">
                      {ep.durationLabel}
                    </span>
                  </div>

                  {media.posterUrl && !posterFailedSlugs[ep.slug] && (
                    <div className="relative w-full aspect-[16/9] rounded-xl overflow-hidden bg-[#101514] border border-[#E5E3DB] dark:border-[#25302C]">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={media.posterUrl}
                        alt={ep.title}
                        width={640}
                        height={360}
                        loading="lazy"
                        onError={() =>
                          setPosterFailedSlugs((prev) => ({ ...prev, [ep.slug]: true }))
                        }
                        className="w-full h-full object-cover object-center"
                      />
                    </div>
                  )}

                  <h3 className="text-sm font-bold text-[#101A17] dark:text-[#F2F7F4] leading-snug line-clamp-2">
                    {ep.title}
                  </h3>
                  <p className="text-xs text-[#525E59] dark:text-[#9FB2AA] line-clamp-2 leading-relaxed">
                    {ep.hookSummary}
                  </p>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-1.5 pt-2 border-t border-[#E5E3DB]/80 dark:border-[#25302C]">
                  <span className="px-2 py-0.5 rounded-md bg-[#F3F2EC] dark:bg-[#1B2320] text-[10px] font-bold text-[#354540] dark:text-[#C5D3CD]">
                    {ep.trickBadge}
                  </span>
                  <div className="flex items-center gap-1.5 text-[10px] font-bold">
                    {watched && (
                      <span className="text-emerald-700 dark:text-emerald-300">Ditonton</span>
                    )}
                    {solved && (
                      <span className="text-[#0F6855] dark:text-[#6EE0CC]">Kuis Benar</span>
                    )}
                    {isCurrent && !watched && (
                      <span className="text-[#0F6855] dark:text-[#5EEAD4]">Sedang Dibuka</span>
                    )}
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </section>
    </div>
  );
}
