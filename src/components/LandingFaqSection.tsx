"use client";

import React, { useState } from "react";
import type { LandingFaqItem } from "@/lib/landing-faq";

export function LandingFaqSection({ items }: { items: LandingFaqItem[] }) {
  const [openId, setOpenId] = useState<string | null>(items[0]?.id ?? null);

  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="scroll-mt-10 px-4 sm:px-8 lg:px-12 2xl:px-16 pb-10 sm:pb-14 xl:pb-16"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
        {/* Left editorial header */}
        <div className="lg:col-span-4 lg:sticky lg:top-24 space-y-3">
          <p className="text-xs font-bold text-[#3445C2] dark:text-[#93B4FF]">
            Pertanyaan yang sering diajukan
          </p>
          <h2
            id="faq-heading"
            className="text-2xl sm:text-3xl font-extrabold tracking-tight leading-tight text-[#111318] dark:text-white"
          >
            Hal yang sering ditanyakan sebelum mulai latihan
          </h2>
          <p className="text-sm text-[#475569] dark:text-[#94A3B8] leading-relaxed">
            Jawaban singkat soal biaya, privasi kamera Mode Ketat BKN, jadwal penambahan bank soal,
            dan cara kerja ranking di CPNSbisa!.
          </p>
          <p className="text-xs text-[#475569] dark:text-[#94A3B8] pt-1 leading-relaxed">
            Punya pertanyaan lain? Klik tombol <strong className="text-[#111318] dark:text-white">Contact Us</strong> di pojok kanan bawah.
          </p>
        </div>

        {/* Right accessible accordion */}
        <div className="lg:col-span-8 space-y-3">
          {items.map((item) => {
            const isOpen = openId === item.id;
            const buttonId = `faq-btn-${item.id}`;
            const panelId = `faq-panel-${item.id}`;

            return (
              <div
                key={item.id}
                className={`rounded-2xl border bg-white dark:bg-[#111827] transition-colors ${
                  isOpen
                    ? "border-[#3445C2] dark:border-[#60A5FA]"
                    : "border-[#DCE4F0] dark:border-[#263348] hover:border-[#94A3B8] dark:hover:border-[#475569]"
                }`}
              >
                <h3 className="m-0">
                  <button
                    id={buttonId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpenId(isOpen ? null : item.id)}
                    className="w-full min-h-[56px] px-5 py-4 text-left flex items-center justify-between gap-4 rounded-2xl"
                  >
                    <span className="text-sm sm:text-base font-bold text-[#111318] dark:text-white leading-snug">
                      {item.question}
                    </span>
                    <span
                      aria-hidden="true"
                      className={`w-8 h-8 rounded-full inline-flex items-center justify-center shrink-0 transition-colors ${
                        isOpen
                          ? "bg-[#121728] dark:bg-[#D9FA4D] text-white dark:text-[#111318]"
                          : "bg-[#F2F4FC] dark:bg-[#1E293B] text-[#3445C2] dark:text-[#93B4FF]"
                      }`}
                    >
                      <svg
                        viewBox="0 0 20 20"
                        className="w-4 h-4"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.2"
                        strokeLinecap="round"
                      >
                        <path d="M5 10h10" />
                        {!isOpen && <path d="M10 5v10" />}
                      </svg>
                    </span>
                  </button>
                </h3>
                {isOpen && (
                  <div
                    id={panelId}
                    role="region"
                    aria-labelledby={buttonId}
                    className="px-5 pb-5 pt-0.5 text-sm text-[#334155] dark:text-[#CBD5E1] leading-relaxed"
                  >
                    {item.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
