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
            <span className="inline-flex items-center px-3 py-1 rounded-full bg-[#DCFCE7] dark:bg-green-950/60 text-[#15803D] dark:text-[#4ADE80] text-xs font-extrabold">
              Ulasan Peserta Tryout Terverifikasi
            </span>
            <h2
              id="testimonials-heading"
              className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#111318] dark:text-white"
            >
              Kata Pejuang yang Sudah Selesai Simulasi CAT
            </h2>
            <p className="text-sm text-[#475569] dark:text-[#94A3B8] leading-relaxed">
              Setiap ulasan di bawah hanya bisa dikirim oleh peserta yang benar-benar telah menyelesaikan sesi tryout di CPNSbisa.
            </p>
          </div>

          {totalReviewCount > 0 && (
            <div className="inline-flex items-center gap-3 px-4 py-3 rounded-2xl border border-[#E5E9F8] dark:border-[#263348] bg-[#F8FAFC] dark:bg-[#111827] shrink-0 self-start md:self-auto">
              <div className="text-2xl font-extrabold tabular-nums text-[#0F172A] dark:text-white leading-none">
                {averageRating.toFixed(1)}
                <span className="text-xs font-semibold text-[#64748B]">/5</span>
              </div>
              <div className="space-y-0.5">
                <div className="flex items-center gap-0.5" aria-label={`Rata-rata ${averageRating.toFixed(1)} dari 5 bintang`}>
                  {[1, 2, 3, 4, 5].map((s) => (
                    <SmallStarSvg key={s} filled={s <= Math.round(averageRating)} />
                  ))}
                </div>
                <p className="text-[11px] font-semibold text-[#475569] dark:text-[#94A3B8] tabular-nums">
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
              className="rounded-2xl border border-[#E5E9F8] dark:border-[#263348] bg-white dark:bg-[#111827] p-5 flex flex-col justify-between gap-4"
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
                  <span className="text-[11px] font-semibold text-[#64748B] tabular-nums">
                    {item.dateLabel}
                  </span>
                </div>

                <p className="text-sm text-[#1E293B] dark:text-slate-100 leading-relaxed">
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
                          className="px-2.5 py-0.5 rounded-md bg-[#F4F7FB] dark:bg-[#1E293B] text-[11px] font-bold text-[#3445C2] dark:text-[#93B4FF]"
                        >
                          {meta.label}
                        </span>
                      );
                    })}
                  </div>
                )}
              </div>

              <div className="pt-3 border-t border-[#E5E9F8] dark:border-[#263348] flex items-center justify-between gap-2">
                <div className="min-w-0">
                  <p className="text-xs font-extrabold text-[#0F172A] dark:text-white truncate">
                    {item.displayName}
                  </p>
                  <p className="text-[11px] text-[#475569] dark:text-[#94A3B8] truncate">
                    {item.targetInstansi ? `Target ${item.targetInstansi}` : item.packageTitle}
                  </p>
                </div>
                {item.isPassed && (
                  <span className="px-2 py-0.5 rounded-md bg-[#DCFCE7] dark:bg-green-950/60 text-[#15803D] dark:text-[#4ADE80] text-[10px] font-extrabold shrink-0">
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
