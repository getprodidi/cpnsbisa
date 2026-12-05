"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import type { BknTahapanStage, CasnNasionalSchedule } from "@/lib/bkn-tahapan";
import { InstansiLogo } from "@/components/InstansiLogo";

function formatDateId(iso: string): string {
  if (!iso) return "-";
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return "-";
  return d.toLocaleDateString("id-ID", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    timeZone: "Asia/Jakarta",
  });
}

function formatDateTimeId(iso: string): string {
  if (!iso) return "-";
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return "-";
  return (
    d.toLocaleString("id-ID", {
      day: "2-digit",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
      timeZone: "Asia/Jakarta",
    }) + " WIB"
  );
}

type StageStatus = "ACTIVE" | "UPCOMING" | "DONE";

function getStageStatus(st: BknTahapanStage, nowMs: number): StageStatus {
  const startMs = new Date(st.tanggalMulaiIso).getTime();
  const endMs = new Date(st.tanggalAkhirIso).getTime();
  if (!Number.isFinite(startMs) || !Number.isFinite(endMs)) return "UPCOMING";
  if (nowMs < startMs) return "UPCOMING";
  if (nowMs <= endMs) return "ACTIVE";
  return "DONE";
}

function splitDiff(ms: number) {
  const safe = Math.max(0, ms);
  const totalSec = Math.floor(safe / 1000);
  return {
    days: Math.floor(totalSec / 86400),
    hours: Math.floor((totalSec % 86400) / 3600),
    minutes: Math.floor((totalSec % 3600) / 60),
    seconds: totalSec % 60,
  };
}

function quickActionForStage(nama: string): { label: string; href: string } | null {
  const low = nama.toLowerCase();
  if (low.includes("lowongan") || low.includes("pendaftaran")) {
    return { label: "Cek Formasi & Syarat", href: "/formasi" };
  }
  if (low.includes("administrasi") || low.includes("sanggah")) {
    return { label: "Checklist Berkas Anti-TMS", href: "/checklist" };
  }
  if (low.includes("skd") || low.includes("selkom")) {
    return { label: "Latihan Tryout SKD", href: "/tryouts/skd" };
  }
  if (low.includes("skb") || low.includes("integrasi")) {
    return { label: "Kalkulator SKD + SKB", href: "/calculator" };
  }
  return null;
}

export function JadwalLiveClient({ schedule }: { schedule: CasnNasionalSchedule | null }) {
  const [nowMs, setNowMs] = useState<number>(schedule?.fetchedAt ?? 0);

  useEffect(() => {
    setNowMs(Date.now());
    const id = setInterval(() => setNowMs(Date.now()), 1000);
    return () => clearInterval(id);
  }, []);

  const stagesWithStatus = useMemo(() => {
    if (!schedule) return [];
    return schedule.tahapan.map((st) => ({
      ...st,
      status: getStageStatus(st, nowMs),
    }));
  }, [schedule, nowMs]);

  const primaryCountdown = useMemo(() => {
    const activeStages = stagesWithStatus.filter((s) => s.status === "ACTIVE");
    const activePendaftaran = activeStages.find((s) =>
      s.nama.toLowerCase().includes("pendaftaran")
    );
    const chosenActive = activePendaftaran || activeStages[0];
    if (chosenActive) {
      const targetMs = new Date(chosenActive.tanggalAkhirIso).getTime();
      return {
        mode: "CLOSING" as const,
        stage: chosenActive,
        targetIso: chosenActive.tanggalAkhirIso,
        diff: splitDiff(targetMs - nowMs),
      };
    }

    const nextUpcoming = stagesWithStatus.find((s) => s.status === "UPCOMING");
    if (nextUpcoming) {
      const targetMs = new Date(nextUpcoming.tanggalMulaiIso).getTime();
      return {
        mode: "OPENING" as const,
        stage: nextUpcoming,
        targetIso: nextUpcoming.tanggalMulaiIso,
        diff: splitDiff(targetMs - nowMs),
      };
    }

    return null;
  }, [stagesWithStatus, nowMs]);

  const skdCountdown = useMemo(() => {
    const skd = stagesWithStatus.find(
      (s) => s.nama.toLowerCase().includes("pelaksanaan skd") && s.status === "UPCOMING"
    );
    if (!skd) return null;
    const daysLeft = Math.ceil((new Date(skd.tanggalMulaiIso).getTime() - nowMs) / 86400000);
    return {
      stage: skd,
      daysLeft: Math.max(0, daysLeft),
    };
  }, [stagesWithStatus, nowMs]);

  if (!schedule) {
    return (
      <div className="rounded-3xl bg-white dark:bg-[#101b18] border border-[#DDE6E0] dark:border-[#223630] p-8 text-center space-y-2">
        <p className="text-base font-extrabold">Data jadwal BKN sedang tidak dapat dimuat.</p>
        <p className="text-xs text-[#49605a] dark:text-[#95ADA5]">
          Silakan muat ulang halaman beberapa saat lagi.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Live National Countdown Banner */}
      {primaryCountdown ? (
        <section className="rounded-3xl bg-[#0a1f1b] text-white p-6 sm:p-8 border border-[#182723] space-y-5">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="space-y-1.5">
              <span className="inline-block px-3 py-1 rounded-full bg-[#5EEAD4] text-[#0d1f1b] text-xs font-extrabold">
                {primaryCountdown.mode === "CLOSING"
                  ? "SEDANG BERLANGSUNG • SISA WAKTU PENUTUPAN"
                  : "HITUNG MUNDUR TAHAPAN BERIKUTNYA"}
              </span>
              <h2 className="text-xl sm:text-2xl font-extrabold">
                {primaryCountdown.stage.nama} ({schedule.eventNama})
              </h2>
              <p className="text-xs sm:text-sm text-slate-300">
                Jadwal serentak {schedule.instansiCount} instansi nasional •{" "}
                {primaryCountdown.mode === "CLOSING" ? "Ditutup pada " : "Dimulai pada "}
                <strong className="text-white">
                  {formatDateTimeId(primaryCountdown.targetIso)}
                </strong>
              </p>
            </div>

            <div className="grid grid-cols-4 gap-2 sm:gap-3 w-full lg:w-auto lg:shrink-0">
              {[
                { val: primaryCountdown.diff.days, lbl: "Hari" },
                { val: primaryCountdown.diff.hours, lbl: "Jam" },
                { val: primaryCountdown.diff.minutes, lbl: "Menit" },
                { val: primaryCountdown.diff.seconds, lbl: "Detik" },
              ].map((box) => (
                <div
                  key={box.lbl}
                  className="min-w-0 rounded-2xl bg-white/10 border border-white/15 px-2 sm:px-4 py-2.5 sm:py-3 text-center sm:min-w-[74px]"
                >
                  <p className="text-xl sm:text-3xl font-extrabold tabular-nums text-[#5EEAD4]">
                    {String(box.val).padStart(2, "0")}
                  </p>
                  <p className="text-[11px] font-bold text-slate-300 mt-0.5">{box.lbl}</p>
                </div>
              ))}
            </div>
          </div>

          {skdCountdown && (
            <div className="pt-4 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="text-xs sm:text-sm">
                <span className="px-2.5 py-0.5 rounded-full bg-[#117560] text-white font-extrabold mr-2">
                  H-{skdCountdown.daysLeft} SKD
                </span>
                <span className="text-slate-200">
                  {skdCountdown.stage.nama} dimulai{" "}
                  <strong className="text-white">
                    {formatDateId(skdCountdown.stage.tanggalMulaiIso)}
                  </strong>
                </span>
              </div>
              <Link
                href="/tryouts/skd"
                className="inline-flex items-center justify-center min-h-[44px] px-4 rounded-full bg-[#5EEAD4] hover:bg-[#2DD4BF] text-[#0d1f1b] text-xs font-extrabold transition-colors shrink-0"
              >
                Kejar Target Skor SKD Sekarang
              </Link>
            </div>
          )}
        </section>
      ) : (
        <section className="rounded-3xl bg-[#0a1f1b] text-white p-6 border border-[#182723]">
          <p className="text-base font-extrabold">
            Seluruh tahapan {schedule.eventNama} telah selesai.
          </p>
        </section>
      )}

      {/* Uniform National Timeline */}
      <section className="space-y-3.5">
        <div className="flex flex-wrap items-center justify-between gap-2 px-1">
          <h3 className="text-base sm:text-lg font-extrabold">
            Jadwal Serentak {schedule.eventNama} ({stagesWithStatus.length} Tahap)
          </h3>
          <span className="text-[11px] font-semibold text-[#536B64] dark:text-[#95ADA5]">
            Sumber live: API Rekrutmen BKN • Sinkron:{" "}
            {new Date(schedule.fetchedAt).toLocaleTimeString("id-ID", {
              hour: "2-digit",
              minute: "2-digit",
              timeZone: "Asia/Jakarta",
            })}{" "}
            WIB
          </span>
        </div>

        {stagesWithStatus.map((st, idx) => {
          const isActive = st.status === "ACTIVE";
          const isDone = st.status === "DONE";
          const action = quickActionForStage(st.nama);

          return (
            <article
              key={st.id}
              className={`rounded-3xl border p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 transition-colors ${
                isActive
                  ? "bg-[#F8FAF9] dark:bg-[#13203B] border-[#117560] shadow-xs"
                  : "bg-white dark:bg-[#101b18] border-[#DDE6E0] dark:border-[#223630]"
              }`}
            >
              <div className="flex items-start gap-4">
                <div
                  className={`w-10 h-10 rounded-2xl font-mono text-sm font-extrabold flex items-center justify-center shrink-0 ${
                    isActive
                      ? "bg-[#5EEAD4] text-[#0d1f1b]"
                      : isDone
                        ? "bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300"
                        : "bg-[#0a1f1b] dark:bg-[#182723] text-white"
                  }`}
                >
                  {isDone ? "✓" : String(idx + 1).padStart(2, "0")}
                </div>

                <div className="space-y-1.5">
                  <div className="flex flex-wrap items-center gap-2">
                    <span
                      className={`px-2.5 py-0.5 rounded-full text-[11px] font-extrabold ${
                        isActive
                          ? "bg-[#5EEAD4] text-[#0d1f1b]"
                          : isDone
                            ? "bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300"
                            : "bg-[#E6F4F0] dark:bg-[#102B25] text-[#117560] dark:text-[#5EEAD4]"
                      }`}
                    >
                      {isActive ? "Sedang Berlangsung" : isDone ? "Selesai" : "Akan Datang"}
                    </span>
                    <span className="text-xs font-bold text-[#117560] dark:text-[#5EEAD4] tabular-nums">
                      {formatDateId(st.tanggalMulaiIso)} - {formatDateId(st.tanggalAkhirIso)}
                    </span>
                  </div>
                  <h4 className="text-base font-extrabold text-[#0d1f1b] dark:text-white">
                    {st.nama}
                  </h4>
                </div>
              </div>

              {action && (
                <Link
                  href={action.href}
                  className="inline-flex items-center justify-center min-h-[44px] px-4 rounded-full bg-[#F5F8F6] dark:bg-[#182723] border border-[#DDE6E0] dark:border-[#2d423c] hover:border-[#117560] text-xs font-bold text-[#0d1f1b] dark:text-white transition-colors shrink-0"
                >
                  {action.label}
                </Link>
              )}
            </article>
          );
        })}
      </section>

      {/* Directory of 22 Official Instansi Portals */}
      <section className="rounded-3xl bg-white dark:bg-[#101b18] border border-[#DDE6E0] dark:border-[#223630] p-5 sm:p-6 space-y-4">
        <div>
          <h3 className="text-base font-extrabold">
            Portal Pengumuman Resmi {schedule.instansiCount} Instansi CASN Nasional 2026
          </h3>
          <p className="text-xs text-[#49605a] dark:text-[#95ADA5] mt-0.5">
            Seluruh instansi di bawah ini mengikuti jadwal serentak di atas. Klik nama instansi
            untuk membuka portal pengumuman resminya.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
          {schedule.instansiPortals.map((inst) =>
            inst.portalLink ? (
              <a
                key={inst.instansiNama}
                href={inst.portalLink}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between gap-2 min-h-[44px] px-3 py-2 rounded-xl bg-[#F5F8F6] dark:bg-[#182723] border border-[#DDE6E0] dark:border-[#2d423c] hover:border-[#117560] text-xs font-bold text-[#0d1f1b] dark:text-white transition-colors"
              >
                <span className="flex items-center gap-2.5 min-w-0">
                  <InstansiLogo name={inst.instansiNama} size="xs" />
                  <span className="truncate">{inst.instansiNama}</span>
                </span>
                <span className="text-[#117560] dark:text-[#5EEAD4] shrink-0">↗</span>
              </a>
            ) : (
              <div
                key={inst.instansiNama}
                className="flex items-center justify-between gap-2 px-3 py-2 rounded-xl bg-[#F8FAF9] dark:bg-[#0D1F1B] border border-[#DDE6E0] dark:border-[#223630] text-xs font-semibold text-[#49605a] dark:text-[#95ADA5]"
              >
                <span className="flex items-center gap-2.5 min-w-0">
                  <InstansiLogo name={inst.instansiNama} size="xs" />
                  <span className="truncate">{inst.instansiNama}</span>
                </span>
              </div>
            )
          )}
        </div>
      </section>
    </div>
  );
}
