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
      <section className="rounded-2xl bg-[#EBF3EF] dark:bg-[#172420] border border-[#C6DED4] dark:border-[#2A423A] text-[#101A17] dark:text-[#F2F7F4] p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1.5">
          <span className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-lg bg-white dark:bg-[#131917] border border-[#C6DED4] dark:border-[#2C5248] text-[#0F6855] dark:text-[#7FD9C8] text-xs font-bold">
            <span>MIMIN AI TUTOR • KHUSUS MEMBER</span>
          </span>
          <h2 className="font-editorial text-xl sm:text-2xl font-semibold text-[#101A17] dark:text-[#F2F7F4]">
            Tanya Konsep, Rumus Cepat &amp; Strategi CPNS 2026
          </h2>
          <p className="text-xs sm:text-sm text-[#3B4A45] dark:text-[#9FB2AA]">
            Kesusahan saat belajar TWK, TIU, TKP, atau SKB? Tanya Mimin AI kapan saja. Untuk bantuan
            langsung pada soal tertentu, kamu juga bisa pakai tombol <strong>Hint AI</strong> di{" "}
            <Link href="/drill/custom" className="underline text-[#0F6855] dark:text-[#7FD9C8] font-semibold">
              Latihan Custom
            </Link>{" "}
            atau <strong>Tanya AI</strong> di halaman pembahasan.
          </p>
          {targetInstansi && (
            <p className="text-xs text-[#0F6855] dark:text-[#7FD9C8] font-semibold">
              Target instansi aktifmu: {targetInstansi}
            </p>
          )}
        </div>

        <div className="rounded-xl bg-white dark:bg-[#131917] border border-[#C6DED4] dark:border-[#25302C] px-4 py-3 text-center shrink-0 min-w-[165px]">
          <p className="text-[11px] font-semibold text-[#525E59] dark:text-[#9FB2AA]">Kuota AI Hari Ini</p>
          <p className="text-2xl font-extrabold text-[#0F6855] dark:text-[#5EEAD4] tabular-nums mt-0.5">
            {remaining} / {dailyLimit}
          </p>
          <p className="text-[11px] text-[#525E59] dark:text-[#9FB2AA] mt-0.5">Reset 00.00 WIB</p>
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
      <section className="bg-white dark:bg-[#131917] border border-[#E5E3DB] dark:border-[#25302C] rounded-2xl overflow-hidden flex flex-col">
        {/* Top utility bar */}
        <div className="px-5 py-3 border-b border-[#E5E3DB] dark:border-[#25302C] flex items-center justify-between gap-2 bg-[#FAF9F5] dark:bg-[#131917]">
          <p className="text-xs font-bold text-[#3B4A45] dark:text-[#9FB2AA]">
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
              <div className="rounded-2xl border border-[#C6DED4] dark:border-[#2A423A] bg-[#EBF3EF]/60 dark:bg-[#172420]/50 p-4 sm:p-5 space-y-3">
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
                    className="inline-flex items-center justify-center min-h-[44px] px-3.5 rounded-xl border border-[#E5E3DB] dark:border-[#25302C] bg-white dark:bg-[#131917] text-xs font-bold text-[#24322D] dark:text-[#D8E2DD] transition-colors hover:border-[#117560]"
                  >
                    Kosongkan
                  </button>
                </div>
                <div className="space-y-1">
                  <h3 className="text-base font-extrabold text-[#101A17] dark:text-white leading-snug">
                    {initialJabatan || "Latihan Soal SKB Jabatan BKN 2026"}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#24322D] dark:text-[#D8E2DD] leading-relaxed">
                    Prompt latihan 5 soal HOTS berbasis uraian tugas resmi BKN sudah terisi di kotak
                    pesan bawah. Kamu bisa langsung klik tombol kirim atau sesuaikan topiknya dulu.
                  </p>
                </div>
                <div className="flex flex-wrap gap-2 pt-1">
                  <button
                    type="button"
                    disabled={loading || !input.trim() || remaining <= 0}
                    onClick={() => sendMessage(input)}
                    className="inline-flex items-center justify-center min-h-[44px] px-5 rounded-xl bg-[#117560] hover:bg-[#0D5D4C] disabled:opacity-50 text-white text-xs sm:text-sm font-extrabold transition-colors"
                  >
                    Kirim Prompt Ini Sekarang
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowPrefillNotice(false)}
                    className="inline-flex items-center justify-center min-h-[44px] px-4 rounded-xl border border-[#E5E3DB] dark:border-[#25302C] bg-white dark:bg-[#131917] hover:border-[#117560] text-xs font-bold text-[#24322D] dark:text-[#D8E2DD] transition-colors"
                  >
                    Lihat Pertanyaan Cepat Lainnya
                  </button>
                </div>
              </div>
            ) : (
            <div className="space-y-4">
              <div className="text-center space-y-1 py-2">
                <p className="text-sm font-extrabold text-[#101A17] dark:text-white">
                  Mau mulai belajar atau bahas materi apa hari ini?
                </p>
                <p className="text-xs text-[#3B4A45] dark:text-[#9FB2AA]">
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
                    className="text-left p-4 rounded-xl border border-[#E5E3DB] dark:border-[#25302C] bg-[#FAF9F5] dark:bg-[#0C100F] hover:border-[#117560] transition-colors space-y-1.5 disabled:opacity-50"
                  >
                    <span className="inline-block px-2 py-0.5 rounded bg-[#EBF3EF] dark:bg-[#172420] text-[#0F6855] dark:text-[#5EEAD4] text-[10px] font-extrabold">
                      {item.tag}
                    </span>
                    <p className="text-xs sm:text-sm font-semibold text-[#24322D] dark:text-slate-200 leading-snug">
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
                      : "mr-auto max-w-[92%] rounded-2xl rounded-bl-sm bg-[#F3F2EC] dark:bg-[#0C100F] border border-[#E5E3DB] dark:border-[#25302C] p-4 space-y-1.5"
                  }
                >
                  {msg.role === "model" && (
                    <p className="text-[11px] font-extrabold text-[#0F6855] dark:text-[#5EEAD4]">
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
          className="p-4 border-t border-[#E5E3DB] dark:border-[#25302C] bg-[#FAF9F5] dark:bg-[#131917] flex flex-col sm:flex-row items-stretch sm:items-end gap-2.5"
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
            className="flex-1 min-h-[46px] px-4 py-2.5 rounded-xl border border-[#7B8C84] dark:border-[#62786F] bg-white dark:bg-[#131917] text-sm leading-relaxed resize-y focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#117560] dark:focus-visible:ring-[#5EEAD4] focus-visible:border-[#117560] disabled:opacity-60"
          />
          <button
            type="submit"
            disabled={loading || !input.trim() || remaining <= 0}
            className="min-h-[46px] px-6 rounded-xl bg-[#117560] hover:bg-[#0D5D4C] disabled:opacity-50 text-white text-sm font-extrabold shrink-0 transition-colors"
          >
            {loading ? "..." : "Tanya AI"}
          </button>
        </form>
      </section>
    </div>
  );
}
