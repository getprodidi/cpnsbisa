"use client";

import React from "react";
import dynamic from "next/dynamic";
import { canRenderVisualOptions, resolveOptionCell, resolveQuestionVisual } from "@/lib/figural/registry";
import { CellSpec } from "@/lib/figural/types";

const FiguralDiagramSvg = dynamic(
  () => import("./FiguralSvgRenderer").then((m) => m.FiguralDiagramSvg),
  {
    loading: () => (
      <div className="h-[140px] w-[260px] max-w-full rounded-xl bg-[#F3F2EC] animate-pulse" aria-hidden="true" />
    ),
  }
);

const FiguralOptionSvg = dynamic(
  () => import("./FiguralSvgRenderer").then((m) => m.FiguralOptionSvg),
  {
    loading: () => (
      <div className="h-[64px] w-[64px] rounded-lg bg-[#F3F2EC] animate-pulse" aria-hidden="true" />
    ),
  }
);

export { canRenderVisualOptions, resolveOptionCell, resolveQuestionVisual };

interface QuestionStemProps {
  content: string;
  textClassName?: string;
}

const VISUAL_MARKER_RE = /\[VISUAL:(\/soal-visuals\/[a-zA-Z0-9._-]+\.(?:webp|png|jpg))\]/;

export function extractVisualImagePath(content: string): { cleanText: string; imageSrc: string | null } {
  const m = content.match(VISUAL_MARKER_RE);
  if (!m) return { cleanText: content, imageSrc: null };
  const cleanText = content.replace(VISUAL_MARKER_RE, "").replace(/\n{3,}/g, "\n\n").trim();
  return { cleanText, imageSrc: m[1] };
}

/**
 * Renders question prompt text plus crisp CAT BKN vector SVG diagram
 * or extracted Figural/Spasial visual image whenever applicable.
 */
export const QuestionStem: React.FC<QuestionStemProps> = ({
  content,
  textClassName = "text-base leading-relaxed font-medium text-[#0D1F1B] dark:text-slate-100 whitespace-pre-line",
}) => {
  const { cleanText, imageSrc } = extractVisualImagePath(content);
  const entry = imageSrc ? null : resolveQuestionVisual(cleanText);
  const promptText = entry?.cleanPrompt ?? cleanText;

  const isWideVisual =
    entry &&
    (entry.diagram.type === "barChart" ||
      entry.diagram.type === "lineChart" ||
      entry.diagram.type === "pieChart" ||
      entry.diagram.type === "dataTable" ||
      entry.diagram.type === "compareTable" ||
      entry.diagram.type === "seriesTiles");

  return (
    <div className="space-y-3">
      <p className={textClassName}>{promptText}</p>
      {imageSrc && (
        <div className="flex justify-center">
          <div className="inline-flex max-w-full items-center justify-center rounded-[20px] border-2 border-[#C3D2C8] dark:border-slate-500 bg-white p-3 shadow-sm overflow-x-auto">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={imageSrc}
              width={640}
              height={360}
              alt="Diagram visual soal figural dan spasial"
              loading="lazy"
              className="max-w-full h-auto max-h-[460px] object-contain select-none rounded-lg outline outline-1 -outline-offset-1 outline-black/10 dark:outline-white/10"
            />
          </div>
        </div>
      )}
      {entry && entry.diagram.type !== "none" && (
        <div className="flex justify-center">
          <div
            className={`${
              isWideVisual ? "flex w-full max-w-[540px]" : "inline-flex max-w-full"
            } items-center justify-center rounded-2xl border-2 border-[#C3D2C8] dark:border-slate-500 bg-white px-4 py-3.5 shadow-sm overflow-x-auto`}
          >
            <FiguralDiagramSvg spec={entry.diagram} />
          </div>
        </div>
      )}
    </div>
  );
};

interface VisualOptionContentProps {
  cell: CellSpec;
  label: string;
  caption?: string;
  badge?: React.ReactNode;
  selected?: boolean;
  tone?: "default" | "selected" | "correct" | "wrong";
}

/**
 * Inner visual content for a CAT BKN square SVG option card (A-E).
 */
export const VisualOptionContent: React.FC<VisualOptionContentProps> = ({
  cell,
  label,
  caption,
  badge,
  tone = "default",
}) => {
  const badgeCls =
    tone === "correct"
      ? "bg-[#15803D] text-white"
      : tone === "wrong"
        ? "bg-[#B91C1C] text-white"
        : tone === "selected"
          ? "bg-[#117560] text-white"
          : "bg-[#EDF2EF] text-[#0D1F1B] border border-[#C3D2C8]";

  return (
    <div className="flex flex-col items-center justify-between gap-2 w-full">
      <div className="w-full rounded-xl bg-white border border-[#DDE6E0] p-2 flex items-center justify-center min-h-[76px]">
        <FiguralOptionSvg cell={cell} />
      </div>
      <div className="flex flex-col items-center gap-1 w-full">
        <div className="flex items-center justify-center gap-1.5 flex-wrap">
          <span
            className={`w-6 h-6 rounded-md inline-flex items-center justify-center text-xs font-extrabold ${badgeCls}`}
          >
            {label}
          </span>
          {badge}
        </div>
        {caption && (
          <span className="text-[11px] font-semibold leading-tight text-center text-[#2d423c] dark:text-slate-200 line-clamp-2">
            {caption}
          </span>
        )}
      </div>
    </div>
  );
};
