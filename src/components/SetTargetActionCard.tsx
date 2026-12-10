"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { inferDefaultTierFromInstansi, SKD_COMPETITION_TIERS } from "@/lib/skd-target";

interface SetTargetActionCardProps {
  instansi: string;
  jabatan?: string;
  jurusan?: string;
  pelamarPerKuota?: number | null;
  isLoggedIn: boolean;
  currentTargetInstansi?: string | null;
  onTargetSaved?: (savedInstansi: string) => void;
  compact?: boolean;
}

function buildOnboardingHref(instansi: string, jabatan?: string): string {
  const params = new URLSearchParams();
  if (instansi.trim()) params.set("instansi", instansi.trim().slice(0, 120));
  if (jabatan && jabatan.trim()) params.set("jabatan", jabatan.trim().slice(0, 120));
  params.set("next", "/dashboard");
  return `/onboarding?${params.toString()}`;
}

export function SetTargetActionCard({
  instansi,
  jabatan,
  jurusan,
  pelamarPerKuota,
  isLoggedIn,
  currentTargetInstansi,
  onTargetSaved,
  compact = false,
}: SetTargetActionCardProps) {
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [savedInstansi, setSavedInstansi] = useState<string>(currentTargetInstansi || "");

  const cleanInstansi = instansi.trim();
  const isCurrentTarget = useMemo(() => {
    const active = (savedInstansi || currentTargetInstansi || "").trim().toLowerCase();
    return Boolean(active && cleanInstansi && active === cleanInstansi.toLowerCase());
  }, [savedInstansi, currentTargetInstansi, cleanInstansi]);

  const tier = useMemo(() => {
    const tierId = inferDefaultTierFromInstansi(cleanInstansi);
    return SKD_COMPETITION_TIERS.find((t) => t.id === tierId) ?? SKD_COMPETITION_TIERS[1];
  }, [cleanInstansi]);

  if (!cleanInstansi) return null;

  const onboardingHref = buildOnboardingHref(cleanInstansi, jabatan);
  const googleHref = `/api/auth/google?from=register&next=${encodeURIComponent(onboardingHref)}`;
  const registerHref = `/register?next=${encodeURIComponent(onboardingHref)}`;

  async function handleSaveTarget() {
    if (saving) return;
    setSaving(true);
    setError(null);
    try {
      const res = await fetch("/api/profile", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ targetInstansi: cleanInstansi }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Gagal menyimpan target instansi. Silakan coba lagi.");
        return;
      }
      const nextVal = String(data.user?.targetInstansi || cleanInstansi);
      setSavedInstansi(nextVal);
      onTargetSaved?.(nextVal);
    } catch {
      setError("Koneksi terputus saat menyimpan target. Periksa jaringan lalu coba lagi.");
    } finally {
      setSaving(false);
    }
  }

  const ratioFormatted =
    typeof pelamarPerKuota === "number" && pelamarPerKuota > 0
      ? new Intl.NumberFormat("id-ID", { minimumFractionDigits: 1, maximumFractionDigits: 1 }).format(
          pelamarPerKuota
        )
      : null;

  return (
    <div
      className={`rounded-2xl bg-[#EBF3EF] dark:bg-[#15221E] border border-[#C6DED4] dark:border-[#28443C] ${
        compact ? "p-4 space-y-3" : "p-4 sm:p-5 space-y-3.5"
      }`}
    >
      <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-2.5">
        <div className="space-y-1 min-w-0">
          <p className="text-xs font-bold text-[#0F6855] dark:text-[#6EE0CC]">
            Kunci Target &amp; Estimasi Skor Aman SKD 2026
          </p>
          <p className="text-sm font-extrabold text-[#101A17] dark:text-[#F2F7F4] leading-snug break-words">
            {cleanInstansi}
            {jurusan ? ` (${jurusan})` : ""}
          </p>
          <p className="text-xs text-[#3B4A45] dark:text-[#B3C3BC] leading-relaxed">
            {isLoggedIn
              ? "Pasang ke profilmu agar rekomendasi paket SKD/SKB, checklist berkas, dan analisis skor aman langsung menyesuaikan instansi ini."
              : "Masuk 1 klik lewat Google untuk otomatis mengunci instansi ini ke profil, menyimpan checklist berkas, dan mulai latihan 3.625+ soal CAT gratis."}
          </p>
        </div>

        <div className="shrink-0 rounded-xl bg-white dark:bg-[#131917] border border-[#C6DED4] dark:border-[#2A423A] px-3.5 py-2.5 sm:text-right">
          <p className="text-[11px] font-semibold text-[#525E59] dark:text-[#9FB2AA]">
            Target Skor Aman SKD
          </p>
          <p className="font-editorial text-xl font-bold text-[#0F6855] dark:text-[#5EEAD4] tabular-nums leading-tight mt-0.5">
            {tier.cutoffSkd}+ / 550
          </p>
          <p className="text-[11px] font-semibold text-[#3B4A45] dark:text-[#B3C3BC] tabular-nums">
            {ratioFormatted ? `Rasio BKN ${ratioFormatted}:1` : tier.label}
          </p>
        </div>
      </div>

      {error && (
        <p
          role="alert"
          className="rounded-xl bg-rose-50 dark:bg-rose-950/60 border border-rose-300 dark:border-rose-800 px-3 py-2 text-xs font-semibold text-rose-700 dark:text-rose-300"
        >
          {error}
        </p>
      )}

      {isLoggedIn ? (
        <div className="flex flex-wrap items-center gap-2">
          {isCurrentTarget ? (
            <>
              <span className="inline-flex items-center gap-1.5 min-h-[44px] px-4 rounded-xl bg-white dark:bg-[#131917] border border-[#117560]/40 dark:border-[#5EEAD4]/40 text-xs sm:text-sm font-bold text-[#0F6855] dark:text-[#5EEAD4]">
                ✓ Target Aktif di Profilmu
              </span>
              <Link
                href="/dashboard"
                className="inline-flex items-center justify-center min-h-[44px] px-4 rounded-xl bg-[#117560] hover:bg-[#0D5D4C] dark:bg-[#5EEAD4] dark:hover:bg-[#34D8C1] text-white dark:text-[#0C100F] text-xs sm:text-sm font-bold transition-colors cursor-pointer"
              >
                Buka Dashboard Target
              </Link>
              <Link
                href="/diagnostik"
                className="inline-flex items-center justify-center min-h-[44px] px-4 rounded-xl bg-white hover:bg-[#F3F2EC] dark:bg-[#131917] dark:hover:bg-[#1B2320] border border-[#C6DED4] dark:border-[#2A423A] text-xs sm:text-sm font-bold text-[#101A17] dark:text-[#F2F7F4] transition-colors cursor-pointer"
              >
                Uji Skor SKD (10 Menit)
              </Link>
            </>
          ) : (
            <>
              <button
                type="button"
                onClick={handleSaveTarget}
                disabled={saving}
                className="inline-flex items-center justify-center min-h-[46px] px-5 rounded-xl bg-[#117560] hover:bg-[#0D5D4C] dark:bg-[#5EEAD4] dark:hover:bg-[#34D8C1] text-white dark:text-[#0C100F] text-xs sm:text-sm font-bold transition-colors disabled:opacity-60 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#117560] dark:focus-visible:ring-[#5EEAD4]"
              >
                {saving ? "Menyimpan ke Profil..." : "Pasang Jadi Target Profil Saya"}
              </button>
              <Link
                href="/diagnostik"
                className="inline-flex items-center justify-center min-h-[46px] px-4 rounded-xl bg-white hover:bg-[#F3F2EC] dark:bg-[#131917] dark:hover:bg-[#1B2320] border border-[#C6DED4] dark:border-[#2A423A] text-xs sm:text-sm font-bold text-[#101A17] dark:text-[#F2F7F4] transition-colors cursor-pointer"
              >
                Uji Skor SKD (10 Menit)
              </Link>
            </>
          )}
        </div>
      ) : (
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2">
          <a
            href={googleHref}
            className="min-h-[46px] px-4 sm:px-5 rounded-xl inline-flex items-center justify-center gap-2.5 bg-white hover:bg-[#FAF9F5] dark:bg-[#131917] dark:hover:bg-[#1E2A26] border border-[#C8D4CE] hover:border-[#0F6855] dark:border-[#34433E] dark:hover:border-[#5EEAD4] text-[#101A17] dark:text-[#F2F7F4] text-xs sm:text-sm font-bold shadow-2xs transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#117560] dark:focus-visible:ring-[#5EEAD4]"
          >
            <svg className="w-[18px] h-[18px] shrink-0" viewBox="0 0 24 24" aria-hidden="true">
              <path
                fill="#4285F4"
                d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
              />
              <path
                fill="#34A853"
                d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
              />
              <path
                fill="#FBBC05"
                d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
              />
              <path
                fill="#EA4335"
                d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
              />
            </svg>
            <span>Pasang Jadi Target via Google (Gratis)</span>
          </a>
          <Link
            href={registerHref}
            className="min-h-[46px] px-4 rounded-xl inline-flex items-center justify-center bg-[#117560] hover:bg-[#0D5D4C] dark:bg-[#5EEAD4] dark:hover:bg-[#34D8C1] text-white dark:text-[#0C100F] text-xs sm:text-sm font-bold transition-colors cursor-pointer"
          >
            Daftar via Email
          </Link>
        </div>
      )}
    </div>
  );
}
