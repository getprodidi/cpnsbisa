"use client";

import React, { useCallback, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { IconBookmark, IconChat, IconDownload, IconFlag, IconSearch } from "@/components/Icons";
import { AiQuestionHelper } from "@/components/AiQuestionHelper";
import { canRenderVisualOptions, QuestionStem, VisualOptionContent } from "@/components/FiguralDisplay";
import { VoteBurstIndicator } from "@/components/UiMoments";

export interface ReviewQuestionItem {
  id: string;
  orderNumber: number;
  subtestCode: string;
  topicName: string;
  sourceNote: string;
  content: string;
  explanation: string;
  selectedOptionId: string | null;
  bookmarked: boolean;
  bookmarkNote: string;
  options: Array<{
    id: string;
    label: string;
    content: string;
    scoreWeight: number;
  }>;
}

interface CommentItem {
  id: string;
  body: string;
  isPinned: boolean;
  createdAt: string;
  user: { id: string; name: string; role: string };
  upvoteCount: number;
  upvotedByMe: boolean;
  replies: Array<{
    id: string;
    body: string;
    createdAt: string;
    user: { id: string; name: string; role: string };
    upvoteCount: number;
    upvotedByMe: boolean;
  }>;
}

interface ReviewClientProps {
  attemptId: string;
  packageTitle: string;
  questions: ReviewQuestionItem[];
  initialIndex?: number;
}

export function ReviewClient({
  attemptId,
  packageTitle,
  questions,
  initialIndex = 0,
}: ReviewClientProps) {
  const [idx, setIdx] = useState(() =>
    Math.min(Math.max(0, initialIndex), Math.max(0, questions.length - 1))
  );
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<
    "all" | "wrong" | "correct" | "empty" | "bookmarked"
  >("all");
  const [subtestFilter, setSubtestFilter] = useState("ALL");
  const [topicFilter, setTopicFilter] = useState("ALL");
  const [bookmarkMap, setBookmarkMap] = useState<Record<string, boolean>>(() =>
    Object.fromEntries(questions.map((q) => [q.id, q.bookmarked]))
  );
  const [comments, setComments] = useState<CommentItem[]>([]);
  const [upvoteBurstById, setUpvoteBurstById] = useState<Record<string, number>>({});
  const [commentsLoading, setCommentsLoading] = useState(false);
  const [commentError, setCommentError] = useState("");
  const [newComment, setNewComment] = useState("");
  const [postingComment, setPostingComment] = useState(false);
  const [replyingTo, setReplyingTo] = useState<string | null>(null);
  const [replyText, setReplyText] = useState("");
  const [reportOpen, setReportOpen] = useState(false);
  const [reportReason, setReportReason] = useState("");
  const [reportFeedback, setReportFeedback] = useState("");

  const availableSubtests = useMemo(
    () => Array.from(new Set(questions.map((item) => item.subtestCode))),
    [questions]
  );

  const availableTopics = useMemo(() => {
    const list = questions
      .filter((item) => subtestFilter === "ALL" || item.subtestCode === subtestFilter)
      .map((item) => item.topicName);
    return Array.from(new Set(list)).sort((a, b) => a.localeCompare(b, "id"));
  }, [questions, subtestFilter]);

  const filteredEntries = useMemo(() => {
    const needle = searchQuery.trim().toLowerCase();
    return questions
      .map((item, originalIdx) => {
        const sel = item.options.find((o) => o.id === item.selectedOptionId);
        const maxW = Math.max(...item.options.map((o) => o.scoreWeight), 5);
        const earned = sel?.scoreWeight ?? 0;
        return {
          item,
          originalIdx,
          isCorrect: Boolean(sel) && earned === maxW,
          isEmpty: !sel,
          isWrongOrSuboptimal: !sel || earned < maxW,
          isBookmarked: Boolean(bookmarkMap[item.id]),
        };
      })
      .filter((entry) => {
        if (subtestFilter !== "ALL" && entry.item.subtestCode !== subtestFilter) return false;
        if (topicFilter !== "ALL" && entry.item.topicName !== topicFilter) return false;
        if (statusFilter === "wrong" && !entry.isWrongOrSuboptimal) return false;
        if (statusFilter === "correct" && !entry.isCorrect) return false;
        if (statusFilter === "empty" && !entry.isEmpty) return false;
        if (statusFilter === "bookmarked" && !entry.isBookmarked) return false;
        if (needle) {
          const hay =
            `${entry.item.orderNumber} ${entry.item.subtestCode} ${entry.item.topicName} ${entry.item.content} ${entry.item.explanation}`.toLowerCase();
          if (!hay.includes(needle)) return false;
        }
        return true;
      });
  }, [questions, bookmarkMap, subtestFilter, topicFilter, statusFilter, searchQuery]);

  const filteredPos = filteredEntries.findIndex((e) => e.originalIdx === idx);
  const activeEntry =
    filteredPos >= 0 ? filteredEntries[filteredPos] : filteredEntries[0] || null;
  const activeFilteredPos = filteredPos >= 0 ? filteredPos : activeEntry ? 0 : -1;
  const q = activeEntry ? activeEntry.item : questions[idx];

  const isFiltered =
    statusFilter !== "all" ||
    subtestFilter !== "ALL" ||
    topicFilter !== "ALL" ||
    searchQuery.trim().length > 0;

  function resetFilters() {
    setSearchQuery("");
    setStatusFilter("all");
    setSubtestFilter("ALL");
    setTopicFilter("ALL");
  }

  const loadComments = useCallback(async (questionId: string) => {
    setCommentsLoading(true);
    setCommentError("");
    try {
      const res = await fetch(`/api/questions/${questionId}/comments`);
      if (!res.ok) throw new Error("Gagal memuat diskusi.");
      const data = await res.json();
      setComments(data.comments || []);
    } catch {
      setCommentError("Gagal memuat forum diskusi soal ini.");
    } finally {
      setCommentsLoading(false);
    }
  }, []);

  useEffect(() => {
    if (q) {
      loadComments(q.id);
      setReplyingTo(null);
      setReplyText("");
      setReportFeedback("");
    }
  }, [q, loadComments]);

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape" && reportOpen) setReportOpen(false);
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [reportOpen]);

  async function handleToggleBookmark() {
    const res = await fetch("/api/bookmarks", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ questionId: q.id }),
    });
    if (res.ok) {
      const data = await res.json();
      setBookmarkMap((prev) => ({ ...prev, [q.id]: data.bookmarked }));
    }
  }

  async function handleAddComment(e: React.FormEvent) {
    e.preventDefault();
    if (!newComment.trim()) return;
    setPostingComment(true);
    setCommentError("");
    try {
      const res = await fetch(`/api/questions/${q.id}/comments`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ body: newComment.trim() }),
      });
      const data = await res.json();
      if (!res.ok) {
        setCommentError(data.error || "Gagal mengirim komentar.");
        return;
      }
      setNewComment("");
      await loadComments(q.id);
    } finally {
      setPostingComment(false);
    }
  }

  async function handleAddReply(parentId: string) {
    if (!replyText.trim()) return;
    const res = await fetch(`/api/questions/${q.id}/comments`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ body: replyText.trim(), parentId }),
    });
    if (res.ok) {
      setReplyText("");
      setReplyingTo(null);
      await loadComments(q.id);
    }
  }

  async function handleUpvote(commentId: string) {
    const res = await fetch(`/api/comments/${commentId}/upvote`, { method: "POST" });
    if (res.ok) {
      setUpvoteBurstById((prev) => ({ ...prev, [commentId]: (prev[commentId] || 0) + 1 }));
      await loadComments(q.id);
    }
  }

  async function handleReportSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (reportReason.trim().length < 5) return;
    const res = await fetch("/api/reports", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ questionId: q.id, reason: reportReason.trim() }),
    });
    if (res.ok) {
      setReportReason("");
      setReportOpen(false);
      setReportFeedback("Laporan soal terkirim ke Admin untuk ditinjau.");
    }
  }

  const chosenOpt = q.options.find((o) => o.id === q.selectedOptionId);
  const maxWeight = Math.max(...q.options.map((o) => o.scoreWeight), 5);
  const earnedPoints = chosenOpt?.scoreWeight ?? 0;

  return (
    <div className="space-y-5">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
        <div>
          <p className="text-xs font-semibold text-[#3B4A45] dark:text-[#9FB2AA]">{packageTitle}</p>
          <h2 className="text-lg font-extrabold">Pembahasan &amp; Forum Diskusi Soal</h2>
        </div>
        <div className="grid grid-cols-2 sm:flex sm:flex-wrap items-center gap-2 w-full md:w-auto">
          <a
            href={`/api/history/${attemptId}/review-pdf`}
            download
            className="w-full sm:w-auto inline-flex items-center justify-center gap-1.5 min-h-[44px] px-3.5 rounded-xl sm:rounded-lg bg-[#117560] hover:bg-[#0D5D4C] text-white text-xs sm:text-sm font-bold transition-colors"
          >
            <IconDownload className="w-4 h-4 shrink-0" />
            <span>PDF Lengkap</span>
          </a>
          <a
            href={`/api/history/${attemptId}/review-pdf?onlyWrong=1`}
            download
            className="w-full sm:w-auto inline-flex items-center justify-center gap-1.5 min-h-[44px] px-3.5 rounded-xl sm:rounded-lg border border-[#E5E3DB] dark:border-[#25302C] bg-white dark:bg-[#1B2320] text-[#101A17] dark:text-slate-100 hover:border-[#117560] text-xs sm:text-sm font-semibold transition-colors"
          >
            <IconDownload className="w-4 h-4 shrink-0" />
            <span>PDF Soal Salah</span>
          </a>
          <Link
            href={`/history/${attemptId}/result`}
            className="col-span-2 sm:col-span-1 w-full sm:w-auto inline-flex items-center justify-center min-h-[44px] px-4 rounded-xl sm:rounded-lg border border-[#E5E3DB] dark:border-[#25302C] bg-white dark:bg-[#131917] text-[#101A17] dark:text-slate-100 text-xs sm:text-sm font-semibold hover:border-[#117560] transition-colors"
          >
            Kembali ke Skor
          </Link>
        </div>
      </div>

      {/* Filter & Search Bar for Questions */}
      <section className="bg-white dark:bg-[#131917] border border-[#E5E3DB] dark:border-[#25302C] rounded-2xl p-4 space-y-3">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-2.5">
          <div className="md:col-span-5 relative">
            <label htmlFor="review-search" className="sr-only">
              Cari kata kunci soal, topik, atau pembahasan
            </label>
            <IconSearch className="w-4 h-4 text-[#3B4A45] dark:text-[#9FB2AA] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              id="review-search"
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Cari teks soal, topik, atau pembahasan..."
              className="w-full min-h-[44px] pl-10 pr-3 rounded-lg bg-[#F3F2EC] dark:bg-[#131917] border border-[#7B8C84] dark:border-[#62786F] text-xs sm:text-sm text-[#101A17] dark:text-white"
            />
          </div>

          <div className="md:col-span-3">
            <label htmlFor="review-subtest-filter" className="sr-only">
              Filter subtes
            </label>
            <select
              id="review-subtest-filter"
              value={subtestFilter}
              onChange={(e) => {
                setSubtestFilter(e.target.value);
                setTopicFilter("ALL");
              }}
              className="w-full min-h-[44px] py-2.5 px-3 rounded-lg bg-[#F3F2EC] dark:bg-[#131917] border border-[#7B8C84] dark:border-[#62786F] text-xs sm:text-sm font-semibold text-[#101A17] dark:text-white"
            >
              <option value="ALL">Semua Subtes</option>
              {availableSubtests.map((code) => (
                <option key={code} value={code}>
                  Subtes {code}
                </option>
              ))}
            </select>
          </div>

          <div className="md:col-span-4">
            <label htmlFor="review-topic-filter" className="sr-only">
              Filter topik
            </label>
            <select
              id="review-topic-filter"
              value={topicFilter}
              onChange={(e) => setTopicFilter(e.target.value)}
              className="w-full min-h-[44px] py-2.5 px-3 rounded-lg bg-[#F3F2EC] dark:bg-[#131917] border border-[#7B8C84] dark:border-[#62786F] text-xs sm:text-sm font-semibold text-[#101A17] dark:text-white"
            >
              <option value="ALL">Semua Topik ({availableTopics.length})</option>
              {availableTopics.map((topic) => (
                <option key={topic} value={topic}>
                  {topic}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row sm:flex-wrap sm:items-center justify-between gap-2.5 pt-1">
          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-0.5 -mx-1 px-1 sm:flex-wrap sm:overflow-visible sm:pb-0 sm:mx-0 sm:px-0" role="tablist" aria-label="Filter status jawaban">
            {[
              { id: "all" as const, label: "Semua" },
              { id: "wrong" as const, label: "Salah / Belum Maksimal" },
              { id: "correct" as const, label: "Benar" },
              { id: "empty" as const, label: "Kosong" },
              { id: "bookmarked" as const, label: "Bookmark" },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={statusFilter === tab.id}
                onClick={() => setStatusFilter(tab.id)}
                className={`shrink-0 whitespace-nowrap inline-flex items-center justify-center min-h-[44px] px-3.5 rounded-lg text-xs font-bold border transition-colors ${
                  statusFilter === tab.id
                    ? "bg-[#117560] border-[#117560] text-white"
                    : "bg-[#F3F2EC] dark:bg-[#1B2320] border-[#E5E3DB] dark:border-[#25302C] text-[#101A17] dark:text-slate-200 hover:border-[#117560]"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-3 text-xs font-semibold text-[#3B4A45] dark:text-[#9FB2AA] tabular-nums">
            <span>
              Menampilkan <strong>{filteredEntries.length}</strong> dari {questions.length} soal
            </span>
            {isFiltered && (
              <button
                type="button"
                onClick={resetFilters}
                className="min-h-[44px] px-2.5 text-xs font-bold text-[#117560] dark:text-[#5EEAD4] hover:underline"
              >
                Reset Filter
              </button>
            )}
          </div>
        </div>
      </section>

      {!activeEntry ? (
        <div className="bg-white dark:bg-[#131917] border border-[#E5E3DB] dark:border-[#25302C] rounded-2xl p-8 text-center space-y-3">
          <p className="font-bold text-base">Tidak ada soal yang cocok dengan filter ini.</p>
          <p className="text-xs text-[#3B4A45] dark:text-[#9FB2AA]">
            Ubah kata kunci pencarian atau reset filter untuk melihat kembali seluruh pembahasan.
          </p>
          <button
            type="button"
            onClick={resetFilters}
            className="inline-flex items-center justify-center min-h-[44px] px-5 rounded-lg bg-[#117560] hover:bg-[#0D5D4C] text-white text-sm font-semibold transition-colors"
          >
            Reset Semua Filter
          </button>
        </div>
      ) : (
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Main Question + Explanation + Discussion */}
        <div className="lg:col-span-8 space-y-5">
          <article className="bg-white dark:bg-[#131917] border border-[#E5E3DB] dark:border-[#25302C] rounded-2xl p-5 sm:p-6 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[#E5E3DB] dark:border-[#25302C]">
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-extrabold text-sm">No. {q.orderNumber}</span>
                <span className="px-2.5 py-0.5 rounded-md bg-[#EBF3EF] dark:bg-[#172420] text-[#0F6855] dark:text-[#5EEAD4] text-xs font-bold">
                  {q.subtestCode}: {q.topicName}
                </span>
                <span
                  className={`px-2.5 py-0.5 rounded-md text-xs font-bold ${
                    earnedPoints === maxWeight
                      ? "bg-[#DCFCE7] dark:bg-green-950/50 text-[#15803D] dark:text-[#4ADE80]"
                      : earnedPoints > 0
                        ? "bg-[#FEF3C7] dark:bg-amber-950/50 text-[#92400E] dark:text-[#FACC15]"
                        : "bg-[#FEE2E2] dark:bg-red-950/50 text-[#B91C1C] dark:text-[#F87171]"
                  }`}
                >
                  {chosenOpt
                    ? earnedPoints === maxWeight
                      ? `Poin Maksimal (+${earnedPoints})`
                      : q.subtestCode === "TKP"
                        ? `Skor TKP (+${earnedPoints})`
                        : "Salah (0)"
                    : "Tidak Dijawab (0)"}
                </span>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handleToggleBookmark}
                  aria-pressed={Boolean(bookmarkMap[q.id])}
                  className={`inline-flex items-center gap-1.5 min-h-[44px] px-3 rounded-lg border text-xs font-semibold transition-colors ${
                    bookmarkMap[q.id]
                      ? "bg-[#EBF3EF] dark:bg-[#172420] border-[#117560] text-[#0F6855] dark:text-[#5EEAD4]"
                      : "border-[#E5E3DB] dark:border-[#25302C] hover:border-[#117560]"
                  }`}
                >
                  <IconBookmark className="w-4 h-4" />
                  <span>{bookmarkMap[q.id] ? "Tersimpan" : "Bookmark"}</span>
                </button>
                <button
                  type="button"
                  onClick={() => setReportOpen(true)}
                  className="inline-flex items-center gap-1.5 min-h-[44px] px-3 rounded-lg border border-[#E5E3DB] dark:border-[#25302C] text-xs font-semibold text-[#3B4A45] dark:text-[#9FB2AA] hover:text-[#B91C1C] hover:border-red-300"
                >
                  <IconFlag className="w-4 h-4" />
                  <span>Lapor Soal</span>
                </button>
              </div>
            </div>

            {reportFeedback && (
              <p className="text-xs font-semibold text-[#15803D] dark:text-[#4ADE80]">
                {reportFeedback}
              </p>
            )}

            <QuestionStem
              content={q.content}
              textClassName="text-base leading-relaxed font-medium whitespace-pre-line"
            />

            {(() => {
              const visualOpts = canRenderVisualOptions(q.content, q.options);
              if (visualOpts) {
                return (
                  <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2.5">
                    {q.options.map((opt, oIdx) => {
                      const isBest = opt.scoreWeight === maxWeight;
                      const isUser = opt.id === q.selectedOptionId;
                      let boxCls = "border-[#E5E3DB] dark:border-[#25302C] bg-white dark:bg-[#131917]";
                      let tone: "default" | "selected" | "correct" | "wrong" = "default";
                      if (isBest) {
                        boxCls = "border-[#15803D] bg-[#DCFCE7]/60 dark:bg-green-950/40 ring-1 ring-[#15803D]";
                        tone = "correct";
                      } else if (isUser && !isBest) {
                        boxCls = "border-[#B91C1C] bg-[#FEE2E2]/60 dark:bg-red-950/40 ring-1 ring-[#B91C1C]";
                        tone = "wrong";
                      }
                      const badge = (
                        <>
                          {isBest && (
                            <span className="px-1.5 py-0.5 rounded bg-[#15803D] text-white text-[10px] font-bold">
                              Kunci
                            </span>
                          )}
                          {isUser && !isBest && (
                            <span className="px-1.5 py-0.5 rounded bg-[#B91C1C] text-white text-[10px] font-bold">
                              Kamu
                            </span>
                          )}
                          {isUser && isBest && (
                            <span className="px-1.5 py-0.5 rounded bg-[#117560] text-white text-[10px] font-bold">
                              Kamu
                            </span>
                          )}
                        </>
                      );
                      return (
                        <div key={opt.id} className={`p-2.5 rounded-xl border ${boxCls}`}>
                          <VisualOptionContent
                            cell={visualOpts.cells[oIdx]}
                            label={opt.label}
                            caption={visualOpts.showCaption ? opt.content : undefined}
                            badge={badge}
                            tone={tone}
                          />
                        </div>
                      );
                    })}
                  </div>
                );
              }
              return (
                <div className="space-y-2">
                  {q.options.map((opt) => {
                    const isBest = opt.scoreWeight === maxWeight;
                    const isUser = opt.id === q.selectedOptionId;
                    let boxCls = "border-[#E5E3DB] dark:border-[#25302C] bg-white dark:bg-[#131917]";
                    if (isBest) {
                      boxCls = "border-[#15803D] bg-[#DCFCE7]/50 dark:bg-green-950/30";
                    } else if (isUser && !isBest) {
                      boxCls = "border-[#B91C1C] bg-[#FEE2E2]/50 dark:bg-red-950/30";
                    }
                    return (
                      <div
                        key={opt.id}
                        className={`p-3.5 rounded-xl border text-sm flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 ${boxCls}`}
                      >
                        <div className="flex items-start gap-2.5 flex-1 min-w-0">
                          <span className="font-bold shrink-0">{opt.label}.</span>
                          <span className="leading-relaxed break-words">{opt.content}</span>
                        </div>
                        {(isUser || isBest || q.subtestCode === "TKP") && (
                          <div className="flex flex-wrap items-center gap-1.5 pl-6 sm:pl-0 shrink-0">
                            {isUser && (
                              <span className="px-2 py-0.5 rounded bg-[#EBF3EF] dark:bg-[#172420] text-[#0F6855] dark:text-[#5EEAD4] text-xs font-bold">
                                Jawabanmu
                              </span>
                            )}
                            {q.subtestCode === "TKP" ? (
                              <span
                                className={`px-2 py-0.5 rounded text-xs font-bold tabular-nums ${
                                  isBest
                                    ? "bg-[#15803D] text-white"
                                    : "bg-slate-100 dark:bg-slate-800 text-[#3B4A45] dark:text-[#9FB2AA]"
                                }`}
                              >
                                Poin {opt.scoreWeight}
                              </span>
                            ) : (
                              isBest && (
                                <span className="px-2 py-0.5 rounded bg-[#15803D] text-white text-xs font-bold">
                                  Kunci (+5)
                                </span>
                              )
                            )}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              );
            })()}

            <div className="p-4 rounded-xl bg-[#EBF3EF] dark:bg-[#172420]/70 border border-[#C6DED4] dark:border-[#2A423A] space-y-1.5 overflow-hidden">
              <p className="text-xs font-extrabold text-[#0F6855] dark:text-[#5EEAD4] break-words [overflow-wrap:anywhere]">
                Pembahasan Resmi ({q.sourceNote.replace(/_/g, " ")})
              </p>
              <p className="text-sm leading-relaxed text-[#101A17] dark:text-slate-100 break-words">
                {q.explanation}
              </p>
            </div>

            <AiQuestionHelper
              key={q.id}
              questionId={q.id}
              mode="explain"
              selectedOptionId={q.selectedOptionId}
            />

            <div className="grid grid-cols-2 sm:flex sm:items-center sm:justify-between gap-2.5 pt-2">
              <button
                type="button"
                disabled={activeFilteredPos <= 0}
                onClick={() => {
                  const prevEntry = filteredEntries[activeFilteredPos - 1];
                  if (prevEntry) setIdx(prevEntry.originalIdx);
                }}
                className="w-full sm:w-auto min-h-[44px] px-3.5 sm:px-4 rounded-xl sm:rounded-lg border border-[#E5E3DB] dark:border-[#25302C] disabled:opacity-45 text-xs sm:text-sm font-semibold"
              >
                Soal Sebelumnya
              </button>
              <button
                type="button"
                disabled={
                  activeFilteredPos < 0 || activeFilteredPos >= filteredEntries.length - 1
                }
                onClick={() => {
                  const nextEntry = filteredEntries[activeFilteredPos + 1];
                  if (nextEntry) setIdx(nextEntry.originalIdx);
                }}
                className="w-full sm:w-auto min-h-[44px] px-3.5 sm:px-4 rounded-xl sm:rounded-lg bg-[#117560] hover:bg-[#0D5D4C] disabled:opacity-45 text-white text-xs sm:text-sm font-semibold"
              >
                Soal Berikutnya
              </button>
            </div>
          </article>

          {/* Forum Diskusi per Soal */}
          <section className="bg-white dark:bg-[#131917] border border-[#E5E3DB] dark:border-[#25302C] rounded-2xl p-5 sm:p-6 space-y-4">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <IconChat className="w-5 h-5 text-[#117560] dark:text-[#5EEAD4]" />
                <h3 className="font-bold text-base">Forum Diskusi Soal No. {q.orderNumber}</h3>
              </div>
              <span className="text-xs font-semibold text-[#3B4A45] dark:text-[#9FB2AA]">
                {comments.length} komentar
              </span>
            </div>

            {commentError && (
              <p role="alert" className="text-xs font-semibold text-[#B91C1C] dark:text-[#F87171]">
                {commentError}
              </p>
            )}

            {commentsLoading ? (
              <p className="text-sm text-[#3B4A45] dark:text-[#9FB2AA]">Memuat diskusi soal...</p>
            ) : comments.length === 0 ? (
              <p className="text-sm text-[#3B4A45] dark:text-[#9FB2AA]">
                Belum ada diskusi pada soal ini. Tulis pertanyaan atau cara cepatmu di bawah.
              </p>
            ) : (
              <div className="space-y-3">
                {comments.map((c) => (
                  <div
                    key={c.id}
                    className="p-4 rounded-xl bg-[#F3F2EC] dark:bg-[#1B2320] border border-[#E5E3DB] dark:border-[#25302C] space-y-2"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-bold">{c.user.name}</span>
                        {c.user.role === "ADMIN" && (
                          <span className="px-2 py-0.5 rounded bg-[#117560] text-white text-xs font-bold">
                            Admin
                          </span>
                        )}
                        {c.isPinned && (
                          <span className="px-2 py-0.5 rounded bg-[#FEF3C7] dark:bg-amber-950/60 text-[#92400E] dark:text-[#FACC15] text-xs font-bold">
                            Disematkan
                          </span>
                        )}
                      </div>
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => handleUpvote(c.id)}
                          aria-pressed={c.upvotedByMe}
                          aria-label={`Tandai komentar membantu (${c.upvoteCount})`}
                          className={`inline-flex items-center gap-1.5 min-h-[44px] px-3 rounded-lg border text-xs font-bold tabular-nums transition-colors ${
                            c.upvotedByMe
                              ? "border-[#117560] bg-[#EBF3EF] dark:bg-[#172420] text-[#0F6855] dark:text-[#5EEAD4]"
                              : "border-[#E5E3DB] dark:border-[#25302C] text-[#3B4A45] dark:text-[#9FB2AA] hover:border-[#117560]"
                          }`}
                        >
                          <span>Bantu</span>
                          <VoteBurstIndicator
                            voted={c.upvotedByMe}
                            burstKey={upvoteBurstById[c.id] || 0}
                            count={c.upvoteCount}
                            layout="row"
                          />
                        </button>
                        <button
                          type="button"
                          onClick={() => setReplyingTo(replyingTo === c.id ? null : c.id)}
                          className="min-h-[44px] px-3 rounded-lg text-xs font-semibold text-[#117560] dark:text-[#5EEAD4] hover:underline"
                        >
                          Balas
                        </button>
                      </div>
                    </div>

                    <p className="text-sm leading-relaxed">{c.body}</p>

                    {c.replies.length > 0 && (
                      <div className="pl-4 mt-2 border-l-2 border-[#E5E3DB] dark:border-[#25302C] space-y-2">
                        {c.replies.map((r) => (
                          <div key={r.id} className="text-sm space-y-0.5">
                            <span className="font-bold mr-2">{r.user.name}</span>
                            <span className="text-[#3B4A45] dark:text-slate-300">{r.body}</span>
                          </div>
                        ))}
                      </div>
                    )}

                    {replyingTo === c.id && (
                      <div className="pt-2 flex gap-2">
                        <label htmlFor={`reply-${c.id}`} className="sr-only">
                          Balas komentar {c.user.name}
                        </label>
                        <input
                          id={`reply-${c.id}`}
                          type="text"
                          value={replyText}
                          onChange={(e) => setReplyText(e.target.value)}
                          placeholder={`Balas ${c.user.name}...`}
                          className="flex-1 min-h-[44px] px-3 rounded-lg text-sm bg-white dark:bg-[#131917] border border-[#7B8C84] dark:border-[#62786F]"
                        />
                        <button
                          type="button"
                          onClick={() => handleAddReply(c.id)}
                          className="min-h-[44px] px-4 rounded-lg bg-[#117560] text-white text-xs font-semibold"
                        >
                          Kirim Balasan
                        </button>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}

            <form onSubmit={handleAddComment} className="pt-3 border-t border-[#E5E3DB] dark:border-[#25302C] space-y-2">
              <label htmlFor="new-comment" className="block text-xs font-bold">
                Tambahkan komentar atau trik cepat
              </label>
              <div className="flex flex-col sm:flex-row gap-2">
                <input
                  id="new-comment"
                  type="text"
                  value={newComment}
                  onChange={(e) => setNewComment(e.target.value)}
                  placeholder="Tulis pertanyaan atau tips penyelesaian soal ini..."
                  className="flex-1 min-h-[44px] px-3.5 rounded-lg text-sm bg-[#F3F2EC] dark:bg-[#131917] border border-[#7B8C84] dark:border-[#62786F]"
                />
                <button
                  type="submit"
                  disabled={postingComment || newComment.trim().length < 3}
                  className="min-h-[44px] px-5 rounded-lg bg-[#117560] hover:bg-[#0D5D4C] disabled:opacity-50 text-white text-sm font-semibold shrink-0"
                >
                  {postingComment ? "Mengirim..." : "Kirim Komentar"}
                </button>
              </div>
            </form>
          </section>
        </div>

        {/* Right: Review Grid */}
        <aside className="lg:col-span-4 bg-white dark:bg-[#131917] border border-[#E5E3DB] dark:border-[#25302C] rounded-2xl p-5 space-y-4 h-fit sticky top-20">
          <h3 className="text-sm font-bold tabular-nums">
            Daftar Nomor Soal ({filteredEntries.length}
            {isFiltered ? ` / ${questions.length}` : ""} soal)
          </h3>
          <div className="grid grid-cols-5 sm:grid-cols-6 lg:grid-cols-5 gap-2 max-h-[400px] overflow-y-auto pr-1">
            {filteredEntries.map(({ item, originalIdx }) => {
              const sel = item.options.find((o) => o.id === item.selectedOptionId);
              const maxW = Math.max(...item.options.map((o) => o.scoreWeight), 5);
              let cls = "bg-[#F3F2EC] dark:bg-[#1B2320] border-[#E5E3DB] dark:border-[#25302C]";
              if (sel) {
                if (sel.scoreWeight === maxW) {
                  cls = "bg-[#15803D] border-[#15803D] text-white";
                } else if (item.subtestCode === "TKP") {
                  cls = "bg-[#FEF3C7] dark:bg-amber-900/60 border-amber-400 text-[#92400E] dark:text-[#FACC15]";
                } else {
                  cls = "bg-[#B91C1C] border-[#B91C1C] text-white";
                }
              }
              const ring =
                originalIdx === activeEntry.originalIdx
                  ? "ring-2 ring-[#117560] dark:ring-[#5EEAD4] ring-offset-2 ring-offset-white dark:ring-offset-[#131917]"
                  : "";
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setIdx(originalIdx)}
                  className={`min-h-[44px] rounded-lg border text-xs font-bold tabular-nums ${cls} ${ring}`}
                >
                  {item.orderNumber}
                </button>
              );
            })}
          </div>
        </aside>
      </div>
      )}

      {/* Report Modal */}
      {reportOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60"
          role="dialog"
          aria-modal="true"
          aria-labelledby="report-modal-title"
        >
          <form
            onSubmit={handleReportSubmit}
            className="w-full max-w-md bg-white dark:bg-[#131917] border border-[#E5E3DB] dark:border-[#25302C] rounded-2xl p-6 space-y-4 shadow-xl"
          >
            <h2 id="report-modal-title" className="text-lg font-extrabold">
              Laporkan Soal No. {q.orderNumber}
            </h2>
            <div className="space-y-1.5">
              <label htmlFor="report-reason" className="block text-sm font-semibold">
                Alasan laporan (typo, kunci jawaban, atau pembahasan)
              </label>
              <textarea
                id="report-reason"
                rows={3}
                required
                minLength={5}
                value={reportReason}
                onChange={(e) => setReportReason(e.target.value)}
                placeholder="Jelaskan bagian yang perlu diperiksa admin..."
                className="w-full p-3 rounded-lg text-sm bg-[#F3F2EC] dark:bg-[#131917] border border-[#7B8C84] dark:border-[#62786F]"
              />
            </div>
            <div className="flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setReportOpen(false)}
                className="min-h-[44px] px-4 rounded-lg border border-[#E5E3DB] dark:border-[#25302C] text-sm font-semibold"
              >
                Batal
              </button>
              <button
                type="submit"
                className="min-h-[44px] px-5 rounded-lg bg-[#B91C1C] hover:bg-red-800 text-white text-sm font-semibold"
              >
                Kirim Laporan
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
