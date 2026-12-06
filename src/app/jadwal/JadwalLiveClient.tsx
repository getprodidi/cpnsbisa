"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import type { BknTahapanStage, CasnNasionalSchedule } from "@/lib/bkn-tahapan";
import { InstansiLogo } from "@/components/InstansiLogo";
import { EditorialCta } from "@/components/EditorialCta";
import { IconAnimatedCalendar, IconAnimatedCheckAll } from "@/components/Icons";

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
      <div className="rounded-2xl bg-white dark:bg-[#131917] border border-[#E5E3DB] dark:border-[#25302C] p-8 text-center space-y-2">
        <p className="text-base font-extrabold">Data jadwal BKN sedang tidak dapat dimuat.</p>
        <p className="text-xs text-[#3B4A45] dark:text-[#9FB2AA]">
          Silakan muat ulang halaman beberapa saat lagi.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Live National Countdown Banner */}
      {primaryCountdown ? (
        <section className="rounded-2xl bg-[#EBF3EF] dark:bg-[#172420] bg-editorial-dots text-[#101A17] dark:text-[#F2F7F4] p-6 sm:p-8 border border-[#C6DED4] dark:border-[#2A423A] space-y-5">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="space-y-1.5">
              <div className="flex items-center gap-2.5">
                <span className="icon-squircle-emerald w-9 h-9 bg-white dark:bg-[#131917]">
                  <IconAnimatedCalendar className="w-4 h-4" />
                </span>
                <span className="inline-block px-3 py-1 rounded-lg bg-white dark:bg-[#131917] border border-[#C6DED4] dark:border-[#2C5248] text-[#0F6855] dark:text-[#7FD9C8] text-xs font-bold">
                  {primaryCountdown.mode === "CLOSING"
                    ? "SEDANG BERLANGSUNG • SISA WAKTU PENUTUPAN"
                    : "HITUNG MUNDUR TAHAPAN BERIKUTNYA"}
                </span>
              </div>
              <h2 className="font-editorial text-xl sm:text-2xl font-semibold text-[#101A17] dark:text-[#F2F7F4]">
                {primaryCountdown.stage.nama} ({schedule.eventNama})
              </h2>
              <p className="text-xs sm:text-sm text-[#3B4A45] dark:text-[#9FB2AA]">
                Jadwal serentak {schedule.instansiCount} instansi nasional •{" "}
                {primaryCountdown.mode === "CLOSING" ? "Ditutup pada " : "Dimulai pada "}
                <strong className="text-[#101A17] dark:text-[#F2F7F4]">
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
                  className="min-w-0 rounded-xl bg-white dark:bg-[#131917] border border-[#C6DED4] dark:border-[#25302C] px-2 sm:px-4 py-2.5 sm:py-3 text-center sm:min-w-[74px]"
                >
                  <p className="font-editorial text-xl sm:text-3xl font-semibold tabular-nums text-[#0F6855] dark:text-[#5EEAD4]">
                    {String(box.val).padStart(2, "0")}
                  </p>
                  <p className="text-[11px] font-semibold text-[#525E59] dark:text-[#9FB2AA] mt-0.5">{box.lbl}</p>
                </div>
              ))}
            </div>
          </div>

          {skdCountdown && (
            <div className="pt-4 border-t border-[#C6DED4] dark:border-[#2A423A] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="text-xs sm:text-sm">
                <span className="px-2.5 py-0.5 rounded-lg bg-[#117560] text-white font-bold mr-2">
                  H-{skdCountdown.daysLeft} SKD
                </span>
                <span className="text-[#3B4A45] dark:text-[#D8E2DD]">
                  {skdCountdown.stage.nama} dimulai{" "}
                  <strong className="text-[#101A17] dark:text-[#F2F7F4]">
                    {formatDateId(skdCountdown.stage.tanggalMulaiIso)}
                  </strong>
                </span>
              </div>
              <EditorialCta href="/tryouts/skd" variant="primary" size="md">
                Kejar Target Skor SKD Sekarang
              </EditorialCta>
            </div>
          )}
        </section>
      ) : (
        <section className="rounded-2xl bg-[#EBF3EF] dark:bg-[#172420] text-[#101A17] dark:text-[#F2F7F4] p-6 border border-[#C6DED4] dark:border-[#2A423A]">
          <p className="font-editorial text-base font-semibold">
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
          <span className="text-[11px] font-semibold text-[#525E59] dark:text-[#9FB2AA]">
            Sumber live: API Rekrutmen BKN • Sinkron:{" "}
            {new Date(schedule.fetchedAt).toLocaleTimeString("id-ID", {
              hour: "2-digit",
              minute: "2-digit",
              timeZone: "Asia/Jakarta",
            })}{" "}
            WIB
          </span>
        </div>

        {/* HyperUI Vertical Timeline (MIT) */}
        <ol className="relative space-y-4 pl-6 sm:pl-8 before:content-[''] before:absolute before:left-[15px] sm:before:left-[19px] before:top-4 before:bottom-4 before:w-0.5 before:rounded-full before:bg-[#E5E3DB] dark:before:bg-[#25302C]">
          {stagesWithStatus.map((st, idx) => {
            const isActive = st.status === "ACTIVE";
            const isDone = st.status === "DONE";
            const action = quickActionForStage(st.nama);

            return (
              <li key={st.id} className="relative">
                {/* Timeline Spine Node Marker */}
                <span
                  aria-hidden="true"
                  className={`absolute -left-6 sm:-left-8 top-5 w-8 h-8 sm:w-10 sm:h-10 rounded-xl font-mono text-xs sm:text-sm font-bold flex items-center justify-center border-2 border-[#FAF9F5] dark:border-[#0C100F] ${
                    isActive
                      ? "bg-[#117560] dark:bg-[#5EEAD4] text-white dark:text-[#0C100F]"
                      : isDone
                        ? "bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300"
                        : "bg-white dark:bg-[#131917] text-[#3B4A45] dark:text-[#D8E2DD] ring-1 ring-[#E5E3DB] dark:ring-[#25302C]"
                  }`}
                >
                  {isDone ? (
                    <IconAnimatedCheckAll className="w-4 h-4" />
                  ) : (
                    String(idx + 1).padStart(2, "0")
                  )}
                </span>

                <article
                  className={`ml-3 sm:ml-4 rounded-2xl border p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 transition-colors ${
                    isActive
                      ? "bg-[#EBF3EF]/75 dark:bg-[#172420] border-[#117560] dark:border-[#5EEAD4]/60 shadow-xs"
                      : "bg-white dark:bg-[#131917] border-[#E5E3DB] dark:border-[#25302C]"
                  }`}
                >
                  <div className="space-y-1.5 min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <span
                        className={`px-2.5 py-0.5 rounded-lg text-[11px] font-bold ${
                          isActive
                            ? "bg-[#117560] dark:bg-[#5EEAD4] text-white dark:text-[#0C100F]"
                            : isDone
                              ? "bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300"
                              : "bg-[#EBF3EF] dark:bg-[#172420] text-[#0F6855] dark:text-[#7FD9C8]"
                        }`}
                      >
                        {isActive ? "Sedang Berlangsung" : isDone ? "Selesai" : "Akan Datang"}
                      </span>
                      <span className="text-xs font-bold text-[#117560] dark:text-[#5EEAD4] tabular-nums">
                        {formatDateId(st.tanggalMulaiIso)} - {formatDateId(st.tanggalAkhirIso)}
                      </span>
                    </div>
                    <h4 className="text-base font-extrabold text-[#101A17] dark:text-white">
                      {st.nama}
                    </h4>
                  </div>

                  {action && (
                    <Link
                      href={action.href}
                      className="inline-flex items-center justify-center min-h-[44px] px-4 rounded-xl bg-[#F3F2EC] dark:bg-[#1B2320] border border-[#E5E3DB] dark:border-[#25302C] hover:border-[#117560] text-xs font-semibold text-[#101A17] dark:text-white transition-colors shrink-0"
                    >
                      {action.label}
                    </Link>
                  )}
                </article>
              </li>
            );
          })}
        </ol>
      </section>

      {/* Directory of 22 Official Instansi Portals */}
      <section className="rounded-2xl bg-white dark:bg-[#131917] border border-[#E5E3DB] dark:border-[#25302C] p-5 sm:p-6 space-y-4">
        <div>
          <h3 className="text-base font-extrabold">
            Portal Pengumuman Resmi {schedule.instansiCount} Instansi CASN Nasional 2026
          </h3>
          <p className="text-xs text-[#3B4A45] dark:text-[#9FB2AA] mt-0.5">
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
                className="flex items-center justify-between gap-2 min-h-[44px] px-3 py-2 rounded-xl bg-[#F3F2EC] dark:bg-[#1B2320] border border-[#E5E3DB] dark:border-[#25302C] hover:border-[#117560] text-xs font-bold text-[#101A17] dark:text-white transition-colors"
              >
                <span className="flex items-center gap-2.5 min-w-0">
                  <InstansiLogo name={inst.instansiNama} size="xs" />
                  <span className="truncate">{inst.instansiNama}</span>
                </span>
                <span className="text-[11px] font-semibold text-[#0F6855] dark:text-[#5EEAD4] shrink-0">Portal</span>
              </a>
            ) : (
              <div
                key={inst.instansiNama}
                className="flex items-center justify-between gap-2 px-3 py-2 rounded-xl bg-[#FAF9F5] dark:bg-[#131917] border border-[#E5E3DB] dark:border-[#25302C] text-xs font-semibold text-[#3B4A45] dark:text-[#9FB2AA]"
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
