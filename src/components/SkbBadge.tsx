import {
  findInstansiSkbProfile,
  getSkbModeStyle,
  type InstansiSkbProfile,
} from "@/lib/bkn-skb-matrix-2026";

interface SkbStatusBadgeProps {
  instansi: string;
  eventId?: string | null;
  variant?: "compact" | "detailed";
  className?: string;
}

export function SkbStatusBadge({
  instansi,
  eventId,
  variant = "compact",
  className = "",
}: SkbStatusBadgeProps) {
  const profile = findInstansiSkbProfile(instansi, eventId);
  if (!profile) return null;
  const style = getSkbModeStyle(profile.mode);
  const text = variant === "detailed" ? profile.shortBadge : style.compactLabel;

  return (
    <span
      title={`${profile.headline}. ${profile.disqualifyingSummary}.`}
      className={`inline-flex items-center gap-1.5 px-2 py-0.5 rounded-md border text-[11px] font-semibold leading-tight ${style.badgeClass} ${className}`}
    >
      <span aria-hidden="true" className={`w-1.5 h-1.5 rounded-full shrink-0 ${style.dotClass}`} />
      <span className="truncate max-w-[240px] sm:max-w-none">{text}</span>
    </span>
  );
}

interface SkbBreakdownCardProps {
  profile: InstansiSkbProfile;
  compact?: boolean;
}

export function SkbBreakdownCard({ profile, compact = false }: SkbBreakdownCardProps) {
  const style = getSkbModeStyle(profile.mode);
  const safeUrl =
    profile.sourceUrl && /^https?:\/\//i.test(profile.sourceUrl) ? profile.sourceUrl : null;

  return (
    <section
      aria-label={`Skema SKB 2026 ${profile.shortName}`}
      className={`rounded-2xl bg-white dark:bg-[#131917] border border-[#E5E3DB] dark:border-[#25302C] ${
        compact ? "p-4 space-y-3" : "p-5 sm:p-6 space-y-4"
      }`}
    >
      <div className="flex flex-wrap items-start justify-between gap-2.5">
        <div className="space-y-1 min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            <span
              className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md border text-xs font-bold ${style.badgeClass}`}
            >
              <span aria-hidden="true" className={`w-2 h-2 rounded-full ${style.dotClass}`} />
              {style.label}
            </span>
            <span className="px-2 py-0.5 rounded-md bg-[#F3F2EC] dark:bg-[#1B2320] text-[#3B4A45] dark:text-[#C4D3CC] text-[11px] font-semibold">
              {profile.catWeightLabel}
            </span>
          </div>
          <h3
            className={`${
              compact ? "text-sm sm:text-[15px]" : "text-base sm:text-lg"
            } font-bold text-[#101A17] dark:text-[#F2F7F4] leading-snug`}
          >
            Skema SKB 2026: {profile.headline}
          </h3>
        </div>

        {safeUrl && (
          <a
            href={safeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center min-h-[44px] sm:min-h-[34px] px-3 rounded-lg bg-[#FAF9F5] dark:bg-[#192220] hover:border-[#117560] border border-[#DDDAD0] dark:border-[#25302C] text-xs font-semibold text-[#0F6855] dark:text-[#6EE0CC] transition-colors shrink-0"
          >
            Pengumuman Resmi ↗
          </a>
        )}
      </div>

      {/* Status menggugurkan callout */}
      <div
        className={`rounded-xl px-3.5 py-2.5 text-xs sm:text-[13px] leading-relaxed border ${
          profile.hasDisqualifyingStage
            ? "bg-rose-50/70 dark:bg-rose-950/30 border-rose-200 dark:border-rose-900/60 text-rose-900 dark:text-rose-200"
            : "bg-[#F3F8F5] dark:bg-[#13201C] border-[#D3E8DF] dark:border-[#233E36] text-[#174A3D] dark:text-[#AEE8DC]"
        }`}
      >
        <span className="font-bold">Status Menggugurkan: </span>
        {profile.disqualifyingSummary}
      </div>

      {/* Component breakdown list */}
      <div className="space-y-2">
        {profile.components.map((comp) => (
          <div
            key={comp.name}
            className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 rounded-xl bg-[#FAF9F5] dark:bg-[#101614] border border-[#EAE8DF] dark:border-[#212D29] px-3.5 py-2.5"
          >
            <div className="min-w-0">
              <p className="text-xs sm:text-[13px] font-semibold text-[#101A17] dark:text-[#F2F7F4]">
                {comp.name}
              </p>
              {comp.note && (
                <p className="text-[11px] sm:text-xs text-[#525E59] dark:text-[#9FB2AA] mt-0.5 leading-relaxed">
                  {comp.note}
                </p>
              )}
            </div>
            <div className="flex flex-wrap items-center gap-1.5 shrink-0">
              <span className="px-2 py-0.5 rounded-md bg-white dark:bg-[#192220] border border-[#DDDAD0] dark:border-[#2A3733] text-[11px] font-bold tabular-nums text-[#101A17] dark:text-[#F2F7F4]">
                {comp.weightLabel}
              </span>
              <span
                className={`px-2 py-0.5 rounded-md text-[11px] font-bold border ${
                  comp.eliminative
                    ? "bg-rose-50 text-rose-800 border-rose-200 dark:bg-rose-950/60 dark:text-rose-200 dark:border-rose-800/70"
                    : "bg-[#EBF5F0] text-[#0B5A48] border-[#C5E3D7] dark:bg-[#142923] dark:text-[#7FD9C8] dark:border-[#245245]"
                }`}
              >
                {comp.eliminative ? "Menggugurkan" : "Tidak Menggugurkan"}
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* Optional per-jabatan variants */}
      {profile.jabatanVariants && profile.jabatanVariants.length > 0 && (
        <div className="rounded-xl bg-[#F7F6F0] dark:bg-[#151D1A] border border-[#E5E3DB] dark:border-[#25302C] p-3 space-y-1.5">
          <p className="text-[11px] font-bold uppercase tracking-wider text-[#525E59] dark:text-[#9FB2AA]">
            Perbedaan Skema per Kelompok Jabatan
          </p>
          <ul className="space-y-1 text-xs text-[#2C3A35] dark:text-[#C9D8D2]">
            {profile.jabatanVariants.map((v) => (
              <li key={v.group} className="leading-relaxed">
                <span className="font-semibold text-[#101A17] dark:text-[#F2F7F4]">{v.group}:</span>{" "}
                {v.summary}
              </li>
            ))}
          </ul>
        </div>
      )}

      <p className="text-[11px] text-[#525E59] dark:text-[#9FB2AA] leading-relaxed">
        {profile.note} Sumber: <span className="font-medium">{profile.sourceLabel}</span>. Tetap
        pastikan ketentuan final pada lampiran pengumuman resmi SSCASN sebelum submit.
      </p>
    </section>
  );
}
