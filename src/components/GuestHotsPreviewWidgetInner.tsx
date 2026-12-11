"use client";

import React, { useState } from "react";
import Link from "next/link";
import { canRenderVisualOptions, QuestionStem, VisualOptionContent } from "./FiguralDisplay";

interface PreviewOption {
  label: "A" | "B" | "C" | "D" | "E";
  content: string;
  scoreWeight: number;
}

interface PreviewQuestion {
  id: string;
  subtest: "TWK" | "TIU" | "TKP";
  topic: string;
  content: string;
  options: PreviewOption[];
  briefReason: string;
}

const PREVIEW_QUESTIONS: PreviewQuestion[] = [
  {
    id: "preview-twk-2026",
    subtest: "TWK",
    topic: "Pilar Negara (Konflik Norma Konstitusi)",
    content:
      "DPR dan Presiden menyetujui sebuah rancangan undang-undang strategis, lalu RUU tersebut tidak ditandatangani Presiden hingga hari ke-30 sejak disetujui bersama. Ketika seorang warga menggugat keabsahan berlakunya UU tersebut karena tidak ada tanda tangan Presiden, dasar konstitusional yang tepat berdasarkan Pasal 20 ayat (5) UUD NRI 1945 adalah...",
    options: [
      {
        label: "A",
        content: "UU batal demi hukum karena tanda tangan Presiden adalah syarat mutlak pengesahan.",
        scoreWeight: 0,
      },
      {
        label: "B",
        content: "RUU tetap sah menjadi UU dan wajib diundangkan setelah lewat 30 hari sejak disetujui bersama.",
        scoreWeight: 5,
      },
      {
        label: "C",
        content: "RUU dikembalikan ke DPR untuk voting ulang dengan syarat kuorum dua pertiga anggota.",
        scoreWeight: 0,
      },
      {
        label: "D",
        content: "Mahkamah Agung otomatis mengambil alih kewenangan pengesahan melalui Peraturan MA.",
        scoreWeight: 0,
      },
      {
        label: "E",
        content: "Presiden wajib menerbitkan Perppu pengganti agar substansi RUU tetap berlaku sementara.",
        scoreWeight: 0,
      },
    ],
    briefReason:
      "Pasal 20 ayat (5) UUD NRI 1945 menegaskan bahwa RUU yang telah disetujui bersama namun tidak disahkan Presiden dalam 30 hari tetap sah menjadi UU dan wajib diundangkan.",
  },
  {
    id: "preview-tiu-svg-2026",
    subtest: "TIU",
    topic: "Figural Analogi Transformasi 2026",
    content:
      "[figural-s3-01] Amati perubahan serentak tiga sifat bangun bersarang (penambahan sisi poligon luar, pertukaran warna luar-dalam, dan perputaran panah) dari Gambar 1 menjadi Gambar 2 berikut. Bila pola yang identik diberlakukan pada Gambar 3, figur yang tepat menggantikan tanda tanya (?) adalah...",
    options: [
      { label: "A", content: "Segienam Putih luar, Panah Hitam ke Kanan", scoreWeight: 0 },
      { label: "B", content: "Segienam Hitam luar, Panah Putih ke Kiri", scoreWeight: 0 },
      { label: "C", content: "Segilima Hitam luar, Panah Putih ke Kanan", scoreWeight: 0 },
      { label: "D", content: "Segienam Hitam luar, Panah Putih ke Kanan", scoreWeight: 5 },
      { label: "E", content: "Segidelapan Hitam luar, Panah Putih ke Kanan", scoreWeight: 0 },
    ],
    briefReason:
      "Poligon luar bertambah +2 sisi (Segiempat -> Segienam), warna luar-dalam saling bertukar (Putih/Hitam -> Hitam/Putih), dan panah berputar 90 derajat berlawanan jarum jam (Bawah -> Kanan).",
  },
  {
    id: "preview-tkp-2026",
    subtest: "TKP",
    topic: "TIK & Perlindungan Data Pribadi ASN",
    content:
      "Menjelang tenggat laporan rapat pimpinan, rekan kerja menyarankan agar kamu mengunggah tabel mentah berisi NIK dan alamat lengkap penerima bantuan sosial ke layanan AI generatif publik agar ringkasannya selesai dalam 2 menit. Sikap paling tepat sesuai etika ASN dan UU PDP adalah...",
    options: [
      {
        label: "A",
        content: "Menyetujui saran tersebut karena tenggat rapat sangat mendesak dan hasil AI cukup dihapus setelah selesai.",
        scoreWeight: 1,
      },
      {
        label: "B",
        content: "Mengunggah hanya sebagian kolom NIK agar proses tetap cepat sambil mengurangi risiko kebocoran.",
        scoreWeight: 2,
      },
      {
        label: "C",
        content: "Menolak memakai AI sama sekali lalu meminta penundaan jadwal rapat pimpinan sampai minggu depan.",
        scoreWeight: 3,
      },
      {
        label: "D",
        content: "Menjelaskan risiko kebocoran data pribadi ke rekan kerja dan menyusun ringkasan secara manual meskipun lembur.",
        scoreWeight: 4,
      },
      {
        label: "E",
        content: "Menolak pengunggahan data identitas, melakukan anonimisasi penuh (menghapus NIK/nama/alamat) sebelum analisis agregat di perangkat aman, dan mengedukasi tim sesuai UU PDP.",
        scoreWeight: 5,
      },
    ],
    briefReason:
      "Opsi E meraih skor penuh (+5) karena menggabungkan kepatuhan ketat UU PDP (anonimisasi total), produktivitas kerja tepat waktu, dan inisiatif edukasi keamanan data ke tim.",
  },
];

interface GuestHotsPreviewWidgetProps {
  nextPath?: string;
  contextLabel?: string;
}

export function GuestHotsPreviewWidget({
  nextPath = "/tryouts/skd",
  contextLabel = "Pemanasan SKD 2026 Tanpa Login",
}: GuestHotsPreviewWidgetProps) {
  const [step, setStep] = useState(0);
  const [picked, setPicked] = useState<Record<string, PreviewOption>>({});

  const current = PREVIEW_QUESTIONS[step];
  const answeredCount = Object.keys(picked).length;
  const allDone = answeredCount === PREVIEW_QUESTIONS.length;
  const totalScore = Object.values(picked).reduce((sum, opt) => sum + opt.scoreWeight, 0);
  const currentPicked = picked[current.id];

  const googleParams = new URLSearchParams({ from: "register" });
  if (nextPath && nextPath !== "/dashboard") {
    googleParams.set("next", nextPath);
  }
  const googleHref = `/api/auth/google?${googleParams.toString()}`;
  const registerHref = `/register?next=${encodeURIComponent(nextPath)}`;

  function handlePick(opt: PreviewOption) {
    if (picked[current.id]) return;
    setPicked((prev) => ({ ...prev, [current.id]: opt }));
  }

  function handleReset() {
    setPicked({});
    setStep(0);
  }

  const visualOpts = canRenderVisualOptions(current.content, current.options);

  return (
    <section
      aria-label="Coba 3 soal HOTS SKD 2026 tanpa login"
      className="rounded-2xl bg-white dark:bg-[#131917] border border-[#E5E3DB] dark:border-[#25302C] p-5 sm:p-6 space-y-5"
    >
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-[#E5E3DB] dark:border-[#25302C]">
        <div className="space-y-1">
          <p className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#0F6855] dark:text-[#6EE0CC]">
            {contextLabel} • KepmenPANRB 674/2026
          </p>
          <h2 className="font-editorial text-xl sm:text-2xl font-bold text-[#101A17] dark:text-[#F2F7F4]">
            Coba 3 Soal HOTS SKD 2026 (TWK + TIU SVG + TKP)
          </h2>
        </div>
        <div className="flex items-center gap-1.5 shrink-0" role="tablist" aria-label="Pilih nomor cuplikan soal">
          {PREVIEW_QUESTIONS.map((q, idx) => {
            const ans = picked[q.id];
            const isActive = idx === step;
            return (
              <button
                key={q.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setStep(idx)}
                className={`min-h-[44px] px-3 rounded-xl border text-xs font-bold transition-colors ${
                  isActive
                    ? "bg-[#117560] dark:bg-[#5EEAD4] border-[#117560] dark:border-[#5EEAD4] text-white dark:text-[#0C100F]"
                    : ans
                      ? ans.scoreWeight === 5
                        ? "bg-[#DCFCE7] dark:bg-green-950/50 border-green-300 dark:border-green-800 text-[#14532D] dark:text-[#4ADE80]"
                        : "bg-[#FEF3C7] dark:bg-amber-950/50 border-amber-300 dark:border-amber-800 text-[#92400E] dark:text-[#FACC15]"
                      : "bg-[#FAF9F5] dark:bg-[#192220] border-[#E5E3DB] dark:border-[#25302C] text-[#3B4A45] dark:text-[#D8E2DD]"
                }`}
              >
                {idx + 1}. {q.subtest}
              </button>
            );
          })}
        </div>
      </div>

      {/* Question Card */}
      <div className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
          <span className="px-2.5 py-0.5 rounded-md bg-[#EBF3EF] dark:bg-[#172420] text-[#0F6855] dark:text-[#6EE0CC] font-bold">
            {current.subtest} • {current.topic}
          </span>
          <span className="font-mono font-bold text-[#525E59] dark:text-[#9FB2AA] tabular-nums">
            Terjawab {answeredCount}/3 • Skor sementara {totalScore}/15
          </span>
        </div>

        <QuestionStem
          content={current.content}
          textClassName="text-sm sm:text-[15.5px] font-semibold leading-relaxed text-[#101A17] dark:text-[#F2F7F4] whitespace-pre-line"
        />

        {visualOpts ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2.5">
            {current.options.map((opt, oIdx) => {
              const isPicked = currentPicked?.label === opt.label;
              const isBest = opt.scoreWeight === 5;
              let cls =
                "border-[#E5E3DB] dark:border-[#25302C] bg-[#FAF9F5] dark:bg-[#0C100F] hover:border-[#117560]";
              let tone: "default" | "selected" | "correct" | "wrong" = "default";
              if (currentPicked) {
                if (isBest) {
                  cls = "border-[#15803D] bg-[#DCFCE7] dark:bg-green-950/50 ring-1 ring-[#15803D]";
                  tone = "correct";
                } else if (isPicked) {
                  cls = "border-[#B91C1C] bg-[#FEE2E2] dark:bg-red-950/50 ring-1 ring-[#B91C1C]";
                  tone = "wrong";
                }
              }
              return (
                <button
                  key={opt.label}
                  type="button"
                  disabled={Boolean(currentPicked)}
                  aria-label={`Opsi ${opt.label}: ${opt.content}`}
                  onClick={() => handlePick(opt)}
                  className={`p-2.5 rounded-xl border transition-all ${cls}`}
                >
                  <VisualOptionContent
                    cell={visualOpts.cells[oIdx]}
                    label={opt.label}
                    caption={visualOpts.showCaption ? opt.content : undefined}
                    badge={
                      currentPicked ? (
                        <span className="text-[10px] font-bold tabular-nums">
                          +{opt.scoreWeight}
                        </span>
                      ) : undefined
                    }
                    tone={tone}
                  />
                </button>
              );
            })}
          </div>
        ) : (
          <div className="space-y-2">
            {current.options.map((opt) => {
              const isPicked = currentPicked?.label === opt.label;
              const isBest = opt.scoreWeight === 5;
              let cls =
                "border-[#E5E3DB] dark:border-[#25302C] bg-[#FAF9F5] dark:bg-[#0C100F] hover:border-[#117560]";
              if (currentPicked) {
                if (isBest) {
                  cls =
                    "border-[#15803D] bg-[#DCFCE7] dark:bg-green-950/50 text-[#14532D] dark:text-[#4ADE80] font-semibold";
                } else if (isPicked) {
                  cls =
                    "border-[#B91C1C] bg-[#FEE2E2] dark:bg-red-950/50 text-[#991B1B] dark:text-[#F87171]";
                }
              }
              return (
                <button
                  key={opt.label}
                  type="button"
                  disabled={Boolean(currentPicked)}
                  onClick={() => handlePick(opt)}
                  className={`w-full text-left min-h-[46px] px-3.5 py-2.5 rounded-xl border text-xs sm:text-sm flex items-center justify-between gap-3 transition-colors ${cls}`}
                >
                  <span>
                    <strong className="mr-2">{opt.label}.</strong>
                    {opt.content}
                  </span>
                  {currentPicked && (
                    <span className="font-mono text-xs font-bold shrink-0 tabular-nums">
                      +{opt.scoreWeight}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        )}

        {currentPicked && (
          <div className="rounded-xl bg-[#EBF3EF] dark:bg-[#172420] border border-[#C6DED4] dark:border-[#2A423A] p-4 space-y-1.5 text-xs sm:text-sm">
            <p className="font-extrabold text-[#0F6855] dark:text-[#6EE0CC]">
              {currentPicked.scoreWeight === 5
                ? "Tepat (+5 poin)!"
                : `Jawabanmu +${currentPicked.scoreWeight} poin.`}
            </p>
            <p className="text-[#24322D] dark:text-[#D8E2DD] leading-relaxed">
              {current.briefReason}
            </p>
          </div>
        )}

        {/* Navigation or Final Conversion Strip */}
        {!allDone ? (
          <div className="flex items-center justify-between gap-2 pt-2">
            <button
              type="button"
              disabled={step === 0}
              onClick={() => setStep((s) => Math.max(0, s - 1))}
              className="min-h-[44px] px-4 rounded-xl border border-[#E5E3DB] dark:border-[#25302C] text-xs font-bold disabled:opacity-40"
            >
              Sebelumnya
            </button>
            <button
              type="button"
              disabled={step >= PREVIEW_QUESTIONS.length - 1}
              onClick={() => setStep((s) => Math.min(PREVIEW_QUESTIONS.length - 1, s + 1))}
              className="min-h-[44px] px-4 rounded-xl bg-[#117560] hover:bg-[#0D5D4C] text-white text-xs font-bold disabled:opacity-40"
            >
              Lanjut Soal {Math.min(PREVIEW_QUESTIONS.length, step + 2)}
            </button>
          </div>
        ) : (
          <div className="rounded-xl bg-[#0C1412] text-[#F2F7F4] p-4 sm:p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div className="space-y-1">
              <p className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#6EE0CC]">
                Skor Mini HOTS 2026: {totalScore} / 15 Poin
              </p>
              <p className="text-sm sm:text-base font-extrabold">
                {totalScore >= 14
                  ? "Tajam! Siap uji versi penuh 110 soal HOTS Ekstrem Seri 3?"
                  : totalScore >= 10
                    ? "Cukup kuat! Masih ada celah skor yang bisa dikejar di Tryout 110 soal."
                    : "Baru pemanasan! Yuk latih pola soal 2026 lengkap dengan radar kelemahan gratis."}
              </p>
              <p className="text-xs text-[#A9BEB5]">
                Masuk 1 klik lewat Google untuk simpan skor, akses 110 soal HOTS Ekstrem Seri 3, dan pembahasan resmi.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2 shrink-0">
              <a
                href={googleHref}
                className="min-h-[44px] px-4 rounded-xl bg-[#5EEAD4] hover:bg-[#34D8C1] text-[#0C100F] text-xs sm:text-sm font-extrabold inline-flex items-center justify-center transition-colors"
              >
                Masuk Google 1-Klik
              </a>
              <Link
                href={registerHref}
                className="min-h-[44px] px-4 rounded-xl border border-[#2C453D] bg-[#13221D] hover:border-[#5EEAD4] text-[#F2F7F4] text-xs sm:text-sm font-bold inline-flex items-center justify-center transition-colors"
              >
                Daftar Email
              </Link>
              <button
                type="button"
                onClick={handleReset}
                className="min-h-[44px] px-3 rounded-xl text-xs font-semibold text-[#9FB2AA] hover:text-white"
              >
                Ulangi
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
