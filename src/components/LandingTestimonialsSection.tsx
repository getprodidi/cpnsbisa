import React from "react";
import { REVIEW_TAG_MAP } from "@/lib/tryout-review";

export interface PublicTestimonialItem {
  id: string;
  displayName: string;
  targetInstansi: string | null;
  packageTitle: string;
  isPassed: boolean;
  rating: number;
  tags: string[];
  comment: string;
  dateLabel: string;
}

interface LandingTestimonialsSectionProps {
  items: PublicTestimonialItem[];
  totalReviewCount: number;
  averageRating: number;
}

function SmallStarSvg({ filled }: { filled: boolean }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      className={`w-4 h-4 ${
        filled
          ? "text-amber-500 fill-amber-400"
          : "text-slate-300 dark:text-slate-600 fill-transparent"
      }`}
      stroke="currentColor"
      strokeWidth={1.8}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
    </svg>
  );
}

export function LandingTestimonialsSection({
  items,
  totalReviewCount,
  averageRating,
}: LandingTestimonialsSectionProps) {
  if (items.length === 0) return null;

  return (
    <section
      aria-labelledby="testimonials-heading"
      className="px-4 sm:px-8 lg:px-12 2xl:px-16 py-10 sm:py-14"
    >
      <div className="space-y-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-2 max-w-2xl">
            <p className="text-xs font-semibold text-[#0F6855] dark:text-[#6EE0CC]">
              Ulasan peserta tryout terverifikasi
            </p>
            <h2
              id="testimonials-heading"
              className="font-editorial text-2xl sm:text-3xl font-bold tracking-[-0.015em] text-[#101A17] dark:text-[#F2F7F4]"
            >
              Kata Pejuang yang Sudah Selesai Simulasi CAT
            </h2>
            <p className="text-[15px] text-[#3B4A45] dark:text-[#9FB2AA] leading-[1.72]">
              Setiap ulasan di bawah hanya bisa dikirim oleh peserta yang benar-benar telah menyelesaikan sesi tryout di CPNSbisa.
            </p>
          </div>

          {totalReviewCount > 0 && (
            <div className="inline-flex items-center gap-3 px-4 py-3 rounded-2xl border border-[#E5E3DB] dark:border-[#25302C] bg-white dark:bg-[#131917] shrink-0 self-start md:self-auto">
              <div className="font-editorial text-2xl font-bold tabular-nums text-[#101A17] dark:text-[#F2F7F4] leading-none">
                {averageRating.toFixed(1)}
                <span className="font-sans text-xs font-semibold text-[#525E59] dark:text-[#9FB2AA]">/5</span>
              </div>
              <div className="space-y-0.5">
                <div className="flex items-center gap-0.5" aria-label={`Rata-rata ${averageRating.toFixed(1)} dari 5 bintang`}>
                  {[1, 2, 3, 4, 5].map((s) => (
                    <SmallStarSvg key={s} filled={s <= Math.round(averageRating)} />
                  ))}
                </div>
                <p className="text-[11px] font-semibold text-[#525E59] dark:text-[#9FB2AA] tabular-nums">
                  Dari {totalReviewCount.toLocaleString("id-ID")} ulasan peserta
                </p>
              </div>
            </div>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {items.map((item) => (
            <article
              key={item.id}
              className="rounded-2xl border border-[#E5E3DB] dark:border-[#25302C] bg-white dark:bg-[#131917] p-5 sm:p-6 flex flex-col justify-between gap-4"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <div
                    className="flex items-center gap-0.5"
                    aria-label={`Rating ${item.rating} dari 5 bintang`}
                  >
                    {[1, 2, 3, 4, 5].map((s) => (
                      <SmallStarSvg key={s} filled={s <= item.rating} />
                    ))}
                  </div>
                  <span className="text-[11px] font-semibold text-[#525E59] dark:text-[#9FB2AA] tabular-nums">
                    {item.dateLabel}
                  </span>
                </div>

                <p className="text-[15px] text-[#24322D] dark:text-[#D8E2DD] leading-[1.75]">
                  &ldquo;{item.comment}&rdquo;
                </p>

                {item.tags.length > 0 && (
                  <div className="flex flex-wrap gap-1.5">
                    {item.tags.slice(0, 3).map((tagId) => {
                      const meta = REVIEW_TAG_MAP.get(tagId);
                      if (!meta || meta.tone === "issue") return null;
                      return (
                        <span
                          key={tagId}
                          className="px-2.5 py-0.5 rounded-md bg-[#F3F2EC] dark:bg-[#1B2320] text-[11px] font-semibold text-[#24322D] dark:text-[#D8E2DD]"
                        >
                          {meta.label}
                        </span>
                      );
                    })}
                  </div>
                )}
              </div>

              <div className="pt-3 border-t border-[#E5E3DB] dark:border-[#25302C] flex items-center justify-between gap-2">
                <div className="min-w-0">
                  <p className="text-xs font-extrabold text-[#101A17] dark:text-[#F2F7F4] truncate">
                    {item.displayName}
                  </p>
                  <p className="text-[11px] text-[#525E59] dark:text-[#9FB2AA] truncate">
                    {item.targetInstansi ? `Target ${item.targetInstansi}` : item.packageTitle}
                  </p>
                </div>
                {item.isPassed && (
                  <span className="px-2 py-0.5 rounded-md bg-emerald-50 dark:bg-emerald-950/50 border border-emerald-200/80 dark:border-emerald-800/60 text-emerald-800 dark:text-emerald-300 text-[10px] font-bold shrink-0">
                    Lulus PG
                  </span>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
