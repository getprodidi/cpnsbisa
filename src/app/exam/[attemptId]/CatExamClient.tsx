"use client";

import React, { useCallback, useEffect, useMemo, useRef, useState, useSyncExternalStore } from "react";
import { useRouter } from "next/navigation";
import { CpnsLogoMark, IconClock, IconClose, IconExam, IconFlag, IconShield } from "@/components/Icons";
import { ThemeToggle } from "@/components/ThemeToggle";
import { canRenderVisualOptions, QuestionStem, VisualOptionContent } from "@/components/FiguralDisplay";
import { StrictPreFlightModal } from "./StrictPreFlightModal";
import { ScratchpadPanel } from "./ScratchpadModal";
import { HoldToConfirmButton } from "@/components/UiMoments";

const noopSubscribe = () => () => {};

function playWarningBeep() {
  if (typeof window === "undefined") return;
  try {
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "triangle";
    osc.frequency.setValueAtTime(520, ctx.currentTime);
    osc.frequency.setValueAtTime(380, ctx.currentTime + 0.14);
    gain.gain.setValueAtTime(0.09, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.32);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + 0.33);
    setTimeout(() => ctx.close().catch(() => {}), 420);
  } catch {
    // ignore audio block
  }
}

export interface ExamQuestionItem {
  id: string;
  orderNumber: number;
  subtestCode: string;
  topicName: string;
  content: string;
  options: Array<{
    id: string;
    label: string;
    content: string;
  }>;
}

interface CatExamClientProps {
  attemptId: string;
  attemptNumber: number;
  packageTitle: string;
  expiresAtIso: string;
  questions: ExamQuestionItem[];
  initialAnswers: Record<string, { selectedOptionId: string | null; isFlagged: boolean }>;
  strictMode?: boolean;
  strictBadgeEligible?: boolean;
  initialViolationCount?: number;
}

export function CatExamClient({
  attemptId,
  attemptNumber,
  packageTitle,
  expiresAtIso,
  questions: initialQuestions,
  initialAnswers,
  strictMode = false,
  strictBadgeEligible = false,
  initialViolationCount = 0,
}: CatExamClientProps) {
  const router = useRouter();
  const [questions, setQuestions] = useState<ExamQuestionItem[]>(initialQuestions);
  const [strictStarting, setStrictStarting] = useState(false);
  const [strictStartError, setStrictStartError] = useState("");
  const [currentIdx, setCurrentIdx] = useState(0);
  const [answers, setAnswers] = useState(initialAnswers);
  const [saveState, setSaveState] = useState<"saved" | "saving" | "offline">("saved");
  const [secondsLeft, setSecondsLeft] = useState(() =>
    Math.max(0, Math.floor((new Date(expiresAtIso).getTime() - Date.now()) / 1000))
  );
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [reviewTab, setReviewTab] = useState<"all" | "empty" | "flagged" | "answered">("all");
  const [undoStack, setUndoStack] = useState<
    Array<{ questionId: string; prevOptionId: string | null; prevFlagged: boolean }>
  >([]);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [tabSwitchCount, setTabSwitchCount] = useState(0);
  const questionShownAtRef = useRef<number>(0);

  // Digital Scratchpad (Kertas Buram TIU)
  const [scratchOpen, setScratchOpen] = useState(false);
  const [scratchText, setScratchText] = useState("");

  // Authentic Classic BKN CAT 1:1 Skin Toggle (persisted locally)
  const [bknClassic, setBknClassic] = useState(false);
  useEffect(() => {
    try {
      if (window.localStorage.getItem("cpnsbisa_cat_bkn_classic_v1") === "1") {
        setBknClassic(true);
      }
    } catch {
      // ignore storage access errors
    }
  }, []);
  const toggleBknClassic = useCallback(() => {
    setBknClassic((prev) => {
      const next = !prev;
      try {
        window.localStorage.setItem("cpnsbisa_cat_bkn_classic_v1", next ? "1" : "0");
      } catch {
        // ignore storage errors
      }
      return next;
    });
  }, []);

  // Strict Proctored BKN Mode states
  const [strictReady, setStrictReady] = useState(!strictMode);
  const [cameraStream, setCameraStream] = useState<MediaStream | null>(null);
  const [cameraError, setCameraError] = useState<string | null>(null);
  const [cameraHealthy, setCameraHealthy] = useState(false);
  const [cameraBlankSec, setCameraBlankSec] = useState(0);
  const [violationCount, setViolationCount] = useState(initialViolationCount);
  const [violationAlert, setViolationAlert] = useState<{
    count: number;
    reason: string;
    autoSubmitting: boolean;
  } | null>(null);

  const cameraStreamRef = useRef<MediaStream | null>(null);
  const miniVideoRef = useRef<HTMLVideoElement | null>(null);
  const lastViolationAtRef = useRef<number>(0);
  const darkChecksRef = useRef<number>(0);
  const submittingRef = useRef<boolean>(false);
  const strictReadyRef = useRef<boolean>(!strictMode);
  const cancelledRef = useRef<boolean>(false);

  useEffect(() => {
    strictReadyRef.current = strictReady;
  }, [strictReady]);

  // If user leaves or hits browser Back while still on Pre-Flight modal (never started strict exam),
  // auto-cancel the unstarted attempt so it does not linger in menu or consume weekly quota.
  useEffect(() => {
    if (!strictMode) return;
    function onPageHide() {
      if (!strictReadyRef.current && !cancelledRef.current && typeof navigator !== "undefined" && navigator.sendBeacon) {
        cancelledRef.current = true;
        navigator.sendBeacon(`/api/exams/${attemptId}/cancel`);
      }
    }
    window.addEventListener("pagehide", onPageHide);
    return () => window.removeEventListener("pagehide", onPageHide);
  }, [attemptId, strictMode]);

  // Read after hydration: checking `document` during render made the server and client
  // render different Step 2 text, which broke hydration of the pre-flight modal.
  const fullscreenSupported = useSyncExternalStore(
    noopSubscribe,
    () => typeof document.documentElement?.requestFullscreen === "function",
    () => false
  );

  const stopCamera = useCallback(() => {
    const s = cameraStreamRef.current;
    if (s) {
      s.getTracks().forEach((t) => t.stop());
      cameraStreamRef.current = null;
    }
    setCameraStream(null);
  }, []);

  useEffect(() => {
    return () => {
      stopCamera();
    };
  }, [stopCamera]);

  useEffect(() => {
    if (strictReady && miniVideoRef.current && cameraStream) {
      miniVideoRef.current.srcObject = cameraStream;
    }
  }, [strictReady, cameraStream]);

  const requestCamera = useCallback(async () => {
    setCameraError(null);
    if (typeof navigator === "undefined" || !navigator.mediaDevices?.getUserMedia) {
      setCameraError("Browser atau perangkat ini tidak mendukung akses kamera.");
      return;
    }
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: "user", width: { ideal: 320 }, height: { ideal: 240 } },
        audio: false,
      });
      cameraStreamRef.current = stream;
      setCameraStream(stream);
      setCameraHealthy(true);
    } catch {
      setCameraError(
        "Izin kamera ditolak atau kamera tidak tersedia. Izinkan akses kamera di ikon gembok browser lalu coba lagi."
      );
    }
  }, []);

  const prevQuestionIdRef = useRef<string | null>(null);

  // Flush elapsed dwell time when moving away from a question (even if skipped without answering!)
  useEffect(() => {
    const activeQ = questions[currentIdx];
    const now = Date.now();
    const prevQId = prevQuestionIdRef.current;
    if (prevQId && prevQId !== activeQ?.id && questionShownAtRef.current > 0 && !submittingRef.current) {
      const elapsedSec = Math.round((now - questionShownAtRef.current) / 1000);
      if (elapsedSec >= 2) {
        fetch(`/api/exams/${attemptId}/answer`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            questionId: prevQId,
            timeSpentSec: Math.min(600, elapsedSec),
          }),
        }).catch(() => {});
      }
    }
    prevQuestionIdRef.current = activeQ?.id ?? null;
    questionShownAtRef.current = now;
  }, [attemptId, currentIdx, questions]);

  const submitExam = useCallback(async () => {
    if (submittingRef.current) return;
    submittingRef.current = true;
    setSubmitting(true);
    setSubmitError("");
    const camOk = Boolean(strictMode && cameraHealthy && cameraStreamRef.current);
    try {
      // Flush final dwell time on the currently active question before scoring
      const activeQId = prevQuestionIdRef.current;
      if (activeQId && questionShownAtRef.current > 0) {
        const finalSec = Math.round((Date.now() - questionShownAtRef.current) / 1000);
        if (finalSec >= 1) {
          await fetch(`/api/exams/${attemptId}/answer`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              questionId: activeQId,
              timeSpentSec: Math.min(600, finalSec),
            }),
          }).catch(() => {});
        }
      }
      const res = await fetch(`/api/exams/${attemptId}/submit`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ cameraVerified: camOk }),
      });
      if (!res.ok) {
        const d = await res.json().catch(() => ({}));
        setSubmitError(d.error || "Gagal mengirim jawaban. Coba klik lagi.");
        submittingRef.current = false;
        setSubmitting(false);
        return;
      }
      stopCamera();
      if (document.fullscreenElement) {
        document.exitFullscreen().catch(() => {});
      }
      router.push(`/history/${attemptId}/result?justFinished=1`);
      router.refresh();
    } catch {
      setSubmitError("Koneksi terputus saat submit. Periksa internet lalu coba lagi.");
      submittingRef.current = false;
      setSubmitting(false);
    }
  }, [attemptId, cameraHealthy, router, stopCamera, strictMode]);

  const recordViolation = useCallback(
    async (type: "TAB_SWITCH" | "EXIT_FULLSCREEN" | "CAMERA_OFF" | "CAMERA_COVERED", reason: string) => {
      if (!strictMode || !strictReady || submittingRef.current) return;
      const now = Date.now();
      // 2.5s debounce so a single Alt+Tab doesn't fire both blur & visibilitychange twice
      if (now - lastViolationAtRef.current < 2500) return;
      lastViolationAtRef.current = now;

      playWarningBeep();
      try {
        const res = await fetch(`/api/exams/${attemptId}/violation`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ type, detail: reason }),
        });
        const data = await res.json().catch(() => ({}));
        const nextCount = typeof data.violationCount === "number" ? data.violationCount : violationCount + 1;
        const autoSub = Boolean(data.autoSubmitRequired || nextCount >= 3);
        setViolationCount(nextCount);
        setViolationAlert({ count: nextCount, reason, autoSubmitting: autoSub });
        if (autoSub) {
          setTimeout(() => {
            submitExam();
          }, 1800);
        }
      } catch {
        const nextCount = violationCount + 1;
        setViolationCount(nextCount);
        setViolationAlert({ count: nextCount, reason, autoSubmitting: nextCount >= 3 });
        if (nextCount >= 3) {
          setTimeout(() => submitExam(), 1800);
        }
      }
    },
    [attemptId, strictMode, strictReady, submitExam, violationCount]
  );

  useEffect(() => {
    function onFsChange() {
      const fs = Boolean(document.fullscreenElement);
      setIsFullscreen(fs);
      if (strictMode && strictReady && !fs && !submittingRef.current) {
        recordViolation("EXIT_FULLSCREEN", "Keluar dari mode Layar Penuh (Fullscreen) saat ujian berlangsung.");
      }
    }
    function onVisibility() {
      if (document.hidden) {
        setTabSwitchCount((c) => c + 1);
        if (strictMode && strictReady && !submittingRef.current) {
          recordViolation("TAB_SWITCH", "Terdeteksi berpindah tab browser atau minimize layar ujian.");
        }
      }
    }
    function onBlur() {
      if (strictMode && strictReady && !submittingRef.current) {
        recordViolation("TAB_SWITCH", "Fokus jendela ujian berpindah ke aplikasi atau tab lain.");
      }
    }
    document.addEventListener("fullscreenchange", onFsChange);
    document.addEventListener("visibilitychange", onVisibility);
    window.addEventListener("blur", onBlur);
    return () => {
      document.removeEventListener("fullscreenchange", onFsChange);
      document.removeEventListener("visibilitychange", onVisibility);
      window.removeEventListener("blur", onBlur);
    };
  }, [recordViolation, strictMode, strictReady]);

  // Anti copy-paste, right-click & DevTools shortcut blocker in Strict Mode
  useEffect(() => {
    if (!strictMode || !strictReady) return;
    const isEditableScratch = (target: EventTarget | null) =>
      target instanceof HTMLElement && target.dataset.allowEdit === "true";

    function onContextMenu(e: MouseEvent) {
      if (!isEditableScratch(e.target)) e.preventDefault();
    }
    function onClipboard(e: ClipboardEvent) {
      if (!isEditableScratch(e.target)) e.preventDefault();
    }
    function onBlockKeys(e: KeyboardEvent) {
      if (isEditableScratch(e.target)) return;
      const k = e.key.toLowerCase();
      if (
        e.key === "F12" ||
        ((e.ctrlKey || e.metaKey) && (k === "c" || k === "v" || k === "x" || k === "u" || k === "s")) ||
        ((e.ctrlKey || e.metaKey) && e.shiftKey && (k === "i" || k === "j" || k === "c"))
      ) {
        e.preventDefault();
      }
    }
    document.addEventListener("contextmenu", onContextMenu);
    document.addEventListener("copy", onClipboard);
    document.addEventListener("cut", onClipboard);
    document.addEventListener("paste", onClipboard);
    window.addEventListener("keydown", onBlockKeys, true);
    return () => {
      document.removeEventListener("contextmenu", onContextMenu);
      document.removeEventListener("copy", onClipboard);
      document.removeEventListener("cut", onClipboard);
      document.removeEventListener("paste", onClipboard);
      window.removeEventListener("keydown", onBlockKeys, true);
    };
  }, [strictMode, strictReady]);

  // Local webcam liveness + blank/solid-color (black, white, or any solid color) detector
  // Checks every 5s; triggers a violation only if blank/covered continuously for >= 60s (1 minute).
  useEffect(() => {
    if (!strictMode || !strictReady) return;
    const canvas = document.createElement("canvas");
    canvas.width = 32;
    canvas.height = 32;
    const ctx = canvas.getContext("2d", { willReadFrequently: true });
    const CHECK_INTERVAL_SEC = 5;
    const MAX_BLANK_SEC = 60;

    const interval = setInterval(() => {
      if (submittingRef.current) return;
      const stream = cameraStreamRef.current;
      const track = stream?.getVideoTracks()?.[0];
      if (!track || track.readyState !== "live" || !track.enabled) {
        setCameraHealthy(false);
        recordViolation("CAMERA_OFF", "Kamera pengawas terdeteksi mati atau dicabut di tengah ujian.");
        return;
      }

      const vid = miniVideoRef.current;
      if (vid && ctx && vid.readyState >= 2) {
        try {
          ctx.drawImage(vid, 0, 0, 32, 32);
          const pixels = ctx.getImageData(0, 0, 32, 32).data;
          const n = 32 * 32;
          let sumR = 0;
          let sumG = 0;
          let sumB = 0;
          let sumLuma = 0;
          for (let i = 0; i < pixels.length; i += 4) {
            const r = pixels[i];
            const g = pixels[i + 1];
            const b = pixels[i + 2];
            sumR += r;
            sumG += g;
            sumB += b;
            sumLuma += 0.299 * r + 0.587 * g + 0.114 * b;
          }
          const meanR = sumR / n;
          const meanG = sumG / n;
          const meanB = sumB / n;
          const avgLuma = sumLuma / n;

          // Compute combined RGB standard deviation to detect ANY solid/flat/blank frame
          // (pitch black, pure white, red/green/blue cover, or frozen blank solid color)
          let varSum = 0;
          for (let i = 0; i < pixels.length; i += 4) {
            const dr = pixels[i] - meanR;
            const dg = pixels[i + 1] - meanG;
            const db = pixels[i + 2] - meanB;
            varSum += (dr * dr + dg * dg + db * db) / 3;
          }
          const rgbStdDev = Math.sqrt(varSum / n);

          const isBlankOrCovered = avgLuma < 12 || avgLuma > 246 || rgbStdDev < 7.5;
          if (isBlankOrCovered) {
            darkChecksRef.current += CHECK_INTERVAL_SEC;
            setCameraBlankSec(darkChecksRef.current);
            if (darkChecksRef.current >= MAX_BLANK_SEC) {
              darkChecksRef.current = 0;
              setCameraBlankSec(0);
              recordViolation(
                "CAMERA_COVERED",
                "Kamera terdeteksi gelap, blank putih, atau warna polos/tertutup lebih dari 1 menit."
              );
            }
          } else {
            if (darkChecksRef.current !== 0) {
              darkChecksRef.current = 0;
              setCameraBlankSec(0);
            }
          }
        } catch {
          // ignore read failure
        }
      }
    }, CHECK_INTERVAL_SEC * 1000);

    return () => clearInterval(interval);
  }, [recordViolation, strictMode, strictReady]);

  async function toggleFullscreen() {
    try {
      if (!document.fullscreenElement) {
        await document.documentElement.requestFullscreen();
      } else {
        await document.exitFullscreen();
      }
    } catch {
      // Ignore fullscreen denial
    }
  }

  // Server-synced countdown timer
  useEffect(() => {
    const targetMs = new Date(expiresAtIso).getTime();
    const timer = setInterval(() => {
      const diff = Math.max(0, Math.floor((targetMs - Date.now()) / 1000));
      setSecondsLeft(diff);
      if (diff === 0) {
        clearInterval(timer);
        submitExam();
      }
    }, 1000);
    return () => clearInterval(timer);
  }, [expiresAtIso, submitExam]);

  const persistAnswer = useCallback(
    async (questionId: string, selectedOptionId: string | null, isFlagged: boolean) => {
      const now = Date.now();
      const rawElapsed =
        questionShownAtRef.current > 0 ? (now - questionShownAtRef.current) / 1000 : 0;
      const timeSpentSec =
        rawElapsed > 0 ? Math.min(600, Math.max(1, Math.round(rawElapsed))) : 0;
      questionShownAtRef.current = now;

      setSaveState("saving");
      try {
        localStorage.setItem(
          `cpnsbisa_attempt_${attemptId}_${questionId}`,
          JSON.stringify({ selectedOptionId, isFlagged })
        );
      } catch {
        // Ignore storage quota errors
      }
      try {
        const res = await fetch(`/api/exams/${attemptId}/answer`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ questionId, selectedOptionId, isFlagged, timeSpentSec }),
        });
        setSaveState(res.ok ? "saved" : "offline");
      } catch {
        setSaveState("offline");
      }
    },
    [attemptId]
  );

  const currentQuestion = questions[currentIdx];
  const currentState = useMemo(
    () =>
      answers[currentQuestion?.id] || {
        selectedOptionId: null,
        isFlagged: false,
      },
    [answers, currentQuestion?.id]
  );

  const handleSelectOption = useCallback(
    (optionId: string) => {
      if (!currentQuestion) return;
      if (currentState.selectedOptionId === optionId) return;
      const nextFlagged = currentState.isFlagged;
      setUndoStack((stack) => [
        ...stack.slice(-29),
        {
          questionId: currentQuestion.id,
          prevOptionId: currentState.selectedOptionId,
          prevFlagged: currentState.isFlagged,
        },
      ]);
      setAnswers((prev) => ({
        ...prev,
        [currentQuestion.id]: { selectedOptionId: optionId, isFlagged: nextFlagged },
      }));
      persistAnswer(currentQuestion.id, optionId, nextFlagged);
    },
    [currentQuestion, currentState.selectedOptionId, currentState.isFlagged, persistAnswer]
  );

  const handleClearOption = useCallback(() => {
    if (!currentQuestion || !currentState.selectedOptionId) return;
    const nextFlagged = currentState.isFlagged;
    setUndoStack((stack) => [
      ...stack.slice(-29),
      {
        questionId: currentQuestion.id,
        prevOptionId: currentState.selectedOptionId,
        prevFlagged: currentState.isFlagged,
      },
    ]);
    setAnswers((prev) => ({
      ...prev,
      [currentQuestion.id]: { selectedOptionId: null, isFlagged: nextFlagged },
    }));
    persistAnswer(currentQuestion.id, null, nextFlagged);
  }, [currentQuestion, currentState.selectedOptionId, currentState.isFlagged, persistAnswer]);

  const handleUndo = useCallback(() => {
    if (undoStack.length === 0) return;
    const last = undoStack[undoStack.length - 1];
    setUndoStack((stack) => stack.slice(0, -1));
    const targetIdx = questions.findIndex((q) => q.id === last.questionId);
    if (targetIdx >= 0 && targetIdx !== currentIdx) {
      setCurrentIdx(targetIdx);
    }
    setAnswers((prev) => ({
      ...prev,
      [last.questionId]: {
        selectedOptionId: last.prevOptionId,
        isFlagged: last.prevFlagged,
      },
    }));
    persistAnswer(last.questionId, last.prevOptionId, last.prevFlagged);
  }, [undoStack, questions, currentIdx, persistAnswer]);

  const handleToggleFlag = useCallback(() => {
    if (!currentQuestion) return;
    const nextFlagged = !currentState.isFlagged;
    const sel = currentState.selectedOptionId;
    setAnswers((prev) => ({
      ...prev,
      [currentQuestion.id]: { selectedOptionId: sel, isFlagged: nextFlagged },
    }));
    persistAnswer(currentQuestion.id, sel, nextFlagged);
  }, [currentQuestion, currentState, persistAnswer]);

  // Keyboard shortcuts (A-E, R, U/Ctrl+Z for Undo, Backspace to clear, ArrowLeft/Right, Escape for modal)
  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      if (confirmOpen || mobileNavOpen) {
        if (e.key === "Escape") {
          setConfirmOpen(false);
          setMobileNavOpen(false);
        }
        return;
      }
      if (["INPUT", "TEXTAREA", "SELECT"].includes((e.target as HTMLElement)?.tagName)) return;
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "z") {
        e.preventDefault();
        handleUndo();
        return;
      }
      const key = e.key.toUpperCase();
      if (["A", "B", "C", "D", "E"].includes(key) && currentQuestion) {
        const opt = currentQuestion.options.find((o) => o.label === key);
        if (opt) handleSelectOption(opt.id);
      } else if (key === "R") {
        handleToggleFlag();
      } else if (key === "U") {
        handleUndo();
      } else if (e.key === "Backspace" || e.key === "Delete") {
        handleClearOption();
      } else if (e.key === "ArrowRight" && currentIdx < questions.length - 1) {
        setCurrentIdx((i) => i + 1);
      } else if (e.key === "ArrowLeft" && currentIdx > 0) {
        setCurrentIdx((i) => i - 1);
      }
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [
    confirmOpen,
    mobileNavOpen,
    currentIdx,
    currentQuestion,
    handleSelectOption,
    handleClearOption,
    handleUndo,
    handleToggleFlag,
    questions.length,
  ]);

  const answeredCount = questions.filter((q) => Boolean(answers[q.id]?.selectedOptionId)).length;
  const flaggedCount = questions.filter((q) => Boolean(answers[q.id]?.isFlagged)).length;
  const emptyCount = questions.length - answeredCount;

  const hh = String(Math.floor(secondsLeft / 3600)).padStart(2, "0");
  const mm = String(Math.floor((secondsLeft % 3600) / 60)).padStart(2, "0");
  const ss = String(secondsLeft % 60).padStart(2, "0");

  async function handleConfirmStrictStart() {
    setStrictStartError("");
    if (questions.length > 0) {
      setStrictReady(true);
      return;
    }
    setStrictStarting(true);
    try {
      const res = await fetch(`/api/exams/${attemptId}/questions`, { cache: "no-store" });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !Array.isArray(data.questions) || data.questions.length === 0) {
        setStrictStartError(data.error || "Gagal memuat soal ujian. Silakan coba lagi.");
        return;
      }
      setQuestions(data.questions);
      setStrictReady(true);
    } catch {
      setStrictStartError("Koneksi bermasalah saat memuat soal. Coba lagi.");
    } finally {
      setStrictStarting(false);
    }
  }

  // While in Strict Pre-Flight, render ONLY the verification modal (never expose exam questions behind it)
  if (strictMode && !strictReady) {
    return (
      <div className="min-h-screen bg-[#0C100F]">
        <StrictPreFlightModal
          packageTitle={packageTitle}
          strictBadgeEligible={strictBadgeEligible}
          cameraStream={cameraStream}
          cameraError={cameraError}
          isFullscreen={isFullscreen}
          fullscreenSupported={fullscreenSupported}
          starting={strictStarting}
          startError={strictStartError}
          onRequestCamera={requestCamera}
          onRequestFullscreen={toggleFullscreen}
          onConfirmStart={handleConfirmStrictStart}
          onCancelExit={async () => {
            cancelledRef.current = true;
            stopCamera();
            if (document.fullscreenElement) {
              await document.exitFullscreen().catch(() => {});
            }
            try {
              await fetch(`/api/exams/${attemptId}/cancel`, { method: "POST" });
            } catch {
              // ignore cancel error
            }
            router.replace("/tryouts/skd");
            router.refresh();
          }}
        />
      </div>
    );
  }

  if (!currentQuestion) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#FAF9F5] dark:bg-[#0C100F] p-6">
        <p className="text-sm font-bold text-[#3B4A45] dark:text-slate-300">Menyiapkan soal ujian...</p>
      </div>
    );
  }

  return (
    <div
      className={`min-h-screen flex flex-col ${
        bknClassic
          ? "bg-[#E8EEF5] text-[#111827]"
          : "bg-[#FAF9F5] dark:bg-[#0C100F] text-[#101A17] dark:text-[#F2F7F4]"
      }`}
    >
      {/* Sticky Exam Topbar with subtle 2px completion progress bar */}
      <header
        className={`sticky top-0 z-30 px-3 sm:px-6 py-2 md:py-0 md:h-16 flex flex-col md:flex-row md:items-center md:justify-between gap-2 md:gap-3 ${
          bknClassic
            ? "bg-[#0B3B6E] text-white border-b-4 border-[#F59E0B] shadow-sm"
            : "bg-white dark:bg-[#131917] border-b border-[#E5E3DB] dark:border-[#25302C]"
        }`}
      >
        <div
          aria-hidden="true"
          className={`absolute bottom-0 left-0 right-0 h-[2px] ${
            bknClassic ? "bg-[#164E8A]" : "bg-[#F3F2EC] dark:bg-[#1B2320]"
          }`}
        >
          <div
            className={`h-full transition-all duration-300 ${
              bknClassic ? "bg-[#FDE047]" : "bg-[#117560] dark:bg-[#6EE0CC]"
            }`}
            style={{
              width: `${questions.length > 0 ? Math.round((answeredCount / questions.length) * 100) : 0}%`,
            }}
          />
        </div>
        <div className="flex items-center justify-between gap-2 min-w-0 w-full md:w-auto md:flex-1">
          <div className="flex items-center gap-2.5 min-w-0 flex-1">
            <CpnsLogoMark
              surface={bknClassic ? "dark" : undefined}
              className={`w-7 h-7 sm:w-8 sm:h-8 shrink-0 ${
                bknClassic ? "text-[#FDE047]" : "text-[#117560] dark:text-[#6EE0CC]"
              }`}
            />
            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-2 min-w-0">
                <h1 className="text-sm sm:text-base font-bold truncate">{packageTitle}</h1>
                {bknClassic && (
                  <span className="hidden sm:inline-block px-2 py-0.5 rounded bg-[#F59E0B] text-[#111827] font-mono text-[10px] font-extrabold uppercase shrink-0">
                    CAT BKN 1:1
                  </span>
                )}
              </div>
              <p
                className={`text-xs truncate ${
                  bknClassic ? "text-[#DBEAFE]" : "text-[#525E59] dark:text-[#9FB2AA]"
                }`}
              >
                {bknClassic
                  ? `Mode Tampilan Klasik CAT BKN (Percobaan #${attemptNumber})`
                  : `Simulasi CAT CPNSbisa! (Percobaan #${attemptNumber})`}
              </p>
            </div>
          </div>

          {strictMode && (
            <span
              className={`md:hidden inline-flex items-center gap-1 px-2 py-1 rounded-lg text-[11px] font-bold tabular-nums shrink-0 border ${
                violationCount === 0
                  ? "bg-[#EBF3EF] dark:bg-[#172420] text-[#0F6855] dark:text-[#7FD9C8] border-[#C6DED4] dark:border-[#2C5248]"
                  : "bg-rose-600 border-rose-600 text-white"
              }`}
            >
              <IconShield className="w-3.5 h-3.5 shrink-0" />
              <span>Ketat {violationCount}/3</span>
            </span>
          )}
        </div>

        <div className="flex items-center justify-between md:justify-end gap-2 sm:gap-2.5 w-full md:w-auto shrink-0">
          {strictMode && (
            <span
              className={`hidden md:inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-bold tabular-nums border ${
                violationCount === 0
                  ? "bg-[#EBF3EF] dark:bg-[#172420] text-[#0F6855] dark:text-[#7FD9C8] border-[#C6DED4] dark:border-[#2C5248]"
                  : "bg-rose-600 border-rose-600 text-white"
              }`}
            >
              <IconShield className="w-3.5 h-3.5 shrink-0" />
              <span>Ketat • Pelanggaran {violationCount}/3</span>
            </span>
          )}
          {!strictMode && tabSwitchCount > 0 && (
            <span
              title="Jumlah perpindahan tab selama simulasi"
              className="hidden lg:inline-flex items-center px-2.5 py-1 rounded-lg bg-[#FEF3C7] dark:bg-amber-950/60 text-[#92400E] dark:text-[#FACC15] text-xs font-bold tabular-nums"
            >
              Pindah Tab: {tabSwitchCount}x
            </span>
          )}
          <button
            type="button"
            onClick={toggleBknClassic}
            aria-pressed={bknClassic}
            title="Beralih antara tampilan modern CPNSbisa! dan tampilan klasik CAT BKN"
            className={`inline-flex items-center justify-center min-h-[44px] px-2.5 sm:px-3 rounded-lg border text-xs font-bold transition-colors whitespace-nowrap ${
              bknClassic
                ? "bg-[#F59E0B] border-[#F59E0B] text-[#111827] hover:bg-[#FBBF24]"
                : "border-[#E5E3DB] dark:border-[#25302C] bg-[#FAF9F5] dark:bg-[#1B2320] text-[#101A17] dark:text-[#F2F7F4] hover:border-[#1D4ED8]"
            }`}
          >
            <span className="sm:hidden">{bknClassic ? "Modern" : "BKN"}</span>
            <span className="hidden sm:inline">{bknClassic ? "Mode Modern" : "Mode CAT BKN"}</span>
          </button>
          <button
            type="button"
            onClick={() => setScratchOpen((v) => !v)}
            aria-expanded={scratchOpen}
            aria-controls="cat-scratchpad-panel"
            className={`inline-flex items-center justify-center gap-1.5 min-h-[44px] px-2.5 sm:px-3 rounded-lg border text-xs font-bold transition-colors whitespace-nowrap ${
              scratchOpen
                ? bknClassic
                  ? "bg-white border-white text-[#0B3B6E]"
                  : "bg-[#117560] border-[#117560] text-white"
                : bknClassic
                  ? "border-[#4B7BB0] bg-[#164E8A] text-white hover:bg-[#1E5E9F]"
                  : "border-[#E5E3DB] dark:border-[#25302C] hover:border-[#117560]"
            }`}
          >
            <IconExam className="w-4 h-4 shrink-0" />
            <span className="sm:hidden">Buram</span>
            <span className="hidden sm:inline">Kertas Buram</span>
          </button>
          {!strictMode && (
            <button
              type="button"
              onClick={toggleFullscreen}
              className={`hidden lg:inline-flex items-center justify-center min-h-[44px] px-3 rounded-lg border text-xs font-semibold whitespace-nowrap ${
                bknClassic
                  ? "border-[#4B7BB0] bg-[#164E8A] text-white hover:bg-[#1E5E9F]"
                  : "border-[#E5E3DB] dark:border-[#25302C] hover:border-[#117560]"
              }`}
            >
              {isFullscreen ? "Keluar Fullscreen" : "Layar Penuh"}
            </button>
          )}
          <div
            aria-live="off"
            className={`inline-flex items-center gap-1.5 min-h-[44px] px-2.5 sm:px-3 rounded-lg border font-mono text-xs sm:text-base font-bold tabular-nums shrink-0 ${
              secondsLeft <= 600
                ? "bg-rose-600 border-rose-400 text-white"
                : bknClassic
                  ? "bg-[#062240] border-[#3B82F6] text-[#FDE047]"
                  : "bg-[#F3F2EC] dark:bg-[#1B2320] border-[#E5E3DB] dark:border-[#25302C] text-[#101A17] dark:text-[#F2F7F4]"
            }`}
          >
            <IconClock
              className={`w-4 h-4 shrink-0 ${
                secondsLeft <= 600
                  ? "text-white"
                  : bknClassic
                    ? "text-[#FDE047]"
                    : "text-[#117560] dark:text-[#6EE0CC]"
              }`}
            />
            <span>
              {hh}:{mm}:{ss}
            </span>
          </div>
          {!bknClassic && <ThemeToggle compact />}
          <button
            type="button"
            onClick={() => {
              setReviewTab(emptyCount > 0 ? "empty" : flaggedCount > 0 ? "flagged" : "all");
              setConfirmOpen(true);
            }}
            className={`min-h-[44px] px-3 sm:px-3.5 rounded-lg text-white text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap shrink-0 ${
              bknClassic
                ? "bg-[#DC2626] hover:bg-[#B91C1C]"
                : "bg-[#117560] hover:bg-[#0D5D4C]"
            }`}
          >
            <span className="sm:hidden">Selesai</span>
            <span className="hidden sm:inline">Selesai Ujian</span>
          </button>
        </div>
      </header>

      {/* Final 10-minute gentle warning strip */}
      {secondsLeft > 0 && secondsLeft <= 600 && (
        <div
          role="status"
          className="bg-rose-600 text-white text-center text-xs font-extrabold py-1.5 px-4 flex items-center justify-center gap-1.5"
        >
          <IconClock className="w-3.5 h-3.5 shrink-0" />
          <span>Sisa waktu kurang dari 10 menit! Periksa kembali soal kosong atau yang ditandai ragu-ragu.</span>
        </div>
      )}

      {/* Classic BKN Live Summary Strip */}
      {bknClassic && (
        <div className="bg-white border-b border-[#CBD5E1] px-4 py-2">
          <div className="max-w-[1600px] mx-auto flex flex-wrap items-center justify-between gap-2 text-xs font-bold">
            <div className="flex flex-wrap items-center gap-3 sm:gap-5 tabular-nums">
              <span className="text-[#0B3B6E]">Total Soal: {questions.length}</span>
              <span className="inline-flex items-center gap-1.5 text-[#15803D]">
                <span className="w-2.5 h-2.5 rounded-xs bg-[#15803D]" aria-hidden="true" />
                Dijawab: {answeredCount}
              </span>
              <span className="inline-flex items-center gap-1.5 text-[#DC2626]">
                <span className="w-2.5 h-2.5 rounded-xs bg-[#DC2626]" aria-hidden="true" />
                Belum Dijawab: {emptyCount}
              </span>
              <span className="inline-flex items-center gap-1.5 text-[#B45309]">
                <span className="w-2.5 h-2.5 rounded-xs bg-[#D97706]" aria-hidden="true" />
                Ragu-ragu: {flaggedCount}
              </span>
            </div>
            <span className="text-[11px] font-semibold text-[#475569]">
              Subtes aktif: {currentQuestion.subtestCode} ({currentQuestion.topicName})
            </span>
          </div>
        </div>
      )}

      {/* Exam Workspace (1-col Mobile + drawer, 7+5 Tablet, 8+4 Desktop & 1920x1080) */}
      <main id="main-content" className="flex-1 max-w-[1600px] w-full mx-auto p-3.5 sm:p-6 xl:px-8 grid grid-cols-1 md:grid-cols-12 gap-5">
        {/* Left: Question Panel */}
        <section
          className={`md:col-span-7 lg:col-span-8 flex flex-col justify-between gap-6 ${
            bknClassic
              ? "bg-white border-2 border-[#CBD5E1] rounded-md p-4 sm:p-6 shadow-xs"
              : "bg-white dark:bg-[#131917] border border-[#E5E3DB] dark:border-[#25302C] rounded-2xl p-4 sm:p-6 xl:p-8"
          }`}
        >
          <div className="space-y-5">
            <div
              className={`flex flex-wrap items-center justify-between gap-2 ${
                bknClassic
                  ? "-mx-4 -mt-4 sm:-mx-6 sm:-mt-6 px-4 sm:px-6 py-3 bg-[#1E4E8C] text-white rounded-t-sm"
                  : "pb-4 border-b border-[#E5E3DB] dark:border-[#25302C]"
              }`}
            >
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-sm font-extrabold">
                  Soal No. {currentQuestion.orderNumber} dari {questions.length}
                </span>
                <span
                  className={`px-2.5 py-0.5 rounded-md text-xs font-bold ${
                    bknClassic
                      ? "bg-[#FDE047] text-[#111827]"
                      : "bg-[#EBF3EF] dark:bg-[#172420] text-[#0F6855] dark:text-[#7FD9C8]"
                  }`}
                >
                  {currentQuestion.subtestCode}
                </span>
                <span
                  className={`text-xs ${
                    bknClassic ? "text-[#DBEAFE]" : "text-[#525E59] dark:text-[#9FB2AA]"
                  }`}
                >
                  {currentQuestion.topicName}
                </span>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setMobileNavOpen(true)}
                  className={`md:hidden min-h-[44px] px-3.5 rounded-lg text-xs font-bold ${
                    bknClassic
                      ? "bg-white text-[#0B3B6E]"
                      : "bg-[#EBF3EF] dark:bg-[#172420] text-[#0F6855] dark:text-[#5EEAD4]"
                  }`}
                >
                  Nomor ({answeredCount}/{questions.length})
                </button>
                <span
                  className={`text-xs font-medium ${
                    bknClassic ? "text-[#DBEAFE]" : "text-[#3B4A45] dark:text-[#9FB2AA]"
                  }`}
                >
                  {saveState === "saving"
                    ? "Menyimpan..."
                    : saveState === "offline"
                      ? "Tersimpan lokal"
                      : "Tersimpan otomatis"}
                </span>
              </div>
            </div>

            <QuestionStem
              content={currentQuestion.content}
              textClassName={`text-base xl:text-lg leading-relaxed font-medium whitespace-pre-line ${
                bknClassic ? "text-[#111827]" : "text-[#101A17] dark:text-slate-100"
              }`}
            />

            {(() => {
              const visualOpts = canRenderVisualOptions(currentQuestion.content, currentQuestion.options);
              if (visualOpts) {
                return (
                  <fieldset className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2.5">
                    <legend className="sr-only">Pilihan jawaban soal nomor {currentQuestion.orderNumber}</legend>
                    {currentQuestion.options.map((opt, oIdx) => {
                      const selected = currentState.selectedOptionId === opt.id;
                      return (
                        <button
                          key={opt.id}
                          type="button"
                          role="radio"
                          aria-checked={selected}
                          aria-label={`Opsi ${opt.label}: ${opt.content}`}
                          onClick={() => handleSelectOption(opt.id)}
                          className={`p-2.5 rounded-xl border transition-all cursor-pointer ${
                            selected
                              ? bknClassic
                                ? "border-[#1D4ED8] bg-[#EFF6FF] ring-2 ring-[#1D4ED8]"
                                : "border-[#117560] bg-[#EBF3EF] dark:bg-[#172420] ring-2 ring-[#117560]"
                              : bknClassic
                                ? "border-[#CBD5E1] bg-white hover:border-[#1D4ED8]"
                                : "border-[#E5E3DB] dark:border-[#25302C] bg-white dark:bg-[#131917] hover:border-[#117560]"
                          }`}
                        >
                          <VisualOptionContent
                            cell={visualOpts.cells[oIdx]}
                            label={opt.label}
                            caption={visualOpts.showCaption ? opt.content : undefined}
                            tone={selected ? "selected" : "default"}
                          />
                        </button>
                      );
                    })}
                  </fieldset>
                );
              }
              return (
                <fieldset className="space-y-2.5">
                  <legend className="sr-only">Pilihan jawaban soal nomor {currentQuestion.orderNumber}</legend>
                  {currentQuestion.options.map((opt) => {
                    const selected = currentState.selectedOptionId === opt.id;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        role="radio"
                        aria-checked={selected}
                        onClick={() => handleSelectOption(opt.id)}
                        className={`w-full text-left min-h-[52px] px-4 py-3 border flex items-start gap-3 transition-colors ${
                          bknClassic
                            ? selected
                              ? "rounded-md border-[#1D4ED8] bg-[#EFF6FF] ring-1 ring-[#1D4ED8] text-[#0F172A]"
                              : "rounded-md border-[#CBD5E1] bg-white hover:bg-[#F8FAFC] hover:border-[#1D4ED8] text-[#111827]"
                            : selected
                              ? "rounded-xl border-[#117560] bg-[#EBF3EF] dark:bg-[#172420] ring-1 ring-[#117560]"
                              : "rounded-xl border-[#E5E3DB] dark:border-[#25302C] bg-white dark:bg-[#131917] hover:border-[#117560]"
                        }`}
                      >
                        <span
                          className={`w-7 h-7 flex items-center justify-center text-xs font-bold shrink-0 ${
                            bknClassic
                              ? selected
                                ? "rounded-full bg-[#1D4ED8] text-white"
                                : "rounded-full bg-[#F1F5F9] border border-[#94A3B8] text-[#1E293B]"
                              : selected
                                ? "rounded-lg bg-[#117560] text-white"
                                : "rounded-lg bg-[#F3F2EC] dark:bg-[#1B2320] border border-[#E5E3DB] dark:border-[#25302C]"
                          }`}
                        >
                          {opt.label}
                        </span>
                        <span className="text-sm leading-relaxed pt-0.5">{opt.content}</span>
                      </button>
                    );
                  })}
                </fieldset>
              );
            })()}
          </div>

          <div
            className={`pt-4 border-t flex flex-col sm:flex-row sm:flex-wrap sm:items-center sm:justify-between gap-2.5 ${
              bknClassic ? "border-[#CBD5E1]" : "border-[#E5E3DB] dark:border-[#25302C]"
            }`}
          >
            {/* Utility tools row on mobile; inline group on sm+ */}
            <div className="flex flex-wrap items-center gap-2 sm:order-2">
              <button
                type="button"
                disabled={undoStack.length === 0}
                onClick={handleUndo}
                title="Kembalikan perubahan jawaban terakhir (Ctrl+Z atau U)"
                className={`flex-1 sm:flex-none inline-flex items-center justify-center min-h-[44px] px-3.5 border disabled:opacity-45 text-xs sm:text-sm font-semibold transition-colors ${
                  bknClassic
                    ? "rounded-md border-[#CBD5E1] bg-[#F8FAFC] text-[#1E293B] hover:border-[#1D4ED8]"
                    : "rounded-xl border-[#E5E3DB] dark:border-[#25302C] bg-white dark:bg-[#1B2320] text-[#101A17] dark:text-slate-100 hover:border-[#117560] active:bg-[#F3F2EC] dark:active:bg-[#1E312B]"
                }`}
              >
                Undo{undoStack.length > 0 ? ` (${undoStack.length})` : ""}
              </button>

              {currentState.selectedOptionId && (
                <button
                  type="button"
                  onClick={handleClearOption}
                  title="Kosongkan pilihan pada soal ini (Backspace)"
                  className={`flex-1 sm:flex-none inline-flex items-center justify-center min-h-[44px] px-3.5 border text-xs sm:text-sm font-semibold transition-colors ${
                    bknClassic
                      ? "rounded-md border-[#CBD5E1] bg-white text-[#475569] hover:border-[#DC2626] hover:text-[#DC2626]"
                      : "rounded-xl border-[#E5E3DB] dark:border-[#25302C] bg-white dark:bg-[#1B2320] text-[#3B4A45] dark:text-slate-300 hover:border-rose-400 hover:text-[#B91C1C] dark:hover:text-[#F87171] active:bg-rose-50 dark:active:bg-rose-950/40"
                  }`}
                >
                  Kosongkan
                </button>
              )}

              <button
                type="button"
                onClick={handleToggleFlag}
                aria-pressed={currentState.isFlagged}
                className={`flex-1 sm:flex-none inline-flex items-center justify-center gap-1.5 min-h-[44px] px-3.5 sm:px-4 border text-xs sm:text-sm font-semibold transition-colors active:scale-[0.99] ${
                  bknClassic
                    ? currentState.isFlagged
                      ? "rounded-md bg-[#D97706] border-[#D97706] text-white"
                      : "rounded-md bg-[#FEF3C7] border-[#F59E0B] text-[#92400E] hover:bg-[#FDE68A]"
                    : currentState.isFlagged
                      ? "rounded-xl bg-[#FEF3C7] dark:bg-amber-950/60 border-amber-400 text-[#92400E] dark:text-[#FACC15]"
                      : "rounded-xl border-[#E5E3DB] dark:border-[#25302C] hover:border-amber-400"
                }`}
              >
                <IconFlag aria-hidden="true" className="w-4 h-4 shrink-0" />
                <span>{currentState.isFlagged ? "Ditandai Ragu" : "Ragu-ragu"}</span>
              </button>
            </div>

            {/* Primary navigation row locked 50/50 on mobile; split edges on sm+ */}
            <div className="grid grid-cols-2 sm:contents gap-2.5">
              <button
                type="button"
                disabled={currentIdx === 0}
                onClick={() => setCurrentIdx((i) => Math.max(0, i - 1))}
                className={`sm:order-1 inline-flex items-center justify-center min-h-[46px] sm:min-h-[44px] px-4 border disabled:opacity-45 text-sm font-semibold transition-colors ${
                  bknClassic
                    ? "rounded-md border-[#CBD5E1] bg-[#F8FAFC] text-[#1E293B] hover:border-[#1D4ED8]"
                    : "rounded-xl border-[#E5E3DB] dark:border-[#25302C] bg-white dark:bg-[#1B2320] hover:border-[#117560] active:bg-[#F3F2EC] dark:active:bg-[#1E312B]"
                }`}
              >
                Sebelumnya
              </button>

              {currentIdx < questions.length - 1 ? (
                <button
                  type="button"
                  onClick={() => setCurrentIdx((i) => Math.min(questions.length - 1, i + 1))}
                  className={`sm:order-3 inline-flex items-center justify-center min-h-[46px] sm:min-h-[44px] px-4 sm:px-5 text-white text-sm font-semibold transition-all ${
                    bknClassic
                      ? "rounded-md bg-[#1D4ED8] hover:bg-[#1E40AF]"
                      : "rounded-xl bg-[#117560] hover:bg-[#0D5D4C] active:bg-[#0D5D4C] active:scale-[0.99]"
                  }`}
                >
                  {bknClassic
                    ? currentState.selectedOptionId
                      ? "Simpan dan Lanjutkan"
                      : "Lewatkan Soal Ini"
                    : "Simpan & Lanjut"}
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => {
                    setReviewTab(emptyCount > 0 ? "empty" : flaggedCount > 0 ? "flagged" : "all");
                    setConfirmOpen(true);
                  }}
                  className={`sm:order-3 inline-flex items-center justify-center min-h-[46px] sm:min-h-[44px] px-4 sm:px-5 text-white text-sm font-semibold transition-all ${
                    bknClassic
                      ? "rounded-md bg-[#15803D] hover:bg-green-800"
                      : "rounded-xl bg-[#15803D] hover:bg-green-800 active:bg-green-900 active:scale-[0.99]"
                  }`}
                >
                  Review &amp; Selesai
                </button>
              )}
            </div>
          </div>
        </section>

        {/* Right: Navigation Grid (visible on Tablet md+ and Desktop; drawer on Mobile) */}
        <aside
          className={`hidden md:block md:col-span-5 lg:col-span-4 p-5 space-y-5 h-fit sticky top-20 ${
            bknClassic
              ? "bg-white border-2 border-[#CBD5E1] rounded-md shadow-xs"
              : "bg-white dark:bg-[#131917] border border-[#E5E3DB] dark:border-[#25302C] rounded-2xl"
          }`}
        >
          <div className="grid grid-cols-3 gap-2 text-center">
            <div
              className={`p-2.5 rounded-xl ${
                bknClassic ? "bg-[#DCFCE7] border border-[#86EFAC]" : "bg-[#E0F2FE] dark:bg-sky-950/50"
              }`}
            >
              <p
                className={`text-lg font-extrabold tabular-nums ${
                  bknClassic ? "text-[#15803D]" : "text-[#0369A1] dark:text-[#38BDF8]"
                }`}
              >
                {answeredCount}
              </p>
              <p
                className={`text-xs font-medium ${
                  bknClassic ? "text-[#15803D]" : "text-[#0369A1] dark:text-[#38BDF8]"
                }`}
              >
                Dijawab
              </p>
            </div>
            <div
              className={`p-2.5 rounded-xl ${
                bknClassic ? "bg-[#FEF3C7] border border-[#FCD34D]" : "bg-[#FEF3C7] dark:bg-amber-950/40"
              }`}
            >
              <p className="text-lg font-extrabold tabular-nums text-[#92400E] dark:text-[#FACC15]">
                {flaggedCount}
              </p>
              <p className="text-xs font-medium text-[#92400E] dark:text-[#FACC15]">Ragu</p>
            </div>
            <div
              className={`p-2.5 rounded-xl ${
                bknClassic ? "bg-[#FEE2E2] border border-[#FCA5A5]" : "bg-[#F3F2EC] dark:bg-[#1B2320]"
              }`}
            >
              <p
                className={`text-lg font-extrabold tabular-nums ${
                  bknClassic ? "text-[#DC2626]" : "text-[#3B4A45] dark:text-[#9FB2AA]"
                }`}
              >
                {emptyCount}
              </p>
              <p
                className={`text-xs font-medium ${
                  bknClassic ? "text-[#DC2626]" : "text-[#3B4A45] dark:text-[#9FB2AA]"
                }`}
              >
                Kosong
              </p>
            </div>
          </div>

          <div>
            <h2 className="text-sm font-bold mb-3">
              Navigasi Nomor Soal ({questions.length} soal)
            </h2>
            <div
              className={`grid gap-1.5 max-h-[380px] overflow-y-auto pr-1 ${
                bknClassic
                  ? "grid-cols-5 lg:grid-cols-6 xl:grid-cols-7"
                  : "grid-cols-5 sm:grid-cols-6 lg:grid-cols-5 gap-2"
              }`}
            >
              {questions.map((q, idx) => {
                const st = answers[q.id];
                let styleCls = bknClassic
                  ? "bg-[#DC2626] border-[#B91C1C] text-white"
                  : "bg-[#F3F2EC] dark:bg-[#1B2320] border-[#E5E3DB] dark:border-[#25302C] text-[#101A17] dark:text-slate-200";
                if (st?.isFlagged) {
                  styleCls = bknClassic
                    ? "bg-[#D97706] border-[#B45309] text-white"
                    : "bg-[#FEF3C7] dark:bg-amber-900/60 border-amber-400 text-[#92400E] dark:text-[#FACC15]";
                } else if (st?.selectedOptionId) {
                  styleCls = bknClassic
                    ? "bg-[#15803D] border-[#166534] text-white"
                    : "bg-[#0284C7] border-[#0284C7] text-white";
                }
                const activeCls =
                  idx === currentIdx
                    ? bknClassic
                      ? "ring-2 ring-[#0B3B6E] ring-offset-2 ring-offset-white"
                      : "ring-2 ring-[#117560] dark:ring-[#5EEAD4] ring-offset-2 ring-offset-white dark:ring-offset-[#131917]"
                    : "";
                return (
                  <button
                    key={q.id}
                    type="button"
                    onClick={() => setCurrentIdx(idx)}
                    aria-label={`Pindah ke soal nomor ${q.orderNumber}`}
                    aria-current={idx === currentIdx ? "step" : undefined}
                    className={`min-h-[44px] ${bknClassic ? "rounded-sm" : "rounded-lg"} border text-xs font-bold tabular-nums transition-colors ${styleCls} ${activeCls}`}
                  >
                    {q.orderNumber}
                  </button>
                );
              })}
            </div>
          </div>

          <div
            className={`pt-3 border-t text-xs space-y-1 ${
              bknClassic
                ? "border-[#CBD5E1] text-[#475569]"
                : "border-[#E5E3DB] dark:border-[#25302C] text-[#3B4A45] dark:text-[#9FB2AA]"
            }`}
          >
            <p className={`font-semibold ${bknClassic ? "text-[#0F172A]" : "text-[#101A17] dark:text-slate-200"}`}>
              Pintasan Keyboard:
            </p>
            <p>
              A sampai E pilih jawaban, U / Ctrl+Z untuk Undo, Backspace untuk kosongkan, R untuk
              ragu-ragu, Panah Kiri/Kanan pindah soal.
            </p>
          </div>
        </aside>
      </main>

      {/* Mobile Question Navigator Drawer */}
      {mobileNavOpen && (
        <div
          className="md:hidden fixed inset-0 z-50 flex items-end bg-slate-900/60"
          role="dialog"
          aria-modal="true"
          aria-label="Navigasi nomor soal"
        >
          <div className="w-full max-h-[80vh] overflow-y-auto bg-white dark:bg-[#131917] rounded-t-2xl p-5 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-base font-extrabold">Navigasi Nomor Soal</h2>
              <button
                type="button"
                onClick={() => setMobileNavOpen(false)}
                className="min-h-[44px] px-3 rounded-lg border border-[#E5E3DB] dark:border-[#25302C] text-xs font-bold"
              >
                Tutup
              </button>
            </div>
            <div className="grid grid-cols-5 gap-2">
              {questions.map((q, idx) => {
                const st = answers[q.id];
                let styleCls = bknClassic
                  ? "bg-[#DC2626] border-[#B91C1C] text-white"
                  : "bg-[#F3F2EC] dark:bg-[#1B2320] border-[#E5E3DB] dark:border-[#25302C] text-[#101A17] dark:text-slate-200";
                if (st?.isFlagged) {
                  styleCls = bknClassic
                    ? "bg-[#D97706] border-[#B45309] text-white"
                    : "bg-[#FEF3C7] dark:bg-amber-900/60 border-amber-400 text-[#92400E] dark:text-[#FACC15]";
                } else if (st?.selectedOptionId) {
                  styleCls = bknClassic
                    ? "bg-[#15803D] border-[#166534] text-white"
                    : "bg-[#0284C7] border-[#0284C7] text-white";
                }
                const activeCls =
                  idx === currentIdx
                    ? bknClassic
                      ? "ring-2 ring-[#0B3B6E]"
                      : "ring-2 ring-[#117560] dark:ring-[#5EEAD4]"
                    : "";
                return (
                  <button
                    key={q.id}
                    type="button"
                    onClick={() => {
                      setCurrentIdx(idx);
                      setMobileNavOpen(false);
                    }}
                    className={`min-h-[44px] ${bknClassic ? "rounded-sm" : "rounded-lg"} border text-xs font-bold tabular-nums ${styleCls} ${activeCls}`}
                  >
                    {q.orderNumber}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* Pre-Submit Answer Review & Confirmation Modal */}
      {confirmOpen && (() => {
        const reviewList = questions
          .map((q, idx) => {
            const st = answers[q.id];
            const chosenOpt = q.options.find((o) => o.id === st?.selectedOptionId);
            return {
              q,
              idx,
              chosenLabel: chosenOpt?.label ?? null,
              isFlagged: Boolean(st?.isFlagged),
            };
          })
          .filter((item) => {
            if (reviewTab === "empty") return !item.chosenLabel;
            if (reviewTab === "flagged") return item.isFlagged;
            if (reviewTab === "answered") return Boolean(item.chosenLabel);
            return true;
          });

        return (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-slate-900/65"
            role="dialog"
            aria-modal="true"
            aria-labelledby="confirm-submit-title"
          >
            <div className="w-full max-w-2xl max-h-[88vh] flex flex-col bg-white dark:bg-[#131917] border border-[#E5E3DB] dark:border-[#25302C] rounded-2xl shadow-xl overflow-hidden">
              <div className="px-5 py-4 border-b border-[#E5E3DB] dark:border-[#25302C] flex items-center justify-between gap-3">
                <div>
                  <h2 id="confirm-submit-title" className="text-base sm:text-lg font-extrabold">
                    Review Jawaban Sebelum Kumpulkan
                  </h2>
                  <p className="text-xs text-[#3B4A45] dark:text-[#9FB2AA] mt-0.5">
                    Klik nomor soal di bawah jika ingin memeriksa atau mengubah jawaban sebelum dinilai.
                    {attemptNumber === 1 && " Percobaan #1 tercatat di Leaderboard."}
                  </p>
                </div>
                <button
                  type="button"
                  disabled={submitting}
                  onClick={() => setConfirmOpen(false)}
                  aria-label="Tutup ringkasan jawaban"
                  className="min-h-[44px] min-w-[44px] rounded-lg border border-[#E5E3DB] dark:border-[#25302C] inline-flex items-center justify-center text-[#3B4A45] dark:text-slate-300 hover:border-[#117560] shrink-0"
                >
                  <IconClose className="w-4 h-4" />
                </button>
              </div>

              <div className="p-5 space-y-4 overflow-y-auto flex-1">
                {/* Summary Counters */}
                <div className="grid grid-cols-3 gap-2.5 text-center">
                  <div className="p-3 rounded-xl bg-[#DCFCE7] dark:bg-green-950/40">
                    <p className="text-xl font-extrabold tabular-nums text-[#15803D] dark:text-[#4ADE80]">
                      {answeredCount}
                    </p>
                    <p className="text-xs font-semibold text-[#15803D] dark:text-[#4ADE80]">
                      Dijawab
                    </p>
                  </div>
                  <div className="p-3 rounded-xl bg-[#FEF3C7] dark:bg-amber-950/40">
                    <p className="text-xl font-extrabold tabular-nums text-[#92400E] dark:text-[#FACC15]">
                      {flaggedCount}
                    </p>
                    <p className="text-xs font-semibold text-[#92400E] dark:text-[#FACC15]">
                      Ragu-ragu
                    </p>
                  </div>
                  <div className="p-3 rounded-xl bg-[#F3F2EC] dark:bg-[#1B2320]">
                    <p className="text-xl font-extrabold tabular-nums text-[#3B4A45] dark:text-[#9FB2AA]">
                      {emptyCount}
                    </p>
                    <p className="text-xs font-semibold text-[#3B4A45] dark:text-[#9FB2AA]">
                      Kosong
                    </p>
                  </div>
                </div>

                {/* Filter Tabs */}
                <div className="flex flex-wrap items-center gap-2" role="tablist" aria-label="Filter ringkasan jawaban">
                  {[
                    { id: "all" as const, label: `Semua (${questions.length})` },
                    { id: "empty" as const, label: `Kosong (${emptyCount})` },
                    { id: "flagged" as const, label: `Ragu (${flaggedCount})` },
                    { id: "answered" as const, label: `Dijawab (${answeredCount})` },
                  ].map((tab) => (
                    <button
                      key={tab.id}
                      type="button"
                      role="tab"
                      aria-selected={reviewTab === tab.id}
                      onClick={() => setReviewTab(tab.id)}
                      className={`inline-flex items-center justify-center min-h-[44px] px-3.5 rounded-lg text-xs font-bold border transition-colors ${
                        reviewTab === tab.id
                          ? "bg-[#117560] border-[#117560] text-white"
                          : "bg-[#F3F2EC] dark:bg-[#1B2320] border-[#E5E3DB] dark:border-[#25302C] text-[#101A17] dark:text-slate-200 hover:border-[#117560]"
                      }`}
                    >
                      {tab.label}
                    </button>
                  ))}
                </div>

                {/* Clickable Question Jump Grid */}
                {reviewList.length === 0 ? (
                  <div className="p-6 rounded-xl bg-[#F3F2EC] dark:bg-[#1B2320] text-center text-xs font-semibold text-[#3B4A45] dark:text-[#9FB2AA]">
                    Tidak ada soal pada kategori ini.
                  </div>
                ) : (
                  <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2">
                    {reviewList.map((item) => (
                      <button
                        key={`rev-${item.q.id}`}
                        type="button"
                        onClick={() => {
                          setCurrentIdx(item.idx);
                          setConfirmOpen(false);
                        }}
                        className={`min-h-[44px] px-3 py-2 rounded-xl border text-left flex items-center justify-between gap-2 transition-colors hover:border-[#117560] ${
                          item.isFlagged
                            ? "bg-[#FEF3C7]/60 dark:bg-amber-950/40 border-amber-300 dark:border-amber-700"
                            : item.chosenLabel
                              ? "bg-[#DCFCE7]/50 dark:bg-green-950/30 border-green-300 dark:border-green-800"
                              : "bg-[#FAF9F5] dark:bg-[#1B2320] border-[#E5E3DB] dark:border-[#25302C]"
                        }`}
                      >
                        <div className="min-w-0">
                          <p className="text-xs font-extrabold tabular-nums text-[#101A17] dark:text-white">
                            No. {item.q.orderNumber}
                          </p>
                          <p className="text-[10px] font-semibold text-[#3B4A45] dark:text-[#9FB2AA] truncate">
                            {item.q.subtestCode}
                          </p>
                        </div>
                        <span
                          className={`px-2 py-0.5 rounded text-[11px] font-extrabold tabular-nums shrink-0 ${
                            item.chosenLabel
                              ? "bg-[#15803D] text-white"
                              : "bg-slate-200 dark:bg-slate-700 text-[#3B4A45] dark:text-slate-200"
                          }`}
                        >
                          {item.chosenLabel ? item.chosenLabel : "-"}
                        </span>
                      </button>
                    ))}
                  </div>
                )}

                {submitError && (
                  <p role="alert" className="text-xs font-semibold text-[#B91C1C] dark:text-[#F87171]">
                    {submitError}
                  </p>
                )}
              </div>

              <div className="px-5 py-4 border-t border-[#E5E3DB] dark:border-[#25302C] flex flex-wrap items-center justify-between gap-2.5 bg-[#FAF9F5] dark:bg-[#0C100F]">
                <button
                  type="button"
                  disabled={submitting}
                  onClick={() => setConfirmOpen(false)}
                  className="min-h-[44px] px-4 rounded-lg border border-[#E5E3DB] dark:border-[#25302C] bg-white dark:bg-[#1B2320] text-[#101A17] dark:text-slate-100 text-sm font-semibold"
                >
                  Kembali Kerjakan
                </button>
                <HoldToConfirmButton
                  onConfirm={submitExam}
                  disabled={submitting}
                  busy={submitting}
                  idleLabel="Tahan 1 Detik untuk Kumpulkan"
                  holdingLabel="Tetap tahan..."
                  busyLabel="Menghitung skor..."
                  durationMs={1000}
                />
              </div>
            </div>
          </div>
        );
      })()}

      {/* Digital Scratchpad Panel */}
      <ScratchpadPanel
        open={scratchOpen}
        value={scratchText}
        onChange={setScratchText}
        onClose={() => setScratchOpen(false)}
      />

      {/* Strict Mode: Floating Local Webcam Monitor (Bottom-Right) */}
      {strictMode && strictReady && (
        <div
          className={`fixed bottom-4 right-4 z-40 w-40 sm:w-48 rounded-2xl overflow-hidden bg-[#131917] border-2 shadow-2xl pointer-events-none ${
            cameraBlankSec >= 10 ? "border-amber-400" : "border-emerald-500"
          }`}
        >
          <div className="relative h-24 sm:h-28 bg-slate-950">
            <video
              ref={miniVideoRef}
              autoPlay
              playsInline
              muted
              className="w-full h-full object-cover scale-x-[-1]"
            />
            <span className="absolute top-1.5 left-1.5 px-1.5 py-0.5 rounded bg-black/70 text-[9px] font-extrabold text-emerald-400 inline-flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
              ON-CAM LOKAL
            </span>
          </div>
          {cameraBlankSec >= 10 && (
            <div className="px-2 py-1 bg-amber-500 text-[#101A17] text-[10px] font-extrabold leading-tight">
              Kamera gelap/blank! Perbaiki dalam {Math.max(0, 60 - cameraBlankSec)} dtk
            </div>
          )}
          <div className="px-2 py-1 flex items-center justify-between text-[10px] font-extrabold text-white">
            <span>Mode Ketat</span>
            <span className={violationCount > 0 ? "text-rose-400" : "text-[#5EEAD4]"}>
              {violationCount}/3
            </span>
          </div>
        </div>
      )}

      {/* Strict Mode: Violation Warning Overlay */}
      {strictMode && violationAlert && (
        <div
          role="alertdialog"
          aria-modal="true"
          className="fixed inset-0 z-50 bg-rose-950/85 backdrop-blur-xs flex items-center justify-center p-4"
        >
          <div className="w-full max-w-md rounded-2xl bg-white dark:bg-[#131917] border-2 border-rose-500 p-6 space-y-4 shadow-2xl text-center">
            <div className="inline-flex items-center justify-center gap-1.5 px-3 py-1 rounded-full bg-rose-600 text-white text-xs font-extrabold">
              <IconShield className="w-3.5 h-3.5 shrink-0" />
              <span>PELANGGARAN MODE KETAT ({violationAlert.count}/3)</span>
            </div>
            <h2 className="text-lg font-extrabold text-[#101A17] dark:text-white">
              {violationAlert.autoSubmitting
                ? "Batas Pelanggaran Tercapai!"
                : violationAlert.count === 2
                ? "Peringatan Terakhir!"
                : "Fokus Kembali ke Ruang Ujian!"}
            </h2>
            <p className="text-sm text-[#3B4A45] dark:text-slate-300 leading-relaxed">
              {violationAlert.reason}
            </p>
            {violationAlert.autoSubmitting ? (
              <p className="text-xs font-extrabold text-rose-600 dark:text-rose-400">
                Ujian sedang dikumpulkan secara otomatis dan status Terverifikasi dicabut...
              </p>
            ) : (
              <button
                type="button"
                onClick={async () => {
                  setViolationAlert(null);
                  if (fullscreenSupported && !document.fullscreenElement) {
                    await toggleFullscreen();
                  }
                }}
                className="w-full min-h-[44px] rounded-xl bg-[#117560] hover:bg-[#0D5D4C] dark:bg-[#5EEAD4] dark:hover:bg-[#34D8C1] text-white dark:text-[#0C100F] text-sm font-semibold transition-colors"
              >
                Kembali ke Layar Penuh &amp; Lanjutkan Ujian
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
