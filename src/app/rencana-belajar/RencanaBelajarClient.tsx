"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  generateStudyPlan,
  type DailyBudgetMinutes,
  type PlanDurationDays,
  type SubtestFocus,
  type WeakTopicSignal,
} from "@/lib/study-plan";
import {
  IconArrowRight,
  IconCalendar,
  IconCheckCircle,
  IconTarget,
} from "@/components/Icons";

interface MemberStudyTelemetry {
  completedTryouts: number;
  completedMaterials: number;
  dailyQuizCount: number;
  weakTopics: WeakTopicSignal[];
}

interface RencanaBelajarClientProps {
  isLoggedIn: boolean;
  telemetry: MemberStudyTelemetry | null;
}

const STORAGE_KEY = "cpnsbisa_study_plan_v1";

interface SavedPlanState {
  durationDays: PlanDurationDays;
  minutesPerDay: DailyBudgetMinutes;
  focusSubtest: SubtestFocus;
  checkedTaskIds: string[];
}

export function RencanaBelajarClient({
  isLoggedIn,
  telemetry,
}: RencanaBelajarClientProps) {
  const [durationDays, setDurationDays] = useState<PlanDurationDays>(30);
  const [minutesPerDay, setMinutesPerDay] = useState<DailyBudgetMinutes>(45);
  const [focusSubtest, setFocusSubtest] = useState<SubtestFocus>("SEIMBANG");
  const [checkedIds, setCheckedIds] = useState<string[]>([]);
  const [activeWeek, setActiveWeek] = useState<number>(1);
  const [hydrated, setHydrated] = useState(false);

  // Auto-suggest initial subtest focus from real weakest topic if available
  const detectedWeakestSubtest = useMemo<SubtestFocus>(() => {
    const first = telemetry?.weakTopics[0]?.subtestCode;
    if (first === "TWK" || first === "TIU" || first === "TKP") return first;
    return "SEIMBANG";
  }, [telemetry]);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as Partial<SavedPlanState>;
        if (parsed.durationDays === 30 || parsed.durationDays === 45 || parsed.durationDays === 60) {
          setDurationDays(parsed.durationDays);
        }
        if (parsed.minutesPerDay === 30 || parsed.minutesPerDay === 45 || parsed.minutesPerDay === 75) {
          setMinutesPerDay(parsed.minutesPerDay);
        }
        if (
          parsed.focusSubtest === "SEIMBANG" ||
          parsed.focusSubtest === "TWK" ||
          parsed.focusSubtest === "TIU" ||
          parsed.focusSubtest === "TKP"
        ) {
          setFocusSubtest(parsed.focusSubtest);
        }
        if (Array.isArray(parsed.checkedTaskIds)) {
          setCheckedIds(parsed.checkedTaskIds.filter((id): id is string => typeof id === "string"));
        }
      } else if (detectedWeakestSubtest !== "SEIMBANG") {
        setFocusSubtest(detectedWeakestSubtest);
      }
    } catch {
      // ignore storage errors
    } finally {
      setHydrated(true);
    }
  }, [detectedWeakestSubtest]);

  useEffect(() => {
    if (!hydrated) return;
    try {
      const payload: SavedPlanState = {
        durationDays,
        minutesPerDay,
        focusSubtest,
        checkedTaskIds: checkedIds,
      };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
    } catch {
      // ignore storage errors
    }
  }, [hydrated, durationDays, minutesPerDay, focusSubtest, checkedIds]);

  const weeks = useMemo(
    () =>
      generateStudyPlan({
        durationDays,
        minutesPerDay,
        focusSubtest,
        weakTopics: telemetry?.weakTopics ?? [],
      }),
    [durationDays, minutesPerDay, focusSubtest, telemetry]
  );

  useEffect(() => {
    if (activeWeek > weeks.length) {
      setActiveWeek(1);
    }
  }, [activeWeek, weeks.length]);

  const checkedSet = useMemo(() => new Set(checkedIds), [checkedIds]);

  const allTaskIds = useMemo(() => {
    const ids: string[] = [];
    for (const w of weeks) {
      for (const d of w.days) {
        for (const t of d.tasks) {
          ids.push(t.id);
        }
      }
    }
    return ids;
  }, [weeks]);

  const completedInPlan = useMemo(
    () => allTaskIds.filter((id) => checkedSet.has(id)).length,
    [allTaskIds, checkedSet]
  );

  const progressPct =
    allTaskIds.length > 0 ? Math.round((completedInPlan / allTaskIds.length) * 100) : 0;

  const toggleTask = (taskId: string) => {
    setCheckedIds((prev) =>
      prev.includes(taskId) ? prev.filter((id) => id !== taskId) : [...prev, taskId]
    );
  };

  const currentWeek = weeks.find((w) => w.weekNumber === activeWeek) ?? weeks[0];

  return (
    <div className="space-y-6">
      {/* Real Account Telemetry or Guest Notice */}
      {isLoggedIn && telemetry ? (
        <section className="rounded-2xl border border-[#CADED5] dark:border-[#28443C] bg-[#EBF3EF]/70 dark:bg-[#172420]/70 p-4 sm:p-5 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="text-sm font-extrabold text-[#101A17] dark:text-[#F2F7F4]">
              Sinkronisasi Riwayat Belajar Akunmu
            </h2>
            <span className="text-xs font-bold text-[#0F6855] dark:text-[#6EE0CC] tabular-nums">
              {telemetry.completedTryouts} tryout selesai · {telemetry.dailyQuizCount} kuis harian ·{" "}
              {telemetry.completedMaterials} materi tuntas
            </span>
          </div>
          {telemetry.weakTopics.length > 0 ? (
            <div className="space-y-1.5">
              <p className="text-xs text-[#3B4A45] dark:text-[#B3C3BC]">
                Jadwal di bawah otomatis menyelipkan sesi perbaikan untuk topik dengan akurasi
                terendah dari riwayat tryoutmu:
              </p>
              <div className="flex flex-wrap gap-1.5">
                {telemetry.weakTopics.map((wt) => (
                  <span
                    key={`${wt.subtestCode}-${wt.topicName}`}
                    className="px-2.5 py-1 rounded-lg bg-white dark:bg-[#131917] border border-[#CADED5] dark:border-[#28443C] text-xs font-bold text-[#101A17] dark:text-[#F2F7F4] tabular-nums"
                  >
                    {wt.subtestCode}: {wt.topicName} ({wt.accuracyPct}%)
                  </span>
                ))}
              </div>
            </div>
          ) : (
            <p className="text-xs text-[#3B4A45] dark:text-[#B3C3BC]">
              Belum ada topik lemah yang terdeteksi dari tryout selesai. Kerjakan{" "}
              <Link href="/diagnostik" className="font-bold text-[#0F6855] dark:text-[#6EE0CC] underline">
                Tes Diagnostik 10 Menit
              </Link>{" "}
              atau Tryout SKD agar jadwal otomatis memprioritaskan materi rawanmu.
            </p>
          )}
        </section>
      ) : (
        <section className="rounded-2xl border border-[#CADED5] dark:border-[#28443C] bg-[#EBF3EF]/60 dark:bg-[#172420]/60 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="space-y-0.5">
            <p className="text-xs sm:text-sm font-extrabold text-[#101A17] dark:text-[#F2F7F4]">
              Mode Pratinjau Tanpa Login (Centang tersimpan lokal di browser ini)
            </p>
            <p className="text-xs text-[#3B4A45] dark:text-[#B3C3BC]">
              Masuk ke akun gratis untuk menyinkronkan topik terlemah otomatis dari riwayat tryout
              CAT kamu.
            </p>
          </div>
          <div className="flex flex-wrap gap-2 shrink-0">
            <Link
              href="/diagnostik"
              className="inline-flex items-center min-h-[40px] px-3.5 rounded-xl border border-[#117560] dark:border-[#5EEAD4] text-xs font-bold text-[#0F6855] dark:text-[#6EE0CC]"
            >
              Cek Diagnostik Dulu
            </Link>
            <Link
              href="/login"
              className="inline-flex items-center min-h-[40px] px-3.5 rounded-xl bg-[#117560] dark:bg-[#5EEAD4] text-white dark:text-[#0C100F] text-xs font-bold"
            >
              Masuk Akun
            </Link>
          </div>
        </section>
      )}

      {/* Customizer Controls + Progress Summary */}
      <section className="bg-white dark:bg-[#131917] border border-[#E5E3DB] dark:border-[#25302C] rounded-2xl p-5 space-y-5">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {/* Duration */}
          <div className="space-y-2">
            <p className="text-xs font-extrabold text-[#101A17] dark:text-[#F2F7F4]">
              1. Target Durasi Persiapan
            </p>
            <div className="grid grid-cols-3 gap-1.5">
              {([30, 45, 60] as PlanDurationDays[]).map((d) => (
                <button
                  key={d}
                  type="button"
                  onClick={() => setDurationDays(d)}
                  className={`min-h-[42px] rounded-xl border text-xs font-bold tabular-nums transition-colors ${
                    durationDays === d
                      ? "bg-[#117560] dark:bg-[#5EEAD4] text-white dark:text-[#0C100F] border-[#117560] dark:border-[#5EEAD4]"
                      : "bg-[#FAF9F5] dark:bg-[#0C100F] border-[#E5E3DB] dark:border-[#25302C]"
                  }`}
                >
                  {d} Hari
                </button>
              ))}
            </div>
          </div>

          {/* Daily Time */}
          <div className="space-y-2">
            <p className="text-xs font-extrabold text-[#101A17] dark:text-[#F2F7F4]">
              2. Waktu Luang per Hari
            </p>
            <div className="grid grid-cols-3 gap-1.5">
              {([30, 45, 75] as DailyBudgetMinutes[]).map((m) => (
                <button
                  key={m}
                  type="button"
                  onClick={() => setMinutesPerDay(m)}
                  className={`min-h-[42px] rounded-xl border text-xs font-bold tabular-nums transition-colors ${
                    minutesPerDay === m
                      ? "bg-[#117560] dark:bg-[#5EEAD4] text-white dark:text-[#0C100F] border-[#117560] dark:border-[#5EEAD4]"
                      : "bg-[#FAF9F5] dark:bg-[#0C100F] border-[#E5E3DB] dark:border-[#25302C]"
                  }`}
                >
                  {m} Menit
                </button>
              ))}
            </div>
          </div>

          {/* Focus */}
          <div className="space-y-2">
            <p className="text-xs font-extrabold text-[#101A17] dark:text-[#F2F7F4]">
              3. Fokus Subtes Utama
            </p>
            <div className="grid grid-cols-4 gap-1.5">
              {(["SEIMBANG", "TWK", "TIU", "TKP"] as SubtestFocus[]).map((f) => (
                <button
                  key={f}
                  type="button"
                  onClick={() => setFocusSubtest(f)}
                  className={`min-h-[42px] rounded-xl border text-xs font-bold transition-colors ${
                    focusSubtest === f
                      ? "bg-[#117560] dark:bg-[#5EEAD4] text-white dark:text-[#0C100F] border-[#117560] dark:border-[#5EEAD4]"
                      : "bg-[#FAF9F5] dark:bg-[#0C100F] border-[#E5E3DB] dark:border-[#25302C]"
                  }`}
                >
                  {f === "SEIMBANG" ? "Rata" : f}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Overall Progress Bar */}
        <div className="pt-3 border-t border-[#E5E3DB] dark:border-[#25302C] space-y-2">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
            <span className="font-extrabold text-[#101A17] dark:text-[#F2F7F4] inline-flex items-center gap-1.5">
              <IconCalendar className="w-4 h-4 text-[#0F6855] dark:text-[#6EE0CC]" />
              Progres Checklist Rencana {durationDays} Hari
            </span>
            <span className="font-bold text-[#0F6855] dark:text-[#6EE0CC] tabular-nums">
              {completedInPlan}/{allTaskIds.length} tugas selesai ({progressPct}%)
            </span>
          </div>
          <div className="h-2.5 w-full rounded-full bg-[#F3F2EC] dark:bg-[#1B2320] overflow-hidden">
            <div
              className="h-full rounded-full bg-[#117560] dark:bg-[#5EEAD4] transition-all duration-300"
              style={{ width: `${progressPct}%` }}
            />
          </div>
        </div>
      </section>

      {/* Week Selector Tabs */}
      <div
        role="tablist"
        aria-label="Pilih minggu belajar"
        className="flex items-center gap-2 overflow-x-auto pb-1"
      >
        {weeks.map((week) => {
          const isActive = week.weekNumber === currentWeek.weekNumber;
          const weekTaskIds = week.days.flatMap((d) => d.tasks.map((t) => t.id));
          const weekDone = weekTaskIds.filter((id) => checkedSet.has(id)).length;
          return (
            <button
              key={week.weekNumber}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setActiveWeek(week.weekNumber)}
              className={`shrink-0 min-h-[44px] px-4 rounded-xl border text-xs font-bold transition-colors tabular-nums ${
                isActive
                  ? "bg-[#117560] dark:bg-[#5EEAD4] text-white dark:text-[#0C100F] border-[#117560] dark:border-[#5EEAD4]"
                  : "bg-white dark:bg-[#131917] border-[#E5E3DB] dark:border-[#25302C] text-[#24322D] dark:text-[#D8E2DD] hover:border-[#117560]"
              }`}
            >
              Minggu {week.weekNumber} ({weekDone}/{weekTaskIds.length})
            </button>
          );
        })}
      </div>

      {/* Selected Week Schedule */}
      <section className="space-y-4">
        <div className="rounded-2xl border border-[#E5E3DB] dark:border-[#25302C] bg-[#FAF9F5] dark:bg-[#131917] p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <p className="text-[11px] font-extrabold uppercase tracking-wider text-[#0F6855] dark:text-[#6EE0CC]">
              Fase {currentWeek.phase}
            </p>
            <h2 className="font-editorial text-xl font-bold text-[#101A17] dark:text-[#F2F7F4]">
              {currentWeek.title}
            </h2>
            <p className="text-xs text-[#3B4A45] dark:text-[#9FB2AA] mt-0.5">{currentWeek.goal}</p>
          </div>
          <div className="inline-flex items-center gap-1.5 text-xs font-bold text-[#3B4A45] dark:text-[#D8E2DD] shrink-0">
            <IconTarget className="w-4 h-4 text-[#0F6855] dark:text-[#6EE0CC]" />
            Estimasi {minutesPerDay} menit/hari
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {currentWeek.days.map((day) => {
            const doneCount = day.tasks.filter((t) => checkedSet.has(t.id)).length;
            const dayComplete = doneCount === day.tasks.length && day.tasks.length > 0;

            return (
              <article
                key={day.dayNumber}
                className={`rounded-2xl border p-4 sm:p-5 space-y-3.5 transition-colors ${
                  dayComplete
                    ? "border-[#CADED5] dark:border-[#28443C] bg-[#EBF3EF]/45 dark:bg-[#172420]/45"
                    : "border-[#E5E3DB] dark:border-[#25302C] bg-white dark:bg-[#131917]"
                }`}
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <p className="text-[11px] font-extrabold uppercase tracking-wider text-[#0F6855] dark:text-[#6EE0CC]">
                      {day.dayLabel} · {day.phase}
                    </p>
                    <h3 className="text-sm font-extrabold text-[#101A17] dark:text-[#F2F7F4] mt-0.5 leading-snug">
                      {day.focusTitle}
                    </h3>
                  </div>
                  <span className="shrink-0 px-2 py-0.5 rounded-md bg-[#F3F2EC] dark:bg-[#1B2320] text-[11px] font-bold text-[#3B4A45] dark:text-[#D8E2DD] tabular-nums">
                    {doneCount}/{day.tasks.length}
                  </span>
                </div>

                <ul className="space-y-2.5">
                  {day.tasks.map((task) => {
                    const checked = checkedSet.has(task.id);
                    return (
                      <li
                        key={task.id}
                        className="rounded-xl border border-[#E5E3DB] dark:border-[#25302C] bg-[#FAF9F5] dark:bg-[#0C100F] p-3 space-y-2"
                      >
                        <div className="flex items-start gap-2.5">
                          <button
                            type="button"
                            role="checkbox"
                            aria-checked={checked}
                            aria-label={`Tandai selesai: ${task.title}`}
                            onClick={() => toggleTask(task.id)}
                            className={`mt-0.5 w-5 h-5 rounded-md border flex items-center justify-center shrink-0 transition-colors ${
                              checked
                                ? "bg-[#117560] dark:bg-[#5EEAD4] border-[#117560] dark:border-[#5EEAD4] text-white dark:text-[#0C100F]"
                                : "border-[#7B8C84] dark:border-[#62786F] bg-white dark:bg-[#131917]"
                            }`}
                          >
                            {checked && <IconCheckCircle className="w-3.5 h-3.5" />}
                          </button>
                          <div className="min-w-0 flex-1">
                            <p
                              className={`text-xs font-extrabold leading-snug ${
                                checked
                                  ? "line-through text-[#525E59] dark:text-[#869B93]"
                                  : "text-[#101A17] dark:text-[#F2F7F4]"
                              }`}
                            >
                              {task.title}
                            </p>
                            <p className="text-[11px] text-[#3B4A45] dark:text-[#9FB2AA] mt-0.5 leading-relaxed">
                              {task.detail}
                            </p>
                          </div>
                        </div>

                        <div className="flex items-center justify-between gap-2 pl-7">
                          <span className="text-[11px] font-bold text-[#525E59] dark:text-[#869B93] tabular-nums">
                            {task.tag} · {task.minutes} menit
                          </span>
                          <Link
                            href={task.href}
                            className="inline-flex items-center gap-1 text-xs font-extrabold text-[#0F6855] dark:text-[#6EE0CC] hover:underline"
                          >
                            {task.ctaLabel}
                            <IconArrowRight className="w-3.5 h-3.5" />
                          </Link>
                        </div>
                      </li>
                    );
                  })}
                </ul>
              </article>
            );
          })}
        </div>
      </section>
    </div>
  );
}
