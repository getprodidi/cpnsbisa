export interface PejuangBadgeInput {
  emailVerified: boolean;
  hasTarget: boolean;
  submittedAttemptCount: number;
  passedAttemptCount: number;
  hotsAttemptCount: number;
  dailyQuizCount: number;
  completedMaterials: number;
  streakDays: number;
  activeDaysCount: number;
  arenaParticipationCount: number;
}

export type BadgeIconKind =
  | "shield"
  | "target"
  | "flag"
  | "trophy"
  | "flame"
  | "calendar"
  | "book"
  | "duel";

export interface PejuangBadge {
  id: string;
  title: string;
  description: string;
  progressLabel: string;
  unlocked: boolean;
  actionHref: string;
  actionLabel: string;
  icon: BadgeIconKind;
}

export function computePejuangBadges(input: PejuangBadgeInput): PejuangBadge[] {
  const firstStepDone = input.submittedAttemptCount >= 1 || input.dailyQuizCount >= 1;
  const consistentDone = input.streakDays >= 3 || input.activeDaysCount >= 5;

  return [
    {
      id: "akun-terverifikasi",
      title: "Akun Aman",
      description: "Verifikasi alamat email atau masuk memakai akun Google resmi.",
      progressLabel: input.emailVerified ? "Terverifikasi" : "Belum verifikasi",
      unlocked: input.emailVerified,
      actionHref: "/profile",
      actionLabel: "Verifikasi",
      icon: "shield",
    },
    {
      id: "target-terkunci",
      title: "Target Terkunci",
      description: "Atur target instansi atau formasi SKB incaran di profil.",
      progressLabel: input.hasTarget ? "Terkunci" : "Belum diatur",
      unlocked: input.hasTarget,
      actionHref: "/onboarding",
      actionLabel: "Atur target",
      icon: "target",
    },
    {
      id: "langkah-pertama",
      title: "Langkah Pertama",
      description: "Selesaikan minimal 1 Kuis Harian atau 1 sesi Tryout CAT.",
      progressLabel: firstStepDone
        ? `${input.submittedAttemptCount + input.dailyQuizCount} sesi selesai`
        : "0/1 sesi",
      unlocked: firstStepDone,
      actionHref: "/daily",
      actionLabel: "Kuis 5 soal",
      icon: "flag",
    },
    {
      id: "tembus-pg",
      title: "Tembus Passing Grade",
      description: "Lulus seluruh ambang batas (PG) minimal 1 kali pada Tryout.",
      progressLabel:
        input.passedAttemptCount > 0
          ? `${input.passedAttemptCount}x lulus PG`
          : "0/1 lulus PG",
      unlocked: input.passedAttemptCount >= 1,
      actionHref: "/tryouts/skd",
      actionLabel: "Coba tryout",
      icon: "trophy",
    },
    {
      id: "penakluk-hots",
      title: "Penakluk HOTS 2026",
      description: "Tuntaskan minimal 1 paket Tryout HOTS Ekstrem Seri 1, 2, atau 3.",
      progressLabel:
        input.hotsAttemptCount > 0 ? `${input.hotsAttemptCount} paket HOTS` : "0/1 paket HOTS",
      unlocked: input.hotsAttemptCount >= 1,
      actionHref: "/tryouts/skd",
      actionLabel: "Uji HOTS Seri 3",
      icon: "flame",
    },
    {
      id: "pejuang-konsisten",
      title: "Pejuang Konsisten",
      description: "Capai streak 3 hari beruntun atau aktif belajar minimal 5 hari.",
      progressLabel: consistentDone
        ? `${Math.max(input.streakDays, input.activeDaysCount)} hari aktif`
        : `${input.streakDays}/3 hari streak`,
      unlocked: consistentDone,
      actionHref: "/daily",
      actionLabel: "Jaga streak",
      icon: "calendar",
    },
    {
      id: "kuasai-kisi-kisi",
      title: "Kuasai Kisi-Kisi",
      description: "Selesaikan bacaan minimal 5 modul materi SKD/SKB.",
      progressLabel: `${Math.min(input.completedMaterials, 5)}/5 modul`,
      unlocked: input.completedMaterials >= 5,
      actionHref: "/materials",
      actionLabel: "Baca materi",
      icon: "book",
    },
    {
      id: "petarung-arena",
      title: "Petarung Arena",
      description: "Ikuti minimal 1 sesi Duel 1v1 atau Ruang Mabar Grup.",
      progressLabel:
        input.arenaParticipationCount > 0
          ? `${input.arenaParticipationCount} sesi mabar`
          : "0/1 sesi mabar",
      unlocked: input.arenaParticipationCount >= 1,
      actionHref: "/duel",
      actionLabel: "Masuk duel",
      icon: "duel",
    },
  ];
}
