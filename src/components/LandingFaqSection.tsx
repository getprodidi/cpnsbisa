"use client";

import React, { useState } from "react";
import type { LandingFaqItem } from "@/lib/landing-faq";

export function LandingFaqSection({ items }: { items: LandingFaqItem[] }) {
  const [openId, setOpenId] = useState<string | null>(items[0]?.id ?? null);

  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="scroll-mt-10 px-4 sm:px-8 lg:px-12 2xl:px-16 py-10 sm:py-14 xl:py-16"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
        {/* Left editorial header */}
        <div className="lg:col-span-4 lg:sticky lg:top-24 space-y-3">
          <p className="text-xs font-semibold text-[#0F6855] dark:text-[#6EE0CC]">
            Pertanyaan yang sering diajukan
          </p>
          <h2
            id="faq-heading"
            className="font-editorial text-2xl sm:text-3xl font-bold tracking-[-0.015em] leading-[1.18] text-[#101A17] dark:text-[#F2F7F4]"
          >
            Hal yang sering ditanyakan sebelum mulai latihan
          </h2>
          <p className="text-[15px] text-[#3B4A45] dark:text-[#9FB2AA] leading-[1.75]">
            Jawaban singkat soal biaya, privasi kamera Mode Ketat BKN, jadwal penambahan bank soal,
            dan cara kerja ranking di CPNSbisa!.
          </p>
          <p className="text-xs text-[#525E59] dark:text-[#9FB2AA] pt-1 leading-relaxed">
            Punya pertanyaan lain? Klik tombol{" "}
            <strong className="text-[#101A17] dark:text-[#F2F7F4]">Contact Us</strong> di pojok
            kanan bawah.
          </p>
        </div>

        {/* Right hairline-divided editorial accordion (adapted from HyperUI Divided FAQ, MIT) */}
        <div className="lg:col-span-8 border-y border-[#E5E3DB] dark:border-[#25302C] divide-y divide-[#E5E3DB] dark:divide-[#25302C]">
          {items.map((item) => {
            const isOpen = openId === item.id;
            const buttonId = `faq-btn-${item.id}`;
            const panelId = `faq-panel-${item.id}`;

            return (
              <div
                key={item.id}
                className={`transition-colors ${
                  isOpen
                    ? "bg-[#FAF9F5]/80 dark:bg-[#131917]/70 -mx-3 px-3 rounded-xl border-l-2 border-[#117560] dark:border-[#5EEAD4]"
                    : ""
                }`}
              >
                <h3 className="m-0">
                  <button
                    id={buttonId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpenId(isOpen ? null : item.id)}
                    className="group w-full min-h-[58px] py-4 sm:py-5 text-left flex items-center justify-between gap-4"
                  >
                    <span
                      className={`text-[15.5px] sm:text-[17px] font-bold leading-snug transition-colors ${
                        isOpen
                          ? "text-[#0F6855] dark:text-[#6EE0CC]"
                          : "text-[#101A17] dark:text-[#F2F7F4] group-hover:text-[#0F6855] dark:group-hover:text-[#6EE0CC]"
                      }`}
                    >
                      {item.question}
                    </span>
                    <svg
                      aria-hidden="true"
                      viewBox="0 0 20 20"
                      className={`w-5 h-5 shrink-0 transition-transform duration-200 ${
                        isOpen
                          ? "rotate-180 text-[#0F6855] dark:text-[#6EE0CC]"
                          : "text-[#525E59] dark:text-[#9FB2AA] group-hover:text-[#0F6855] dark:group-hover:text-[#6EE0CC]"
                      }`}
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M5 7.5L10 12.5L15 7.5" />
                    </svg>
                  </button>
                </h3>
                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  aria-hidden={!isOpen}
                  className={`grid transition-[grid-template-rows,opacity] duration-200 ease-out ${
                    isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                  }`}
                >
                  <div className="overflow-hidden">
                    <div className="pb-5 pr-8 text-[15px] sm:text-[15.5px] text-[#24322D] dark:text-[#D8E2DD] leading-[1.8] max-w-[66ch]">
                      {item.answer}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
