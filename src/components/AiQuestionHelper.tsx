"use client";

import React, { useState } from "react";
import { AiFormattedText } from "./AiFormattedText";
import { IconChat } from "./Icons";

interface ChatTurn {
  role: "user" | "model";
  text: string;
  label?: string;
}

interface AiQuestionHelperProps {
  questionId: string;
  mode: "hint" | "explain";
  selectedOptionId?: string | null;
}

export function AiQuestionHelper({
  questionId,
  mode,
  selectedOptionId = null,
}: AiQuestionHelperProps) {
  const [open, setOpen] = useState(false);
  const [turns, setTurns] = useState<ChatTurn[]>([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [quotaInfo, setQuotaInfo] = useState<{
    remainingToday: number;
    dailyLimit: number;
  } | null>(null);
  const [hintLevelUsed, setHintLevelUsed] = useState(0);

  async function askAi(opts: {
    prompt: string;
    displayLabel?: string;
    hintLevel?: 1 | 2 | 3;
  }) {
    if (loading) return;
    setLoading(true);
    setError("");
    setOpen(true);

    const userText = opts.displayLabel || opts.prompt;
    const prevHistory = turns.slice(-4).map((t) => ({ role: t.role, text: t.text }));

    try {
      const res = await fetch("/api/ai/tutor", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          mode,
          questionId,
          selectedOptionId,
          hintLevel: opts.hintLevel,
          prompt: opts.prompt,
          history: prevHistory,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Gagal mendapatkan respons AI Tutor.");
        if (typeof data.remainingToday === "number" && typeof data.dailyLimit === "number") {
          setQuotaInfo({
            remainingToday: data.remainingToday,
            dailyLimit: data.dailyLimit,
          });
        }
        return;
      }

      setTurns((prev) => [
        ...prev,
        { role: "user", text: userText },
        { role: "model", text: data.reply },
      ]);
      if (opts.hintLevel && opts.hintLevel > hintLevelUsed) {
        setHintLevelUsed(opts.hintLevel);
      }
      if (typeof data.remainingToday === "number" && typeof data.dailyLimit === "number") {
        setQuotaInfo({
          remainingToday: data.remainingToday,
          dailyLimit: data.dailyLimit,
        });
      }
      setInput("");
    } catch {
      setError("Koneksi bermasalah saat menghubungi AI Tutor. Coba lagi.");
    } finally {
      setLoading(false);
    }
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const q = input.trim();
    if (!q) return;
    askAi({ prompt: q });
  }

  return (
    <div className="pt-1">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className={`inline-flex items-center gap-2 min-h-[44px] px-3.5 rounded-xl border text-xs font-extrabold transition-colors ${
            open
              ? "bg-[#0a1f1b] text-[#5EEAD4] border-[#0a1f1b] dark:bg-[#5EEAD4] dark:text-[#0d1f1b] dark:border-[#5EEAD4]"
              : "bg-[#F8FAF9] dark:bg-[#0D1F1B] border-[#C3D2C8] dark:border-[#2d423c] text-[#0A5042] dark:text-[#5EEAD4] hover:border-[#117560]"
          }`}
        >
          <IconChat className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span>
            {mode === "hint"
              ? open
                ? "Tutup Bantuan AI"
                : "Kesusahan? Minta Hint AI"
              : open
                ? "Tutup Tanya AI"
                : "Tanya AI Soal Ini"}
          </span>
        </button>

        {quotaInfo && (
          <span className="text-[11px] font-semibold text-[#49605a] dark:text-[#95ADA5] tabular-nums">
            Sisa kuota AI hari ini: {quotaInfo.remainingToday}/{quotaInfo.dailyLimit}
          </span>
        )}
      </div>

      {open && (
        <div className="mt-3 rounded-2xl border border-[#E4F5EF] dark:border-[#153830] bg-[#F8FBFF] dark:bg-[#0B1224] p-4 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <p className="text-xs font-extrabold text-[#0A5042] dark:text-[#5EEAD4]">
                {mode === "hint"
                  ? "Mimin AI • Petunjuk Bertahap (Tanpa Langsung Bocor)"
                  : "Mimin AI • Pembahasan Interaktif Soal Ini"}
              </p>
              <p className="text-[11px] text-[#49605a] dark:text-[#95ADA5]">
                {mode === "hint"
                  ? "Mulai dari Hint 1 (rumus/konsep) biar kamu tetap terlatih nemu jawabannya sendiri."
                  : "AI sudah otomatis membaca soal, opsi A-E, dan kunci benarnya."}
              </p>
            </div>
          </div>

          {/* Action Chips */}
          {mode === "hint" ? (
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                disabled={loading}
                onClick={() =>
                  askAi({
                    hintLevel: 1,
                    displayLabel: "Minta Hint 1: Konsep / Rumus Kunci",
                    prompt:
                      "Beri saya Hint 1: konsep atau rumus kunci untuk mengerjakan soal ini tanpa membocorkan jawaban.",
                  })
                }
                className="min-h-[36px] px-3 rounded-lg bg-[#E6F4F0] dark:bg-[#102b25] hover:bg-[#D8E7FC] text-[#0A5042] dark:text-[#5EEAD4] text-xs font-bold disabled:opacity-50 transition-colors"
              >
                1. Konsep / Rumus
              </button>
              <button
                type="button"
                disabled={loading}
                onClick={() =>
                  askAi({
                    hintLevel: 2,
                    displayLabel: "Minta Hint 2: Langkah Awal & Eliminasi",
                    prompt:
                      "Beri saya Hint 2: langkah pertama pengerjaan dan cara menyingkirkan opsi pengecoh tanpa langsung menyebut kunci akhir.",
                  })
                }
                className="min-h-[36px] px-3 rounded-lg bg-[#FEF3C7] dark:bg-amber-950/60 hover:bg-amber-200/80 text-[#92400E] dark:text-[#FDE68A] text-xs font-bold disabled:opacity-50 transition-colors"
              >
                2. Langkah Awal
              </button>
              <button
                type="button"
                disabled={loading}
                onClick={() =>
                  askAi({
                    hintLevel: 3,
                    displayLabel: "Minta Hint 3: Penjelasan Lengkap",
                    prompt:
                      "Saya masih bingung, jelaskan langkah lengkap pengerjaan soal ini dan tips cepatnya.",
                  })
                }
                className="min-h-[36px] px-3 rounded-lg bg-[#DCFCE7] dark:bg-emerald-950/60 hover:bg-emerald-200/80 text-[#15803D] dark:text-[#6EE7B7] text-xs font-bold disabled:opacity-50 transition-colors"
              >
                3. Cara Lengkap
              </button>
            </div>
          ) : (
            <div className="flex flex-wrap gap-2">
              {[
                "Jelaskan lebih sederhana untuk pemula",
                selectedOptionId
                  ? "Kenapa jawabanku bisa salah atau kurang tepat?"
                  : "Kenapa opsi lain salah?",
                "Kasih trik cepat biar kelar < 54 detik",
              ].map((chip) => (
                <button
                  key={chip}
                  type="button"
                  disabled={loading}
                  onClick={() => askAi({ prompt: chip })}
                  className="min-h-[34px] px-3 rounded-full bg-white dark:bg-[#101b18] border border-[#C3D2C8] dark:border-[#2d423c] hover:border-[#117560] text-xs font-semibold text-[#182723] dark:text-slate-200 disabled:opacity-50 transition-colors"
                >
                  {chip}
                </button>
              ))}
            </div>
          )}

          {/* Conversation History */}
          {turns.length > 0 && (
            <div className="space-y-2.5 max-h-80 overflow-y-auto pr-1">
              {turns.map((turn, idx) => (
                <div
                  key={idx}
                  className={
                    turn.role === "user"
                      ? "ml-auto max-w-[88%] rounded-xl bg-[#117560] text-white px-3.5 py-2 text-xs font-semibold"
                      : "rounded-xl bg-white dark:bg-[#101b18] border border-[#DDE6E0] dark:border-[#223630] p-3.5"
                  }
                >
                  {turn.role === "user" ? (
                    <p>{turn.text}</p>
                  ) : (
                    <AiFormattedText text={turn.text} />
                  )}
                </div>
              ))}
            </div>
          )}

          {loading && (
            <div role="status" aria-live="polite" className="text-xs font-semibold text-[#117560] dark:text-[#5EEAD4]">
              Mimin AI sedang menyusun penjelasan...
            </div>
          )}

          {error && (
            <p
              role="alert"
              className="text-xs font-semibold text-[#B91C1C] dark:text-[#F87171] bg-[#FEE2E2] dark:bg-red-950/50 border border-red-200 dark:border-red-900 rounded-lg px-3 py-2"
            >
              {error}
            </p>
          )}

          {/* Follow-up Input (available in explain mode or after using a hint) */}
          {(mode === "explain" || turns.length > 0) && (
            <form onSubmit={handleSubmit} className="flex gap-2">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                maxLength={500}
                aria-label="Tanya bagian soal yang masih membingungkan"
                placeholder="Tanya bagian yang masih bikin bingung..."
                className="flex-1 min-h-[44px] px-3.5 rounded-xl border border-[#C3D2C8] dark:border-[#2d423c] bg-white dark:bg-[#101b18] text-xs sm:text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#117560] dark:focus-visible:ring-[#5EEAD4] focus-visible:border-[#117560]"
              />
              <button
                type="submit"
                disabled={loading || !input.trim()}
                className="min-h-[44px] px-4 rounded-xl bg-[#117560] hover:bg-[#0A5042] disabled:opacity-50 text-white text-xs font-bold shrink-0 transition-colors"
              >
                Kirim
              </button>
            </form>
          )}
        </div>
      )}
    </div>
  );
}
