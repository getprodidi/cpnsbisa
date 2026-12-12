"use client";

import React, { useEffect, useState } from "react";
import { IconClose } from "@/components/Icons";
import { REVIEW_TAG_OPTIONS } from "@/lib/tryout-review";

export interface ExistingTryoutReview {
  id: string;
  rating: number;
  tags: string[];
  comment: string;
  allowPublic: boolean;
}

interface TryoutReviewCardProps {
  attemptId: string;
  packageTitle: string;
  packageType?: string;
  totalScore?: number;
  maxTotal?: number;
  isPassed?: boolean;
  initialReview: ExistingTryoutReview | null;
  hasRecentReviewElsewhere: boolean;
  autoOpenPopup?: boolean;
}

const POPUP_COOLDOWN_KEY = "cpnsbisa_review_popup_shown_at_v1";
const SEVEN_DAYS_MS = 7 * 24 * 60 * 60 * 1000;

const PACKAGE_TYPE_LABEL: Record<string, string> = {
  SKD: "Tryout SKD",
  MINI_DRILL: "Mini Drill",
  SKB: "Latihan SKB",
};

const RATING_LABELS: Record<number, string> = {
  1: "Perlu banyak perbaikan",
  2: "Kurang nyaman",
  3: "Cukup baik",
  4: "Bagus dan membantu",
  5: "Sangat bagus, mirip CAT BKN",
};

function StarSvg({ filled }: { filled: boolean }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      className={`w-6 h-6 transition-colors ${
        filled
          ? "text-amber-500 fill-amber-400"
          : "text-[#C7CEC9] dark:text-[#44544E] fill-transparent"
      }`}
      stroke="currentColor"
      strokeWidth={1.9}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
    </svg>
  );
}

export function TryoutReviewCard({
  attemptId,
  packageTitle,
  packageType,
  totalScore,
  maxTotal,
  isPassed,
  initialReview,
  hasRecentReviewElsewhere,
  autoOpenPopup = false,
}: TryoutReviewCardProps) {
  const [savedReview, setSavedReview] = useState<ExistingTryoutReview | null>(initialReview);
  const [isExpanded, setIsExpanded] = useState<boolean>(
    !initialReview && !hasRecentReviewElsewhere
  );
  const [dismissed, setDismissed] = useState(false);
  const [popupOpen, setPopupOpen] = useState(false);

  const [rating, setRating] = useState<number>(initialReview?.rating ?? 0);
  const [ratingPopKey, setRatingPopKey] = useState<number>(0);
  const [hoverRating, setHoverRating] = useState<number>(0);
  const [selectedTags, setSelectedTags] = useState<string[]>(initialReview?.tags ?? []);
  const [comment, setComment] = useState<string>(initialReview?.comment ?? "");
  const [allowPublic, setAllowPublic] = useState<boolean>(initialReview?.allowPublic ?? true);
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [justSaved, setJustSaved] = useState(false);

  // Auto-open review popup smoothly 2s after finishing Tryout / Mini Drill / SKB (max 1x / 7 days)
  useEffect(() => {
    if (!autoOpenPopup || savedReview || hasRecentReviewElsewhere) return;

    try {
      const lastShownRaw = window.localStorage.getItem(POPUP_COOLDOWN_KEY);
      if (lastShownRaw) {
        const lastShown = Number(lastShownRaw);
        if (Number.isFinite(lastShown) && Date.now() - lastShown < SEVEN_DAYS_MS) {
          return;
        }
      }
    } catch {
      // Ignore storage access restrictions
    }

    const timer = window.setTimeout(() => {
      setPopupOpen(true);
      try {
        window.localStorage.setItem(POPUP_COOLDOWN_KEY, String(Date.now()));
      } catch {
        // Ignore storage quota errors
      }
      // Clean ?justFinished=1 from URL so page refresh does not re-trigger popup
      try {
        const url = new URL(window.location.href);
        if (url.searchParams.has("justFinished")) {
          url.searchParams.delete("justFinished");
          window.history.replaceState(null, "", url.toString());
        }
      } catch {
        // Ignore history API errors
      }
    }, 2000);

    return () => window.clearTimeout(timer);
  }, [autoOpenPopup, savedReview, hasRecentReviewElsewhere]);

  // Escape key & body scroll lock while modal is open
  useEffect(() => {
    if (!popupOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setPopupOpen(false);
        setIsExpanded(true);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [popupOpen]);

  const toggleTag = (tagId: string) => {
    setSelectedTags((prev) =>
      prev.includes(tagId) ? prev.filter((id) => id !== tagId) : [...prev, tagId]
    );
  };

  const closePopupLater = () => {
    setPopupOpen(false);
    setIsExpanded(true);
    try {
      window.localStorage.setItem(POPUP_COOLDOWN_KEY, String(Date.now()));
    } catch {
      // Ignore storage errors
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (rating < 1 || rating > 5) {
      setErrorMsg("Pilih rating 1 sampai 5 bintang terlebih dahulu.");
      return;
    }

    setSubmitting(true);
    setErrorMsg(null);
    setJustSaved(false);

    try {
      const res = await fetch("/api/reviews", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          attemptId,
          rating,
          tags: selectedTags,
          comment: comment.trim(),
          allowPublic,
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setErrorMsg(data.error || "Gagal menyimpan ulasan.");
      } else {
        setSavedReview({
          id: data.review.id,
          rating: data.review.rating,
          tags: data.review.tags,
          comment: data.review.comment,
          allowPublic: data.review.allowPublic,
        });
        setJustSaved(true);
        setIsExpanded(false);
        setPopupOpen(false);
        try {
          window.localStorage.setItem(POPUP_COOLDOWN_KEY, String(Date.now()));
        } catch {
          // Ignore storage errors
        }
      }
    } catch {
      setErrorMsg("Koneksi terputus saat mengirim ulasan. Coba lagi.");
    } finally {
      setSubmitting(false);
    }
  };

  const displayRating = hoverRating || rating;
  const typeLabel = (packageType && PACKAGE_TYPE_LABEL[packageType]) || "Simulasi CAT";

  const renderFormBody = (idPrefix: string, inModal: boolean) => (
    <form onSubmit={handleSubmit} className="space-y-4">
      {/* Star Rating Row */}
      <div className="space-y-1.5">
        <p className="text-xs font-bold text-[#24322D] dark:text-[#D8E2DD]">
          1. Rating keseluruhan (wajib)
        </p>
        <div className="flex flex-wrap items-center gap-1.5">
          {[1, 2, 3, 4, 5].map((star) => {
            const filled = star <= displayRating;
            const shouldPop = ratingPopKey > 0 && star <= rating;
            return (
              <button
                key={star}
                type="button"
                onClick={() => {
                  setRating(star);
                  setRatingPopKey((k) => k + 1);
                }}
                onMouseEnter={() => setHoverRating(star)}
                onMouseLeave={() => setHoverRating(0)}
                aria-label={`Beri rating ${star} dari 5 bintang`}
                aria-pressed={rating === star}
                className={`inline-flex items-center justify-center min-w-[44px] min-h-[44px] rounded-xl border transition-[transform,border-color,background-color] hover:-translate-y-0.5 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#117560] dark:focus-visible:ring-[#5EEAD4] ${
                  filled
                    ? "border-amber-400/70 bg-amber-50/70 dark:bg-amber-950/30"
                    : "border-[#E5E3DB] dark:border-[#25302C] bg-[#FAF9F5] dark:bg-[#0C100F] hover:border-amber-400"
                }`}
              >
                <span
                  key={shouldPop ? `pop-${ratingPopKey}-${star}` : `idle-${star}`}
                  className={shouldPop ? "cpns-star-pop inline-flex" : "inline-flex"}
                  style={shouldPop ? { animationDelay: `${(star - 1) * 45}ms` } : undefined}
                >
                  <StarSvg filled={filled} />
                </span>
              </button>
            );
          })}
          <span className="ml-1.5 text-xs sm:text-sm font-bold text-[#101A17] dark:text-[#F2F7F4]">
            {displayRating > 0
              ? `${displayRating}/5 (${RATING_LABELS[displayRating]})`
              : "Pilih jumlah bintang"}
          </span>
        </div>
      </div>

      {/* Quick Feedback Tags */}
      <div className="space-y-2">
        <p className="text-xs font-bold text-[#24322D] dark:text-[#D8E2DD]">
          2. Hal yang paling terasa (pilih cepat, boleh lebih dari satu)
        </p>
        <div className="flex flex-wrap gap-2">
          {REVIEW_TAG_OPTIONS.map((tag) => {
            const active = selectedTags.includes(tag.id);
            const activeClasses =
              tag.tone === "issue"
                ? "bg-[#FEE2E2] dark:bg-red-950/60 border-[#B91C1C] text-[#B91C1C] dark:text-[#F87171]"
                : "bg-[#117560] border-[#117560] text-white dark:bg-[#5EEAD4] dark:border-[#5EEAD4] dark:text-[#0C100F]";
            return (
              <button
                key={tag.id}
                type="button"
                onClick={() => toggleTag(tag.id)}
                aria-pressed={active}
                className={`inline-flex items-center justify-center min-h-[44px] px-3.5 rounded-lg border text-xs font-bold transition-colors ${
                  active
                    ? activeClasses
                    : "bg-[#FAF9F5] dark:bg-[#1B2320] border-[#E5E3DB] dark:border-[#25302C] text-[#101A17] dark:text-[#D8E2DD] hover:border-[#117560] dark:hover:border-[#5EEAD4]"
                }`}
              >
                {tag.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Short Optional Comment */}
      <div className="space-y-1.5">
        <div className="flex items-center justify-between gap-2">
          <label
            htmlFor={`${idPrefix}-comment`}
            className="text-xs font-bold text-[#24322D] dark:text-[#D8E2DD]"
          >
            3. Kesan, saran, atau request fitur (opsional)
          </label>
          <span className="text-[11px] font-semibold text-[#525E59] dark:text-[#9FB2AA] tabular-nums">
            {comment.length}/400
          </span>
        </div>
        <textarea
          id={`${idPrefix}-comment`}
          rows={2}
          maxLength={400}
          value={comment}
          onChange={(e) => setComment(e.target.value)}
          placeholder="Contoh: Soal figural dan pembahasannya jelas banget, tolong tambah paket SKB Analis Kebijakan."
          className="w-full rounded-xl border border-[#7B8C84] dark:border-[#62786F] bg-[#FAF9F5] dark:bg-[#0C100F] px-3.5 py-2.5 text-sm text-[#101A17] dark:text-[#F2F7F4] placeholder:text-[#525E59] dark:placeholder:text-[#9FB2AA] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#117560] dark:focus-visible:ring-[#5EEAD4]"
        />
      </div>

      {/* Consent + Submit */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-1">
        <label className="inline-flex items-center gap-2.5 min-h-[44px] cursor-pointer text-xs text-[#24322D] dark:text-[#D8E2DD]">
          <input
            type="checkbox"
            checked={allowPublic}
            onChange={(e) => setAllowPublic(e.target.checked)}
            className="w-4 h-4 rounded border-[#7B8C84] accent-[#117560] dark:accent-[#5EEAD4] shrink-0"
          />
          <span>Boleh tampilkan ulasan saya di Beranda (nama otomatis disingkat)</span>
        </label>

        <div className="flex items-center gap-2 shrink-0">
          {inModal && (
            <button
              type="button"
              onClick={closePopupLater}
              className="inline-flex items-center justify-center min-h-[44px] px-3.5 rounded-xl border border-[#E5E3DB] dark:border-[#25302C] bg-[#FAF9F5] dark:bg-[#1B2320] text-xs font-semibold text-[#3B4A45] dark:text-[#C7D4CE] hover:border-[#117560] transition-colors"
            >
              Nanti saja
            </button>
          )}
          <button
            type="submit"
            disabled={submitting || rating < 1}
            className="flex-1 sm:flex-initial inline-flex items-center justify-center min-h-[44px] px-5 rounded-xl bg-[#117560] hover:bg-[#0D5D4C] dark:bg-[#5EEAD4] dark:hover:bg-[#34D8C1] disabled:bg-[#D5E2DD] dark:disabled:bg-[#1E2C28] disabled:text-[#3A4D46] dark:disabled:text-[#93A8A0] disabled:cursor-not-allowed text-white dark:text-[#0C100F] text-sm font-bold transition-colors shrink-0"
          >
            {submitting ? "Mengirim..." : savedReview ? "Simpan Perubahan" : "Kirim Ulasan"}
          </button>
        </div>
      </div>

      {errorMsg && (
        <p role="alert" className="text-xs font-bold text-[#B91C1C] dark:text-[#F87171]">
          {errorMsg}
        </p>
      )}
    </form>
  );

  const popupModal = popupOpen && !savedReview && (
    <div
      className="fixed inset-0 z-[70] flex items-end sm:items-center justify-center p-3 sm:p-5"
      role="dialog"
      aria-modal="true"
      aria-labelledby="tryout-review-popup-title"
    >
      <div
        aria-hidden="true"
        onClick={closePopupLater}
        className="fixed inset-0 bg-[#0C100F]/60"
      />
      <div className="relative z-10 w-full max-w-xl max-h-[90dvh] overflow-y-auto rounded-2xl bg-white dark:bg-[#131917] border border-[#E5E3DB] dark:border-[#25302C] shadow-2xl p-5 sm:p-6 space-y-4 cpns-panel-enter">
        <div className="flex items-start justify-between gap-3">
          <div className="space-y-1 min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center px-2.5 py-0.5 rounded-md bg-[#EBF3EF] dark:bg-[#172420] text-[#0F6855] dark:text-[#5EEAD4] text-[11px] font-extrabold">
                KUESIONER 10 DETIK
              </span>
              {typeof totalScore === "number" && typeof maxTotal === "number" && maxTotal > 0 && (
                <span
                  className={`inline-flex items-center px-2.5 py-0.5 rounded-md text-[11px] font-bold tabular-nums ${
                    isPassed
                      ? "bg-[#DCFCE7] dark:bg-green-950/60 text-[#15803D] dark:text-[#4ADE80]"
                      : "bg-[#F3F2EC] dark:bg-[#1B2320] text-[#3B4A45] dark:text-[#C7D4CE]"
                  }`}
                >
                  {typeLabel} selesai • Skor {totalScore}/{maxTotal}
                </span>
              )}
            </div>
            <h2
              id="tryout-review-popup-title"
              className="font-editorial text-lg sm:text-xl font-bold text-[#101A17] dark:text-[#F2F7F4] leading-snug"
            >
              Gimana pengalamanmu di {packageTitle}?
            </h2>
            <p className="text-xs text-[#525E59] dark:text-[#9FB2AA] leading-relaxed">
              Bantu tim CPNSbisa! menilai kualitas soal dan tampilan CAT. Cukup 10 detik (opsional).
            </p>
          </div>
          <button
            type="button"
            onClick={closePopupLater}
            aria-label="Tutup pop-up ulasan"
            className="min-h-[44px] min-w-[44px] -mr-2 -mt-2 inline-flex items-center justify-center rounded-xl text-[#525E59] dark:text-[#9FB2AA] hover:bg-[#F3F2EC] dark:hover:bg-[#1B2320] transition-colors shrink-0"
          >
            <IconClose className="w-5 h-5" />
          </button>
        </div>

        {renderFormBody("tryout-review-modal", true)}
      </div>
    </div>
  );

  if (dismissed && !savedReview) {
    return (
      <>
        {popupModal}
        <section className="bg-white dark:bg-[#131917] border border-[#E5E3DB] dark:border-[#25302C] shadow-[var(--shadow-border)] rounded-2xl px-5 py-3.5 flex flex-wrap items-center justify-between gap-3">
          <p className="text-xs sm:text-sm text-[#3B4A45] dark:text-[#9FB2AA]">
            Punya masukan soal atau tampilan CAT untuk paket ini?
          </p>
          <button
            type="button"
            onClick={() => {
              setDismissed(false);
              setIsExpanded(true);
            }}
            className="inline-flex items-center justify-center min-h-[44px] px-4 rounded-lg border border-[#E5E3DB] dark:border-[#25302C] bg-[#FAF9F5] dark:bg-[#1B2320] text-xs font-bold text-[#117560] dark:text-[#5EEAD4] hover:border-[#117560] dark:hover:border-[#5EEAD4] transition-colors"
          >
            Beri Ulasan Singkat
          </button>
        </section>
      </>
    );
  }

  if (savedReview && !isExpanded) {
    return (
      <section
        role="status"
        className="bg-[#F0FDF4] dark:bg-green-950/25 border border-green-300 dark:border-green-800/70 rounded-2xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
      >
        <div className="space-y-1">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center px-2.5 py-0.5 rounded-md bg-[#15803D] text-white text-[11px] font-extrabold">
              ULASAN TERKIRIM
            </span>
            <span className="text-sm font-extrabold text-[#101A17] dark:text-[#F2F7F4] tabular-nums">
              {savedReview.rating}/5 Bintang
            </span>
          </div>
          <p className="text-xs sm:text-sm text-[#24322D] dark:text-[#D8E2DD] leading-relaxed">
            {justSaved
              ? "Terima kasih! Masukan kamu langsung tercatat untuk evaluasi kualitas soal CPNSbisa."
              : "Kamu sudah mengisi kuesioner ulasan untuk percobaan tryout ini."}
          </p>
          {savedReview.comment && (
            <p className="text-xs text-[#3B4A45] dark:text-[#9FB2AA] italic">
              &ldquo;{savedReview.comment}&rdquo;
            </p>
          )}
        </div>
        <button
          type="button"
          onClick={() => setIsExpanded(true)}
          className="inline-flex items-center justify-center min-h-[44px] px-4 rounded-lg border border-green-400/70 dark:border-green-700 bg-white dark:bg-[#131917] text-xs font-bold text-[#15803D] dark:text-[#4ADE80] hover:border-[#15803D] transition-colors shrink-0 self-start sm:self-auto"
        >
          Ubah Ulasan
        </button>
      </section>
    );
  }

  if (!isExpanded && hasRecentReviewElsewhere) {
    return (
      <section className="bg-white dark:bg-[#131917] border border-[#E5E3DB] dark:border-[#25302C] shadow-[var(--shadow-border)] rounded-2xl px-5 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h3 className="text-sm font-extrabold text-[#101A17] dark:text-[#F2F7F4]">
            Kuesioner Kualitas Tryout (Opsional)
          </h3>
          <p className="text-xs text-[#3B4A45] dark:text-[#9FB2AA] mt-0.5">
            Kamu sudah memberi ulasan minggu ini. Tetap ingin menilai paket {packageTitle}?
          </p>
        </div>
        <button
          type="button"
          onClick={() => setIsExpanded(true)}
          className="inline-flex items-center justify-center min-h-[44px] px-4 rounded-lg border border-[#E5E3DB] dark:border-[#25302C] bg-[#FAF9F5] dark:bg-[#1B2320] text-xs font-bold text-[#117560] dark:text-[#5EEAD4] hover:border-[#117560] dark:hover:border-[#5EEAD4] transition-colors shrink-0 self-start sm:self-auto"
        >
          Isi Kuesioner (10 Detik)
        </button>
      </section>
    );
  }

  return (
    <>
      {popupModal}
      <section
        aria-labelledby="tryout-review-heading"
        className="bg-white dark:bg-[#131917] border border-[#E5E3DB] dark:border-[#25302C] shadow-[var(--shadow-border)] rounded-2xl p-5 sm:p-6 space-y-4"
      >
        <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center px-2.5 py-0.5 rounded-md bg-[#EBF3EF] dark:bg-[#172420] text-[#117560] dark:text-[#5EEAD4] text-[11px] font-extrabold">
                KUESIONER 10 DETIK
              </span>
              <span className="text-xs font-semibold text-[#3B4A45] dark:text-[#9FB2AA]">
                Opsional
              </span>
            </div>
            <h3
              id="tryout-review-heading"
              className="text-base font-extrabold text-[#101A17] dark:text-[#F2F7F4] mt-1.5"
            >
              Bagaimana kualitas soal &amp; pengalaman CAT di paket ini?
            </h3>
            <p className="text-xs text-[#3B4A45] dark:text-[#9FB2AA] mt-0.5">
              Ulasan peserta membantu kami memperbaiki soal, pembahasan, dan tampilan ujian.
            </p>
          </div>

          <button
            type="button"
            onClick={() => {
              if (savedReview) {
                setIsExpanded(false);
              } else {
                setDismissed(true);
              }
            }}
            className="inline-flex items-center justify-center min-h-[44px] px-3 rounded-lg text-xs font-semibold text-[#3B4A45] dark:text-[#9FB2AA] hover:text-[#101A17] dark:hover:text-[#F2F7F4] transition-colors shrink-0 self-start"
          >
            {savedReview ? "Batal" : "Nanti saja"}
          </button>
        </div>

        {renderFormBody("tryout-review-inline", false)}
      </section>
    </>
  );
}
