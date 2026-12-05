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
          <p className="text-xs font-bold text-[#117560] dark:text-[#5EEAD4]">
            Pertanyaan yang sering diajukan
          </p>
          <h2
            id="faq-heading"
            className="text-2xl sm:text-3xl font-extrabold tracking-tight leading-tight text-[#0d1f1b] dark:text-white"
          >
            Hal yang sering ditanyakan sebelum mulai latihan
          </h2>
          <p className="text-sm text-[#49605a] dark:text-[#95ADA5] leading-relaxed">
            Jawaban singkat soal biaya, privasi kamera Mode Ketat BKN, jadwal penambahan bank soal,
            dan cara kerja ranking di CPNSbisa!.
          </p>
          <p className="text-xs text-[#49605a] dark:text-[#95ADA5] pt-1 leading-relaxed">
            Punya pertanyaan lain? Klik tombol <strong className="text-[#0d1f1b] dark:text-white">Contact Us</strong> di pojok kanan bawah.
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
                className={`rounded-2xl border bg-white dark:bg-[#101b18] transition-colors ${
                  isOpen
                    ? "border-[#117560] dark:border-[#5EEAD4]"
                    : "border-[#DDE6E0] dark:border-[#223630] hover:border-[#95ADA5] dark:hover:border-[#49605a]"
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
                    <span className="text-sm sm:text-base font-bold text-[#0d1f1b] dark:text-white leading-snug">
                      {item.question}
                    </span>
                    <span
                      aria-hidden="true"
                      className={`w-8 h-8 rounded-full inline-flex items-center justify-center shrink-0 transition-colors ${
                        isOpen
                          ? "bg-[#0a1f1b] dark:bg-[#5EEAD4] text-white dark:text-[#0d1f1b]"
                          : "bg-[#E6F4F0] dark:bg-[#182723] text-[#117560] dark:text-[#5EEAD4]"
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
                    className="px-5 pb-5 pt-0.5 text-sm text-[#2d423c] dark:text-[#C3D2C8] leading-relaxed"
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
