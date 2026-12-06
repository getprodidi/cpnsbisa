export type PlanDurationDays = 30 | 45 | 60;
export type DailyBudgetMinutes = 30 | 45 | 75;
export type SubtestFocus = "SEIMBANG" | "TWK" | "TIU" | "TKP";

export interface WeakTopicSignal {
  topicName: string;
  subtestCode: string;
  accuracyPct: number;
  answeredCount: number;
}

export interface StudyTaskItem {
  id: string;
  title: string;
  detail: string;
  minutes: number;
  href: string;
  ctaLabel: string;
  tag: "TWK" | "TIU" | "TKP" | "CAT" | "EVALUASI";
}

export interface StudyDayPlan {
  dayNumber: number;
  dayLabel: string;
  phase: "Fondasi" | "Penguatan" | "Simulasi CAT";
  focusTitle: string;
  tasks: StudyTaskItem[];
}

export interface StudyWeekPlan {
  weekNumber: number;
  title: string;
  phase: "Fondasi" | "Penguatan" | "Simulasi CAT";
  goal: string;
  days: StudyDayPlan[];
}

const CORE_ROTATION: Record<
  SubtestFocus,
  Array<{ tag: "TWK" | "TIU" | "TKP"; topic: string; href: string; ctaLabel: string }>
> = {
  SEIMBANG: [
    { tag: "TWK", topic: "Pilar Negara, UUD 1945 & Integritas", href: "/materials", ctaLabel: "Baca Materi TWK" },
    { tag: "TIU", topic: "Hitung Cepat Pecahan, Deret & Silogisme", href: "/trik-tiu", ctaLabel: "Buka Trik TIU" },
    { tag: "TKP", topic: "Pelayanan Publik & Jejaring Kerja", href: "/materials", ctaLabel: "Baca Materi TKP" },
    { tag: "TIU", topic: "Refleks Soal Kilat 60 Detik", href: "/sprint-tiu", ctaLabel: "Mulai Sprint TIU" },
    { tag: "TWK", topic: "Nasionalisme, Bela Negara & Bahasa Indonesia", href: "/drill/custom", ctaLabel: "Drill Topik TWK" },
    { tag: "TKP", topic: "Profesionalisme, TIK & Anti Radikalisme", href: "/drill/custom", ctaLabel: "Drill Topik TKP" },
  ],
  TWK: [
    { tag: "TWK", topic: "Nasionalisme & Pengamalan Pancasila", href: "/materials", ctaLabel: "Baca Materi TWK" },
    { tag: "TWK", topic: "UUD 1945, NKRI & Bhinneka Tunggal Ika", href: "/drill/custom", ctaLabel: "Drill TWK" },
    { tag: "TIU", topic: "Jaga Refleks Hitung & Verbal Dasar", href: "/sprint-tiu", ctaLabel: "Sprint TIU" },
    { tag: "TWK", topic: "Integritas & Etika Penyelenggara Negara", href: "/materials", ctaLabel: "Materi Integritas" },
    { tag: "TKP", topic: "Pelayanan Publik & Sosial Budaya", href: "/drill/custom", ctaLabel: "Drill TKP" },
    { tag: "TWK", topic: "Bahasa Indonesia Efektif & Penalaran Teks", href: "/drill/custom", ctaLabel: "Latihan TWK" },
  ],
  TIU: [
    { tag: "TIU", topic: "Pecahan Kilat & Persentase Bedah TIU", href: "/trik-tiu", ctaLabel: "Buka Trik TIU" },
    { tag: "TIU", topic: "Refleks 60 Detik E-J-O-T-Y & Perbandingan", href: "/sprint-tiu", ctaLabel: "Mulai Sprint TIU" },
    { tag: "TIU", topic: "Silogisme, Analitis & Figural", href: "/drill/custom", ctaLabel: "Drill Topik TIU" },
    { tag: "TWK", topic: "Pilar Negara & Integritas ASN", href: "/materials", ctaLabel: "Baca Materi TWK" },
    { tag: "TIU", topic: "Deret Angka, Perbandingan Senilai/Berbalik", href: "/drill/custom", ctaLabel: "Drill Numerik" },
    { tag: "TKP", topic: "Profesionalisme & Anti Radikalisme", href: "/drill/custom", ctaLabel: "Drill TKP" },
  ],
  TKP: [
    { tag: "TKP", topic: "Pola Skor 5 Pelayanan Publik & Jejaring Kerja", href: "/materials", ctaLabel: "Baca Materi TKP" },
    { tag: "TKP", topic: "Sosial Budaya & Adaptasi TIK", href: "/drill/custom", ctaLabel: "Drill TKP" },
    { tag: "TIU", topic: "Jaga Kecepatan Hitung & Silogisme", href: "/sprint-tiu", ctaLabel: "Sprint TIU" },
    { tag: "TKP", topic: "Profesionalisme & Konflik Kepentingan", href: "/drill/custom", ctaLabel: "Drill Kasus TKP" },
    { tag: "TWK", topic: "Integritas, Bela Negara & UUD 1945", href: "/materials", ctaLabel: "Baca Materi TWK" },
    { tag: "TKP", topic: "Anti Radikalisme & Wawasan Kebangsaan", href: "/drill/custom", ctaLabel: "Latihan TKP" },
  ],
};

export function generateStudyPlan(params: {
  durationDays: PlanDurationDays;
  minutesPerDay: DailyBudgetMinutes;
  focusSubtest: SubtestFocus;
  weakTopics: WeakTopicSignal[];
}): StudyWeekPlan[] {
  const { durationDays, minutesPerDay, focusSubtest, weakTopics } = params;
  const totalWeeks = Math.ceil(durationDays / 7);
  const rotation = CORE_ROTATION[focusSubtest];

  const fase1End = Math.floor(durationDays * 0.4);
  const fase2End = Math.floor(durationDays * 0.78);

  const weeks: StudyWeekPlan[] = [];

  for (let w = 0; w < totalWeeks; w++) {
    const startDay = w * 7 + 1;
    const endDay = Math.min(durationDays, startDay + 6);
    const midDay = Math.floor((startDay + endDay) / 2);

    const weekPhase: "Fondasi" | "Penguatan" | "Simulasi CAT" =
      midDay <= fase1End ? "Fondasi" : midDay <= fase2End ? "Penguatan" : "Simulasi CAT";

    const weekGoal =
      weekPhase === "Fondasi"
        ? "Kuasai pola soal dasar dan bangun kebiasaan latihan harian tanpa bolong."
        : weekPhase === "Penguatan"
          ? "Kejar subtes rawan di bawah passing grade dan pangkas waktu jawab per soal."
          : "Biasakan ritme 110 soal CAT 100 menit serta evaluasi ketat setiap kesalahan.";

    const days: StudyDayPlan[] = [];

    for (let day = startDay; day <= endDay; day++) {
      const dayOfWeek = ((day - 1) % 7) + 1; // 1..7
      const phase: "Fondasi" | "Penguatan" | "Simulasi CAT" =
        day <= fase1End ? "Fondasi" : day <= fase2End ? "Penguatan" : "Simulasi CAT";

      const tasks: StudyTaskItem[] = [];
      const warmMin = minutesPerDay === 30 ? 8 : minutesPerDay === 45 ? 10 : 15;
      const coreMin = minutesPerDay === 30 ? 15 : minutesPerDay === 45 ? 25 : 40;
      const closeMin = minutesPerDay - warmMin - coreMin;

      // Day 7 of each week is Evaluation / Simulation Day
      if (dayOfWeek === 7 || day === durationDays) {
        const isFullCat = phase === "Simulasi CAT" || w % 2 === 1;
        tasks.push({
          id: `d${day}-eval-1`,
          title: isFullCat ? "Simulasi Tryout CAT SKD 110 Soal" : "Tes Diagnostik Cepat 10 Menit",
          detail: isFullCat
            ? "Kerjakan dalam kondisi fokus penuh 100 menit untuk mengukur jarak skor ke passing grade BKN."
            : "Ukur kenaikan akurasi TWK, TIU, dan TKP setelah 6 hari latihan rutin.",
          minutes: isFullCat ? Math.max(minutesPerDay, 60) : 12,
          href: isFullCat ? "/tryouts/skd" : "/diagnostik",
          ctaLabel: isFullCat ? "Buka Tryout SKD" : "Mulai Diagnostik",
          tag: "CAT",
        });
        tasks.push({
          id: `d${day}-eval-2`,
          title: "Bedah Pembahasan & Catat Soal Salah",
          detail: "Tinjau minimal 10 soal terlama atau salah dari sesi hari ini, lalu simpan ke bookmark.",
          minutes: Math.max(15, closeMin + 5),
          href: "/bookmarks",
          ctaLabel: "Buka Bookmark Soal",
          tag: "EVALUASI",
        });

        days.push({
          dayNumber: day,
          dayLabel: `Hari ${day}`,
          phase,
          focusTitle: isFullCat ? "Hari Simulasi CAT & Evaluasi Skor" : "Hari Evaluasi Mingguan",
          tasks,
        });
        continue;
      }

      // Warmup task
      const useSprintWarmup = day % 2 === 0;
      tasks.push({
        id: `d${day}-warm`,
        title: useSprintWarmup ? "Pemanasan Sprint TIU 60 Detik (2 Ronde)" : "Kuis Harian 5 Soal SKD",
        detail: useSprintWarmup
          ? "Jaga kecepatan refleks angka, huruf E-J-O-T-Y, dan silogisme di bawah 5 detik/soal."
          : "Jaga streak belajar harian sekaligus cek ketelitian membaca soal TWK/TIU/TKP.",
        minutes: warmMin,
        href: useSprintWarmup ? "/sprint-tiu" : "/daily",
        ctaLabel: useSprintWarmup ? "Main Sprint TIU" : "Buka Kuis Harian",
        tag: useSprintWarmup ? "TIU" : "EVALUASI",
      });

      // Core study task (prioritize real weak topics if logged-in user has them)
      const weakTopic =
        weakTopics.length > 0 && (phase === "Penguatan" || dayOfWeek === 3 || dayOfWeek === 5)
          ? weakTopics[(day - 1) % weakTopics.length]
          : null;

      if (weakTopic) {
        const subTag =
          weakTopic.subtestCode === "TWK" ||
          weakTopic.subtestCode === "TIU" ||
          weakTopic.subtestCode === "TKP"
            ? weakTopic.subtestCode
            : "EVALUASI";
        tasks.push({
          id: `d${day}-core`,
          title: `Perbaikan Topik Rawan: ${weakTopic.topicName}`,
          detail: `Akurasi riwayatmu di topik ini ${weakTopic.accuracyPct}% (${weakTopic.answeredCount} soal). Latih ulang 15 soal terarah.`,
          minutes: coreMin,
          href: "/drill/custom",
          ctaLabel: "Mulai Latihan Khusus",
          tag: subTag,
        });
      } else {
        const slot = rotation[(day - 1) % rotation.length];
        tasks.push({
          id: `d${day}-core`,
          title: `${slot.tag}: ${slot.topic}`,
          detail:
            phase === "Fondasi"
              ? "Pahami konsep inti terlebih dahulu, lalu uji dengan 10 soal latihan singkat."
              : "Kerjakan 15 sampai 20 soal dengan target waktu di bawah 50 detik per soal.",
          minutes: coreMin,
          href: slot.href,
          ctaLabel: slot.ctaLabel,
          tag: slot.tag,
        });
      }

      // Closing task
      const isGroupDay = dayOfWeek === 6;
      tasks.push({
        id: `d${day}-close`,
        title: isGroupDay
          ? "Mabar Grup atau Duel 1v1 Penguji Mental"
          : "Review Singkat & Catat 1 Pola Baru",
        detail: isGroupDay
          ? "Ajak teman belajar 10 sampai 15 soal serentak agar terbiasa dengan tekanan waktu."
          : "Tutup sesi dengan meninjau pembahasan soal yang masih ragu hari ini.",
        minutes: closeMin,
        href: isGroupDay ? "/ruang-belajar" : "/materials",
        ctaLabel: isGroupDay ? "Buka Ruang Mabar" : "Lihat Ringkasan Materi",
        tag: isGroupDay ? "CAT" : "EVALUASI",
      });

      days.push({
        dayNumber: day,
        dayLabel: `Hari ${day}`,
        phase,
        focusTitle: weakTopic
          ? `Fokus Perbaikan ${weakTopic.subtestCode}: ${weakTopic.topicName}`
          : `${rotation[(day - 1) % rotation.length].tag}: ${rotation[(day - 1) % rotation.length].topic}`,
        tasks,
      });
    }

    weeks.push({
      weekNumber: w + 1,
      title: `Minggu ${w + 1} (Hari ${startDay} s.d. ${endDay})`,
      phase: weekPhase,
      goal: weekGoal,
      days,
    });
  }

  return weeks;
}
