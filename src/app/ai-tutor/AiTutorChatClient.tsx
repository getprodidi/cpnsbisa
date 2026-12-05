"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { AiFormattedText } from "@/components/AiFormattedText";
import { ChatReasoningIndicator } from "@/components/UiMoments";

interface Message {
  role: "user" | "model";
  text: string;
}

const STARTER_PROMPTS = [
  {
    tag: "TIU NUMERIK",
    text: "Ajari trik cepat ngerjain soal deret angka & perbandingan senilai/berbalik nilai di bawah 54 detik.",
  },
  {
    tag: "TIU SILOGISME",
    text: "Bagaimana cara cepat menentukan kesimpulan silogisme 'Semua A adalah B, sebagian B adalah C' tanpa salah?",
  },
  {
    tag: "TWK PILAR NEGARA",
    text: "Ringkaskan perbedaan peran MPR, DPR, DPD, dan MK sesuai UUD 1945 yang sering keluar di TWK CPNS.",
  },
  {
    tag: "TKP POIN 5",
    text: "Apa kata kunci untuk selalu memilih opsi poin 5 di subtes TKP (Pelayanan Publik, Jejaring Kerja, Anti Radikalisme)?",
  },
  {
    tag: "STRATEGI CAT",
    text: "Buatkan strategi pembagian waktu 100 menit untuk 110 soal SKD (TWK, TIU, TKP) agar tidak kehabisan waktu.",
  },
  {
    tag: "BERKAS SSCASN",
    text: "Kesalahan berkas apa saja yang paling sering bikin pelamar kena TMS di seleksi administrasi CPNS?",
  },
];

export function AiTutorChatClient({
  initialConfigured,
  initialUsedToday,
  initialDailyLimit,
  targetInstansi,
  initialPrompt,
  initialJabatan,
}: {
  initialConfigured: boolean;
  initialUsedToday: number;
  initialDailyLimit: number;
  targetInstansi?: string | null;
  initialPrompt?: string | null;
  initialJabatan?: string | null;
}) {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState(initialPrompt || "");
  const [showPrefillNotice, setShowPrefillNotice] = useState(Boolean(initialPrompt));
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [usedToday, setUsedToday] = useState(initialUsedToday);
  const [dailyLimit, setDailyLimit] = useState(initialDailyLimit);
  const endRef = useRef<HTMLDivElement>(null);

  const remaining = Math.max(0, dailyLimit - usedToday);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  async function sendMessage(textToSend: string) {
    const clean = textToSend.trim();
    if (!clean || loading) return;

    setLoading(true);
    setError("");
    setShowPrefillNotice(false);
    const history = messages.slice(-6);
    setMessages((prev) => [...prev, { role: "user", text: clean }]);
    setInput("");

    try {
      const res = await fetch("/api/ai/tutor", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          mode: "chat",
          prompt: clean,
          history,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Gagal mendapatkan jawaban dari AI Tutor.");
        // Rollback optimistic user message if request failed before consuming quota
        setMessages((prev) => prev.slice(0, -1));
        setInput(clean);
        if (typeof data.usedToday === "number") setUsedToday(data.usedToday);
        if (typeof data.dailyLimit === "number") setDailyLimit(data.dailyLimit);
        return;
      }

      setMessages((prev) => [...prev, { role: "model", text: data.reply }]);
      if (typeof data.usedToday === "number") setUsedToday(data.usedToday);
      if (typeof data.dailyLimit === "number") setDailyLimit(data.dailyLimit);
    } catch {
      setError("Koneksi terganggu saat menghubungi AI Tutor. Silakan coba lagi.");
      setMessages((prev) => prev.slice(0, -1));
      setInput(clean);
    } finally {
      setLoading(false);
    }
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    sendMessage(input);
  }

  return (
    <div className="max-w-4xl space-y-5">
      {/* Header Banner */}
      <section className="rounded-2xl bg-[#0a1f1b] text-white p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1.5">
          <span className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-md bg-[#5EEAD4] text-[#0d1f1b] text-xs font-extrabold">
            <span>MIMIN AI TUTOR • KHUSUS MEMBER</span>
          </span>
          <h2 className="text-xl sm:text-2xl font-extrabold">
            Tanya Konsep, Rumus Cepat &amp; Strategi CPNS 2026
          </h2>
          <p className="text-xs sm:text-sm text-slate-300">
            Kesusahan saat belajar TWK, TIU, TKP, atau SKB? Tanya Mimin AI kapan saja. Untuk bantuan
            langsung pada soal tertentu, kamu juga bisa pakai tombol <strong>Hint AI</strong> di{" "}
            <Link href="/drill/custom" className="underline text-[#5EEAD4] font-semibold">
              Latihan Custom
            </Link>{" "}
            atau <strong>Tanya AI</strong> di halaman pembahasan.
          </p>
          {targetInstansi && (
            <p className="text-xs text-[#5EEAD4] font-semibold">
              Target instansi aktifmu: {targetInstansi}
            </p>
          )}
        </div>

        <div className="rounded-2xl bg-white/10 border border-white/10 px-4 py-3 text-center shrink-0 min-w-[165px]">
          <p className="text-[11px] font-semibold text-slate-300">Kuota AI Hari Ini</p>
          <p className="text-2xl font-extrabold text-[#5EEAD4] tabular-nums mt-0.5">
            {remaining} / {dailyLimit}
          </p>
          <p className="text-[11px] text-slate-300 mt-0.5">Reset 00.00 WIB</p>
        </div>
      </section>

      {!initialConfigured && (
        <div
          role="alert"
          className="p-4 rounded-2xl bg-[#FEF3C7] dark:bg-amber-950/50 border border-amber-300 dark:border-amber-800 text-xs sm:text-sm font-semibold text-[#92400E] dark:text-[#FDE68A]"
        >
          AI Tutor sedang menunggu aktivasi <code>GEMINI_API_KEY</code> oleh Admin di server. Begitu
          aktif, kamu bisa langsung chat di sini.
        </div>
      )}

      {/* Main Chat Container */}
      <section className="bg-white dark:bg-[#101b18] border border-[#DDE6E0] dark:border-[#223630] rounded-2xl overflow-hidden flex flex-col">
        {/* Top utility bar */}
        <div className="px-5 py-3 border-b border-[#DDE6E0] dark:border-[#223630] flex items-center justify-between gap-2 bg-[#F8FAF9] dark:bg-[#0D1F1B]">
          <p className="text-xs font-bold text-[#49605a] dark:text-[#95ADA5]">
            Fokus materi: TWK • TIU • TKP • SKB • Strategi CAT &amp; SSCASN
          </p>
          {messages.length > 0 && (
            <button
              type="button"
              onClick={() => {
                setMessages([]);
                setError("");
              }}
              className="text-xs font-bold text-[#117560] dark:text-[#5EEAD4] hover:underline"
            >
              Mulai Chat Baru
            </button>
          )}
        </div>

        {/* Messages / Empty Starter Grid (avoid nested scroll container while showing starter prompts) */}
        <div
          className={`p-4 sm:p-5 space-y-4 ${
            messages.length === 0
              ? ""
              : "overflow-y-auto min-h-[300px] max-h-[520px]"
          }`}
        >
          {messages.length === 0 ? (
            showPrefillNotice ? (
              <div className="rounded-2xl border border-[#B8DDD2] dark:border-[#153830] bg-[#E6F4F0]/60 dark:bg-[#102b25]/50 p-4 sm:p-5 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-md bg-[#117560] text-white text-[11px] font-extrabold">
                    PROMPT LATIHAN SKB JABATAN BKN SIAP DIKIRIM
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      setInput("");
                      setShowPrefillNotice(false);
                    }}
                    className="inline-flex items-center justify-center min-h-[44px] px-3.5 rounded-xl border border-[#C3D2C8] dark:border-[#2d423c] bg-white dark:bg-[#101b18] text-xs font-bold text-[#2d423c] dark:text-[#DDE6E0] transition-colors hover:border-[#117560]"
                  >
                    Kosongkan
                  </button>
                </div>
                <div className="space-y-1">
                  <h3 className="text-base font-extrabold text-[#0D1F1B] dark:text-white leading-snug">
                    {initialJabatan || "Latihan Soal SKB Jabatan BKN 2026"}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#2d423c] dark:text-[#C3D2C8] leading-relaxed">
                    Prompt latihan 5 soal HOTS berbasis uraian tugas resmi BKN sudah terisi di kotak
                    pesan bawah. Kamu bisa langsung klik tombol kirim atau sesuaikan topiknya dulu.
                  </p>
                </div>
                <div className="flex flex-wrap gap-2 pt-1">
                  <button
                    type="button"
                    disabled={loading || !input.trim() || remaining <= 0}
                    onClick={() => sendMessage(input)}
                    className="inline-flex items-center justify-center min-h-[44px] px-5 rounded-xl bg-[#117560] hover:bg-[#0A5042] disabled:opacity-50 text-white text-xs sm:text-sm font-extrabold transition-colors"
                  >
                    Kirim Prompt Ini Sekarang
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowPrefillNotice(false)}
                    className="inline-flex items-center justify-center min-h-[44px] px-4 rounded-xl border border-[#C3D2C8] dark:border-[#2d423c] bg-white dark:bg-[#101b18] hover:border-[#117560] text-xs font-bold text-[#2d423c] dark:text-[#DDE6E0] transition-colors"
                  >
                    Lihat Pertanyaan Cepat Lainnya
                  </button>
                </div>
              </div>
            ) : (
            <div className="space-y-4">
              <div className="text-center space-y-1 py-2">
                <p className="text-sm font-extrabold text-[#0D1F1B] dark:text-white">
                  Mau mulai belajar atau bahas materi apa hari ini?
                </p>
                <p className="text-xs text-[#49605a] dark:text-[#95ADA5]">
                  Pilih salah satu pertanyaan cepat di bawah atau ketik pertanyaanmu sendiri.
                </p>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {STARTER_PROMPTS.map((item) => (
                  <button
                    key={item.tag}
                    type="button"
                    disabled={loading || remaining <= 0}
                    onClick={() => sendMessage(item.text)}
                    className="text-left p-4 rounded-xl border border-[#DDE6E0] dark:border-[#223630] bg-[#F8FAF9] dark:bg-[#08110F] hover:border-[#117560] transition-colors space-y-1.5 disabled:opacity-50"
                  >
                    <span className="inline-block px-2 py-0.5 rounded bg-[#E6F4F0] dark:bg-[#102b25] text-[#0A5042] dark:text-[#5EEAD4] text-[10px] font-extrabold">
                      {item.tag}
                    </span>
                    <p className="text-xs sm:text-sm font-semibold text-[#182723] dark:text-slate-200 leading-snug">
                      {item.text}
                    </p>
                  </button>
                ))}
              </div>
            </div>
            )
          ) : (
            <div className="space-y-3.5">
              {messages.map((msg, idx) => (
                <div
                  key={idx}
                  className={
                    msg.role === "user"
                      ? "ml-auto max-w-[85%] rounded-2xl rounded-br-sm bg-[#117560] text-white px-4 py-3 text-xs sm:text-sm font-medium leading-relaxed"
                      : "mr-auto max-w-[92%] rounded-2xl rounded-bl-sm bg-[#F5F8F6] dark:bg-[#08110F] border border-[#DDE6E0] dark:border-[#223630] p-4 space-y-1.5"
                  }
                >
                  {msg.role === "model" && (
                    <p className="text-[11px] font-extrabold text-[#0A5042] dark:text-[#5EEAD4]">
                      Mimin AI Tutor
                    </p>
                  )}
                  {msg.role === "user" ? (
                    <p className="whitespace-pre-line">{msg.text}</p>
                  ) : (
                    <AiFormattedText text={msg.text} />
                  )}
                </div>
              ))}

              {loading && <ChatReasoningIndicator label="Mimin AI Tutor" />}
              <div ref={endRef} />
            </div>
          )}
        </div>

        {error && (
          <div className="px-5 pb-3">
            <p
              role="alert"
              className="text-xs font-semibold text-[#B91C1C] dark:text-[#F87171] bg-[#FEE2E2] dark:bg-red-950/50 border border-red-200 dark:border-red-900 rounded-xl px-3.5 py-2.5"
            >
              {error}
            </p>
          </div>
        )}

        {/* Composer */}
        <form
          onSubmit={handleSubmit}
          className="p-4 border-t border-[#DDE6E0] dark:border-[#223630] bg-[#F8FAF9] dark:bg-[#0D1F1B] flex flex-col sm:flex-row items-stretch sm:items-end gap-2.5"
        >
          <textarea
            rows={input.length > 100 ? 3 : 1}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter" && !e.shiftKey) {
                e.preventDefault();
                sendMessage(input);
              }
            }}
            maxLength={500}
            disabled={loading || remaining <= 0}
            aria-label="Tulis pertanyaan untuk AI Tutor CPNS"
            placeholder={
              remaining <= 0
                ? "Kuota harian habis (reset pukul 00.00 WIB)"
                : "Tanya rumus TIU, materi TWK, tips TKP, atau tempel soal yang bikin bingung..."
            }
            className="flex-1 min-h-[46px] px-4 py-2.5 rounded-xl border border-[#C3D2C8] dark:border-[#2d423c] bg-white dark:bg-[#101b18] text-sm leading-relaxed resize-y focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#117560] dark:focus-visible:ring-[#5EEAD4] focus-visible:border-[#117560] disabled:opacity-60"
          />
          <button
            type="submit"
            disabled={loading || !input.trim() || remaining <= 0}
            className="min-h-[46px] px-6 rounded-xl bg-[#117560] hover:bg-[#0A5042] disabled:opacity-50 text-white text-sm font-extrabold shrink-0 transition-colors"
          >
            {loading ? "..." : "Tanya AI"}
          </button>
        </form>
      </section>
    </div>
  );
}
