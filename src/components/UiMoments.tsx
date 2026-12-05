"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";

/* ============================================================================
 * 1. Animated Circle Check & Download Ring Icon (for PNG / PDF / Copy buttons)
 * ============================================================================ */
export function AnimatedCheckIcon({
  checked = true,
  className = "w-4 h-4",
}: {
  checked?: boolean;
  className?: string;
}) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 20 20"
      fill="none"
      className={className}
    >
      <circle
        cx="10"
        cy="10"
        r="8.25"
        stroke="currentColor"
        strokeWidth="1.8"
        style={{
          strokeDasharray: 52,
          strokeDashoffset: checked ? 0 : 52,
          transition: "stroke-dashoffset 260ms cubic-bezier(0.22, 1, 0.36, 1)",
        }}
      />
      <path
        d="M6.4 10.3L8.8 12.7L13.7 7.6"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        style={{
          strokeDasharray: 16,
          strokeDashoffset: checked ? 0 : 16,
          transition: "stroke-dashoffset 220ms cubic-bezier(0.22, 1, 0.36, 1) 80ms",
        }}
      />
    </svg>
  );
}

export function DownloadRingIcon({
  state,
  className = "w-4 h-4",
}: {
  state: "idle" | "loading" | "done";
  className?: string;
}) {
  if (state === "done") {
    return <AnimatedCheckIcon checked className={className} />;
  }

  if (state === "loading") {
    return (
      <svg
        aria-hidden="true"
        viewBox="0 0 20 20"
        fill="none"
        className={`${className} animate-spin`}
      >
        <circle
          cx="10"
          cy="10"
          r="7.5"
          stroke="currentColor"
          strokeWidth="2.2"
          opacity="0.25"
        />
        <path
          d="M10 2.5A7.5 7.5 0 0 1 17.5 10"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
      </svg>
    );
  }

  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 20 20"
      fill="none"
      className={className}
    >
      <path
        d="M10 3.2v8.8m0 0-3.2-3.2M10 12l3.2-3.2M4 14.8h12"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/* ============================================================================
 * 2. CopyMorphIcon (Copy sheets morphing into AnimatedCheckIcon)
 * ============================================================================ */
export function CopyMorphIcon({
  copied,
  className = "w-4 h-4",
}: {
  copied: boolean;
  className?: string;
}) {
  return (
    <span className={`relative inline-flex items-center justify-center shrink-0 ${className}`}>
      <svg
        aria-hidden="true"
        viewBox="0 0 20 20"
        fill="none"
        className={`absolute inset-0 w-full h-full transition-all duration-200 ${
          copied ? "opacity-0 scale-75" : "opacity-100 scale-100"
        }`}
      >
        <rect
          x="7"
          y="7"
          width="9"
          height="9"
          rx="2"
          stroke="currentColor"
          strokeWidth="1.8"
        />
        <path
          d="M13 7V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
      </svg>
      <span
        className={`absolute inset-0 inline-flex items-center justify-center transition-all duration-200 ${
          copied ? "opacity-100 scale-100" : "opacity-0 scale-75"
        }`}
      >
        <AnimatedCheckIcon checked={copied} className="w-full h-full" />
      </span>
    </span>
  );
}

/* ============================================================================
 * 3. AnimatedBellIcon (Ringing swing on ON + diagonal mute slash on OFF)
 * ============================================================================ */
export function AnimatedBellIcon({
  enabled,
  ringKey,
  className = "w-4 h-4",
}: {
  enabled: boolean;
  ringKey: number;
  className?: string;
}) {
  return (
    <span className={`relative inline-flex items-center justify-center shrink-0 ${className}`}>
      <svg
        key={enabled ? `on-${ringKey}` : "off"}
        aria-hidden="true"
        viewBox="0 0 20 20"
        fill="none"
        className={`w-full h-full ${enabled && ringKey > 0 ? "cpns-bell-ring" : ""}`}
      >
        <path
          d="M15 13.5H5c.9-.9 1.5-2.1 1.5-3.6V8.5a3.5 3.5 0 1 1 7 0v1.4c0 1.5.6 2.7 1.5 3.6Z"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M8.5 15.8a1.7 1.7 0 0 0 3 0"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinecap="round"
        />
        {/* Active status dot */}
        <circle
          cx="15.2"
          cy="4.8"
          r="2.2"
          fill="currentColor"
          style={{
            transformOrigin: "15.2px 4.8px",
            transform: enabled ? "scale(1)" : "scale(0)",
            transition: "transform 180ms cubic-bezier(0.22, 1, 0.36, 1)",
          }}
        />
        {/* Mute diagonal slash */}
        <path
          d="M3.5 3.5L16.5 16.5"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          style={{
            strokeDasharray: 20,
            strokeDashoffset: enabled ? 20 : 0,
            transition: "stroke-dashoffset 200ms cubic-bezier(0.22, 1, 0.36, 1)",
          }}
        />
      </svg>
    </span>
  );
}

/* ============================================================================
 * 4. StrokeCheckboxVisual (Native sr-only checkbox paired with SVG draw-in)
 * ============================================================================ */
export function StrokeCheckboxVisual({ checked }: { checked: boolean }) {
  return (
    <span
      aria-hidden="true"
      className={`mt-0.5 w-6 h-6 rounded-lg border-2 inline-flex items-center justify-center shrink-0 transition-colors duration-200 peer-focus-visible:ring-2 peer-focus-visible:ring-[#117560] peer-focus-visible:ring-offset-2 dark:peer-focus-visible:ring-offset-[#131917] ${
        checked
          ? "bg-[#15803D] dark:bg-[#22C55E] border-[#15803D] dark:border-[#22C55E] text-white dark:text-[#052E16]"
          : "bg-white dark:bg-[#131917] border-[#E5E3DB] dark:border-[#62786F] text-transparent"
      }`}
    >
      <svg viewBox="0 0 16 16" fill="none" className="w-3.5 h-3.5">
        <path
          d="M3.2 8.4L6.5 11.6L12.8 4.8"
          stroke="currentColor"
          strokeWidth="2.3"
          strokeLinecap="round"
          strokeLinejoin="round"
          style={{
            strokeDasharray: 16,
            strokeDashoffset: checked ? 0 : 16,
            transition: "stroke-dashoffset 240ms cubic-bezier(0.22, 1, 0.36, 1)",
          }}
        />
      </svg>
    </span>
  );
}

/* ============================================================================
 * 5. RoomCodeShakeInput (6-slot code input with paste extract & error shake)
 * ============================================================================ */
function extractRoomCode(raw: string, maxLen: number): string {
  const trimmed = raw.trim();
  const match = trimmed.match(/\/duel\/([A-Za-z0-9]{4,10})/i);
  const source = match ? match[1] : trimmed;
  return source
    .toUpperCase()
    .replace(/[^A-Z0-9]/g, "")
    .slice(0, maxLen);
}

export function RoomCodeShakeInput({
  value,
  onChange,
  shakeKey,
  hasError,
  length = 6,
  idPrefix = "duel-code",
}: {
  value: string;
  onChange: (nextCode: string) => void;
  shakeKey: number;
  hasError: boolean;
  length?: number;
  idPrefix?: string;
}) {
  const inputRefs = useRef<Array<HTMLInputElement | null>>([]);
  const clean = extractRoomCode(value, length);
  const chars = Array.from({ length }, (_, idx) => clean[idx] || "");
  const isComplete = clean.length === length && !hasError;

  const focusSlot = (idx: number) => {
    const clamped = Math.max(0, Math.min(length - 1, idx));
    inputRefs.current[clamped]?.focus();
    inputRefs.current[clamped]?.select();
  };

  const setSlotChar = (idx: number, raw: string) => {
    const extracted = extractRoomCode(raw, length);
    if (extracted.length > 1) {
      onChange(extracted);
      focusSlot(Math.min(length - 1, extracted.length));
      return;
    }

    const next = [...chars];
    next[idx] = extracted[0] || "";
    const joined = next.join("").slice(0, length);
    onChange(joined);
    if (extracted.length === 1 && idx < length - 1) {
      focusSlot(idx + 1);
    }
  };

  const handleKeyDown = (idx: number, e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Backspace") {
      if (!chars[idx] && idx > 0) {
        e.preventDefault();
        const next = [...chars];
        next[idx - 1] = "";
        onChange(next.join(""));
        focusSlot(idx - 1);
      }
    } else if (e.key === "ArrowLeft" && idx > 0) {
      e.preventDefault();
      focusSlot(idx - 1);
    } else if (e.key === "ArrowRight" && idx < length - 1) {
      e.preventDefault();
      focusSlot(idx + 1);
    }
  };

  const handlePaste = (e: React.ClipboardEvent<HTMLInputElement>) => {
    e.preventDefault();
    const pasted = extractRoomCode(e.clipboardData.getData("text"), length);
    if (!pasted) return;
    onChange(pasted);
    focusSlot(Math.min(length - 1, pasted.length - 1));
  };

  return (
    <fieldset className="space-y-1.5">
      <legend className="text-xs font-bold text-[#3B4A45] dark:text-[#9FB2AA]">
        Kode Room ({length} karakter, bisa langsung tempel/paste)
      </legend>
      <div
        key={shakeKey > 0 ? `shake-${shakeKey}` : "idle"}
        className={`grid grid-cols-6 gap-1.5 sm:gap-2 ${shakeKey > 0 ? "cpns-code-shake" : ""}`}
      >
        {chars.map((ch, idx) => (
          <input
            key={idx}
            ref={(el) => {
              inputRefs.current[idx] = el;
            }}
            id={idx === 0 ? `${idPrefix}-input` : `${idPrefix}-slot-${idx + 1}`}
            type="text"
            inputMode="text"
            autoComplete="off"
            autoCapitalize="characters"
            spellCheck={false}
            maxLength={length}
            value={ch}
            aria-label={`Karakter kode room ke-${idx + 1} dari ${length}`}
            aria-invalid={hasError ? "true" : undefined}
            onChange={(e) => setSlotChar(idx, e.target.value)}
            onKeyDown={(e) => handleKeyDown(idx, e)}
            onPaste={handlePaste}
            placeholder={idx === 0 ? "K" : idx === 1 ? "7" : idx === 2 ? "P" : idx === 3 ? "9" : idx === 4 ? "M" : "2"}
            className={`w-full min-h-[50px] sm:min-h-[54px] rounded-xl border-2 text-center font-mono text-lg sm:text-xl font-extrabold uppercase tabular-nums transition-colors ${
              hasError
                ? "border-[#B91C1C] dark:border-[#F87171] bg-[#FEE2E2]/50 dark:bg-red-950/40 text-[#B91C1C] dark:text-[#FCA5A5]"
                : isComplete
                  ? "border-[#15803D] dark:border-[#4ADE80] bg-[#DCFCE7]/50 dark:bg-emerald-950/40 text-[#15803D] dark:text-[#4ADE80]"
                  : ch
                    ? "border-[#117560] bg-[#EBF3EF]/60 dark:bg-[#172420]/60 text-[#101A17] dark:text-white"
                    : "border-[#7B8C84] dark:border-[#62786F] bg-[#F3F2EC] dark:bg-[#131917] text-[#101A17] dark:text-white placeholder:text-slate-400/50 dark:placeholder:text-slate-600"
            }`}
          />
        ))}
      </div>
    </fieldset>
  );
}

/* ============================================================================
 * 6. HoldToConfirmButton (Press & hold 1s on touch/mouse, 2-step on keyboard)
 * ============================================================================ */
export function HoldToConfirmButton({
  onConfirm,
  disabled = false,
  busy = false,
  idleLabel = "Tahan 1 Detik untuk Kumpulkan",
  holdingLabel = "Tetap tahan...",
  busyLabel = "Menghitung skor...",
  durationMs = 1000,
  className = "",
}: {
  onConfirm: () => void;
  disabled?: boolean;
  busy?: boolean;
  idleLabel?: string;
  holdingLabel?: string;
  busyLabel?: string;
  durationMs?: number;
  className?: string;
}) {
  const [holding, setHolding] = useState(false);
  const [progress, setProgress] = useState(0);
  const [keyboardArmed, setKeyboardArmed] = useState(false);

  const rafRef = useRef<number | null>(null);
  const startTsRef = useRef<number>(0);
  const firedRef = useRef<boolean>(false);
  const armTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const cancelHold = useCallback(() => {
    if (rafRef.current !== null) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
    setHolding(false);
    setProgress(0);
  }, []);

  useEffect(() => {
    return () => {
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
      if (armTimerRef.current) clearTimeout(armTimerRef.current);
    };
  }, []);

  const startHold = () => {
    if (disabled || busy) return;
    setKeyboardArmed(false);
    firedRef.current = false;
    setHolding(true);
    startTsRef.current = performance.now();

    const tick = (now: number) => {
      const elapsed = now - startTsRef.current;
      const pct = Math.min(100, (elapsed / durationMs) * 100);
      setProgress(pct);
      if (pct >= 100) {
        if (!firedRef.current) {
          firedRef.current = true;
          setHolding(false);
          setProgress(100);
          onConfirm();
        }
        return;
      }
      rafRef.current = requestAnimationFrame(tick);
    };
    rafRef.current = requestAnimationFrame(tick);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>) => {
    if (disabled || busy) return;
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      if (keyboardArmed) {
        if (armTimerRef.current) clearTimeout(armTimerRef.current);
        setKeyboardArmed(false);
        onConfirm();
      } else {
        setKeyboardArmed(true);
        if (armTimerRef.current) clearTimeout(armTimerRef.current);
        armTimerRef.current = setTimeout(() => setKeyboardArmed(false), 4000);
      }
    }
  };

  const label = busy
    ? busyLabel
    : holding
      ? holdingLabel
      : keyboardArmed
        ? "Tekan Enter/Spasi lagi untuk Kumpulkan"
        : idleLabel;

  return (
    <button
      type="button"
      disabled={disabled || busy}
      aria-busy={busy}
      onPointerDown={(e) => {
        if (e.button !== 0 && e.pointerType === "mouse") return;
        startHold();
      }}
      onPointerUp={cancelHold}
      onPointerLeave={cancelHold}
      onPointerCancel={cancelHold}
      onKeyDown={handleKeyDown}
      onContextMenu={(e) => e.preventDefault()}
      className={`relative overflow-hidden select-none inline-flex items-center justify-center min-h-[46px] px-5 rounded-xl bg-[#15803D] hover:bg-[#166534] disabled:opacity-60 text-white text-sm font-extrabold transition-colors ${className}`}
    >
      {/* Smooth fill progress track */}
      <span
        aria-hidden="true"
        className="absolute inset-y-0 left-0 bg-[#09473A]/45 pointer-events-none"
        style={{
          width: `${keyboardArmed ? 50 : progress}%`,
          transition: holding ? "none" : "width 180ms ease-out",
        }}
      />
      <span className="relative z-10 inline-flex items-center gap-2">
        {busy ? (
          <DownloadRingIcon state="loading" className="w-4 h-4 shrink-0" />
        ) : (
          <svg aria-hidden="true" viewBox="0 0 20 20" fill="none" className="w-4 h-4 shrink-0">
            <circle cx="10" cy="10" r="8" stroke="currentColor" strokeWidth="1.8" opacity="0.35" />
            <circle
              cx="10"
              cy="10"
              r="8"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              transform="rotate(-90 10 10)"
              style={{
                strokeDasharray: 50.3,
                strokeDashoffset: 50.3 * (1 - Math.max(keyboardArmed ? 0.5 : 0, progress / 100)),
              }}
            />
            <path
              d="M6.6 10.2L9 12.5L13.5 7.8"
              stroke="currentColor"
              strokeWidth="1.9"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        )}
        <span>{label}</span>
      </span>
    </button>
  );
}

/* ============================================================================
 * 7. ChatReasoningIndicator (Structured calm thinking status for AI Tutor)
 * ============================================================================ */
const REASONING_STEPS = [
  "Menganalisis pertanyaanmu...",
  "Menyusun konsep dan langkah cepat...",
  "Merapikan pembahasan siap baca...",
];

export function ChatReasoningIndicator({
  label = "Mimin AI Tutor",
}: {
  label?: string;
}) {
  const [stepIdx, setStepIdx] = useState(0);

  useEffect(() => {
    const t1 = setTimeout(() => setStepIdx(1), 1600);
    const t2 = setTimeout(() => setStepIdx(2), 3600);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, []);

  return (
    <div
      role="status"
      aria-live="polite"
      className="mr-auto max-w-[85%] sm:max-w-[72%] rounded-2xl rounded-bl-sm bg-[#F3F2EC] dark:bg-[#0C100F] border border-[#E5E3DB] dark:border-[#25302C] px-4 py-3 space-y-1.5"
    >
      <div className="flex items-center gap-2">
        <span className="inline-flex items-center gap-1" aria-hidden="true">
          <span
            className="w-1.5 h-1.5 rounded-full bg-[#117560] dark:bg-[#5EEAD4] cpns-dot-wave"
            style={{ animationDelay: "0ms" }}
          />
          <span
            className="w-1.5 h-1.5 rounded-full bg-[#117560] dark:bg-[#5EEAD4] cpns-dot-wave"
            style={{ animationDelay: "160ms" }}
          />
          <span
            className="w-1.5 h-1.5 rounded-full bg-[#117560] dark:bg-[#5EEAD4] cpns-dot-wave"
            style={{ animationDelay: "320ms" }}
          />
        </span>
        <span className="text-[11px] font-extrabold text-[#0F6855] dark:text-[#5EEAD4]">
          {label}
        </span>
      </div>
      <p className="text-xs font-semibold text-[#3B4A45] dark:text-[#9FB2AA]">
        {REASONING_STEPS[stepIdx]}
      </p>
    </div>
  );
}

/* ============================================================================
 * 8. StrictStepTrack (3-step animated verification track for Mode Ketat BKN)
 * ============================================================================ */
export function StrictStepTrack({
  steps,
}: {
  steps: Array<{ label: string; done: boolean }>;
}) {
  const doneCount = steps.filter((s) => s.done).length;
  const fillPct =
    steps.length > 1 ? Math.round((Math.max(0, doneCount - 1) / (steps.length - 1)) * 100) : 0;

  return (
    <div aria-label="Progres 3 langkah persiapan Mode Ketat" className="px-1 pt-1">
      <div className="relative flex items-center justify-between">
        {/* Background track */}
        <div className="absolute left-10 right-10 top-4 h-1 rounded-full bg-[#F3F2EC] dark:bg-[#25302C]" />
        {/* Active progress track */}
        <div
          className="absolute left-10 top-4 h-1 rounded-full bg-[#15803D] dark:bg-[#4ADE80] transition-all duration-300"
          style={{
            width: doneCount === steps.length ? "calc(100% - 5rem)" : `calc((100% - 5rem) * ${fillPct / 100})`,
          }}
        />
        {steps.map((step, idx) => (
          <div key={step.label} className="relative z-10 flex flex-col items-center gap-1.5">
            <span
              className={`w-8 h-8 rounded-full border-2 flex items-center justify-center text-xs font-extrabold tabular-nums transition-colors duration-200 ${
                step.done
                  ? "bg-[#15803D] dark:bg-[#22C55E] border-[#15803D] dark:border-[#22C55E] text-white dark:text-[#052E16]"
                  : "bg-white dark:bg-[#131917] border-[#E5E3DB] dark:border-[#62786F] text-[#3B4A45] dark:text-[#9FB2AA]"
              }`}
            >
              {step.done ? (
                <AnimatedCheckIcon checked className="w-4 h-4" />
              ) : (
                idx + 1
              )}
            </span>
            <span
              className={`text-[11px] font-bold text-center ${
                step.done
                  ? "text-[#15803D] dark:text-[#4ADE80]"
                  : "text-[#3B4A45] dark:text-[#9FB2AA]"
              }`}
            >
              {step.label}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ============================================================================
 * 9. OdometerStepper (Rolling digits + hold-to-accelerate + soft limit bump)
 * ============================================================================ */
export function OdometerStepper({
  id,
  label,
  value,
  min,
  max,
  step = 1,
  unit,
  onChange,
}: {
  id?: string;
  label: string;
  value: number;
  min: number;
  max: number;
  step?: number;
  unit?: string;
  onChange: (next: number) => void;
}) {
  const [dir, setDir] = useState<"up" | "down" | null>(null);
  const [bump, setBump] = useState<"left" | "right" | null>(null);
  const [rollKey, setRollKey] = useState(0);

  const valRef = useRef(value);
  valRef.current = value;
  const holdDelayRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const holdRepeatRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const stopHold = useCallback(() => {
    if (holdDelayRef.current) {
      clearTimeout(holdDelayRef.current);
      holdDelayRef.current = null;
    }
    if (holdRepeatRef.current) {
      clearInterval(holdRepeatRef.current);
      holdRepeatRef.current = null;
    }
  }, []);

  useEffect(() => stopHold, [stopHold]);

  const applyDelta = useCallback(
    (delta: number) => {
      const curr = valRef.current;
      const next = Math.max(min, Math.min(max, curr + delta));
      if (next === curr) {
        setBump(delta < 0 ? "left" : "right");
        setTimeout(() => setBump(null), 240);
        return;
      }
      setDir(delta > 0 ? "up" : "down");
      setRollKey((k) => k + 1);
      onChange(next);
    },
    [min, max, onChange]
  );

  const startHold = (delta: number) => {
    stopHold();
    applyDelta(delta);
    holdDelayRef.current = setTimeout(() => {
      holdRepeatRef.current = setInterval(() => {
        applyDelta(delta);
      }, 90);
    }, 320);
  };

  return (
    <div
      className={`inline-flex items-center rounded-xl border border-[#E5E3DB] dark:border-[#25302C] bg-[#FAF9F5] dark:bg-[#131917] p-1 gap-1 ${
        bump === "left" ? "cpns-bump-left" : bump === "right" ? "cpns-bump-right" : ""
      }`}
      role="group"
      aria-label={label}
    >
      <button
        type="button"
        aria-label={`Kurangi ${label}`}
        onPointerDown={(e) => {
          if (e.button !== 0 && e.pointerType === "mouse") return;
          startHold(-step);
        }}
        onPointerUp={stopHold}
        onPointerLeave={stopHold}
        onPointerCancel={stopHold}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            applyDelta(-step);
          }
        }}
        className={`w-11 h-11 rounded-lg border text-lg font-extrabold inline-flex items-center justify-center transition-colors select-none ${
          value <= min
            ? "border-transparent text-slate-400 dark:text-slate-600"
            : "border-[#E5E3DB] dark:border-[#25302C] bg-white dark:bg-[#1B2320] text-[#101A17] dark:text-white hover:border-[#117560] active:scale-95"
        }`}
      >
        -
      </button>

      <div
        id={id}
        aria-live="polite"
        className="min-w-[82px] px-2.5 text-center overflow-hidden select-none"
      >
        <span
          key={rollKey}
          className={`inline-flex items-baseline justify-center gap-1 font-extrabold text-base text-[#101A17] dark:text-white tabular-nums ${
            dir === "up" ? "cpns-odometer-up" : dir === "down" ? "cpns-odometer-down" : ""
          }`}
        >
          <span>{value}</span>
          {unit && (
            <span className="text-xs font-semibold text-[#3B4A45] dark:text-[#9FB2AA]">
              {unit}
            </span>
          )}
        </span>
      </div>

      <button
        type="button"
        aria-label={`Tambah ${label}`}
        onPointerDown={(e) => {
          if (e.button !== 0 && e.pointerType === "mouse") return;
          startHold(step);
        }}
        onPointerUp={stopHold}
        onPointerLeave={stopHold}
        onPointerCancel={stopHold}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            applyDelta(step);
          }
        }}
        className={`w-11 h-11 rounded-lg border text-lg font-extrabold inline-flex items-center justify-center transition-colors select-none ${
          value >= max
            ? "border-transparent text-slate-400 dark:text-slate-600"
            : "border-[#E5E3DB] dark:border-[#25302C] bg-white dark:bg-[#1B2320] text-[#101A17] dark:text-white hover:border-[#117560] active:scale-95"
        }`}
      >
        +
      </button>
    </div>
  );
}

/* ============================================================================
 * 10. PasswordStrengthField (Show/hide toggle + 4-segment live strength meter)
 * ============================================================================ */
function evaluatePasswordStrength(pw: string): {
  score: 0 | 1 | 2 | 3 | 4;
  label: string;
  hint: string;
  barCls: string;
  textCls: string;
} {
  if (!pw) {
    return {
      score: 0,
      label: "Belum diisi",
      hint: "Gunakan minimal 8 karakter agar akun aman.",
      barCls: "bg-slate-200 dark:bg-slate-700",
      textCls: "text-[#3B4A45] dark:text-[#9FB2AA]",
    };
  }
  let pts = 0;
  if (pw.length >= 8) pts += 1;
  if (pw.length >= 12) pts += 1;
  if (/[A-Z]/.test(pw) && /[a-z]/.test(pw)) pts += 1;
  if (/[0-9]/.test(pw) || /[^A-Za-z0-9]/.test(pw)) pts += 1;

  if (pw.length < 8 || pts <= 1) {
    return {
      score: 1,
      label: "Lemah",
      hint: pw.length < 8 ? `Kurang ${8 - pw.length} karakter lagi (minimal 8).` : "Tambahkan huruf besar dan angka.",
      barCls: "bg-[#B91C1C] dark:bg-[#F87171]",
      textCls: "text-[#B91C1C] dark:text-[#F87171]",
    };
  }
  if (pts === 2) {
    return {
      score: 2,
      label: "Cukup",
      hint: "Tambahkan angka atau kombinasi huruf besar agar makin kuat.",
      barCls: "bg-[#D97706] dark:bg-[#FACC15]",
      textCls: "text-[#92400E] dark:text-[#FACC15]",
    };
  }
  if (pts === 3) {
    return {
      score: 3,
      label: "Kuat",
      hint: "Sudah bagus! Bisa diperpanjang ke 12+ karakter untuk keamanan ekstra.",
      barCls: "bg-[#117560] dark:bg-[#5EEAD4]",
      textCls: "text-[#0F6855] dark:text-[#5EEAD4]",
    };
  }
  return {
    score: 4,
    label: "Sangat Kuat",
    hint: "Kombinasi kata sandi sudah kuat dan siap digunakan.",
    barCls: "bg-[#15803D] dark:bg-[#4ADE80]",
    textCls: "text-[#15803D] dark:text-[#4ADE80]",
  };
}

export function PasswordStrengthField({
  id = "reg-password",
  value,
  onChange,
  minLength = 8,
  required = true,
  placeholder = "Minimal 8 karakter",
}: {
  id?: string;
  value: string;
  onChange: (next: string) => void;
  minLength?: number;
  required?: boolean;
  placeholder?: string;
}) {
  const [visible, setVisible] = useState(false);
  const strength = evaluatePasswordStrength(value);

  return (
    <div className="space-y-2">
      <div className="relative">
        <input
          id={id}
          type={visible ? "text" : "password"}
          required={required}
          minLength={minLength}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          aria-describedby={`${id}-strength`}
          className="w-full min-h-[44px] pl-3.5 pr-12 rounded-lg text-sm bg-[#F3F2EC] dark:bg-[#131917] border border-[#7B8C84] dark:border-[#62786F]"
        />
        <button
          type="button"
          onClick={() => setVisible((v) => !v)}
          aria-pressed={visible}
          aria-label={visible ? "Sembunyikan kata sandi" : "Tampilkan kata sandi"}
          className="absolute right-0 top-0 h-[44px] w-[44px] inline-flex items-center justify-center rounded-r-lg text-[#3B4A45] dark:text-[#9FB2AA] hover:text-[#117560] dark:hover:text-[#5EEAD4] transition-colors"
        >
          {visible ? (
            <svg aria-hidden="true" viewBox="0 0 20 20" fill="none" className="w-4 h-4">
              <path
                d="M3 3l14 14M8.5 8.6a2.3 2.3 0 0 0 2.9 2.9M6.2 6.4C4.4 7.5 3.1 9.1 2.5 10c1.3 2.3 4 4.5 7.5 4.5 1.3 0 2.5-.3 3.6-.9M9.3 5.5h.7c3.5 0 6.2 2.2 7.5 4.5-.5.8-1.2 1.7-2.1 2.4"
                stroke="currentColor"
                strokeWidth="1.7"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          ) : (
            <svg aria-hidden="true" viewBox="0 0 20 20" fill="none" className="w-4 h-4">
              <path
                d="M2.5 10C3.8 7.7 6.5 5.5 10 5.5s6.2 2.2 7.5 4.5c-1.3 2.3-4 4.5-7.5 4.5S3.8 12.3 2.5 10Z"
                stroke="currentColor"
                strokeWidth="1.7"
                strokeLinejoin="round"
              />
              <circle cx="10" cy="10" r="2.4" stroke="currentColor" strokeWidth="1.7" />
            </svg>
          )}
        </button>
      </div>

      {/* 4-segment live strength bar */}
      <div id={`${id}-strength`} className="space-y-1" aria-live="polite">
        <div className="grid grid-cols-4 gap-1.5">
          {[1, 2, 3, 4].map((seg) => (
            <span
              key={seg}
              className={`h-1.5 rounded-full transition-colors duration-200 ${
                strength.score >= seg ? strength.barCls : "bg-slate-200 dark:bg-slate-700"
              }`}
            />
          ))}
        </div>
        {value.length > 0 && (
          <p className="text-[11px] leading-snug flex flex-wrap items-center justify-between gap-1">
            <span className={`font-extrabold ${strength.textCls}`}>{strength.label}</span>
            <span className="text-[#3B4A45] dark:text-[#9FB2AA]">{strength.hint}</span>
          </p>
        )}
      </div>
    </div>
  );
}

/* ============================================================================
 * 11. SlidingSegmentedControl (Smooth gliding active pill for 2-4 options)
 * ============================================================================ */
export function SlidingSegmentedControl<T extends string>({
  options,
  value,
  onChange,
  ariaLabel,
}: {
  options: Array<{ id: T; label: string; shortLabel?: string }>;
  value: T;
  onChange: (next: T) => void;
  ariaLabel: string;
}) {
  const activeIdx = Math.max(
    0,
    options.findIndex((o) => o.id === value)
  );
  const count = Math.max(1, options.length);

  return (
    <div
      role="group"
      aria-label={ariaLabel}
      className="relative grid rounded-xl p-1 bg-[#F3F2EC] dark:bg-[#1B2320] border border-[#E5E3DB] dark:border-[#25302C]"
      style={{ gridTemplateColumns: `repeat(${count}, minmax(0, 1fr))` }}
    >
      {/* Gliding active background */}
      <div
        aria-hidden="true"
        className="absolute top-1 bottom-1 left-1 rounded-lg bg-[#117560] shadow-xs pointer-events-none transition-transform duration-200 ease-out"
        style={{
          width: `calc((100% - 0.5rem) / ${count})`,
          transform: `translateX(${activeIdx * 100}%)`,
        }}
      />
      {options.map((opt) => {
        const active = opt.id === value;
        return (
          <button
            key={opt.id}
            type="button"
            aria-pressed={active}
            onClick={() => onChange(opt.id)}
            className={`relative z-10 min-h-[44px] px-2 sm:px-3 py-2 rounded-lg text-xs font-extrabold transition-colors text-center ${
              active
                ? "text-white"
                : "text-[#101A17] dark:text-slate-200 hover:text-[#0F6855] dark:hover:text-[#5EEAD4]"
            }`}
          >
            {opt.shortLabel ? (
              <>
                <span className="sm:hidden">{opt.shortLabel}</span>
                <span className="hidden sm:inline">{opt.label}</span>
              </>
            ) : (
              opt.label
            )}
          </button>
        );
      })}
    </div>
  );
}

/* ============================================================================
 * 12. VoteBurstIcon + RollingCount (For SKB Request & Comment Upvote buttons)
 * ============================================================================ */
export function VoteBurstIndicator({
  voted,
  burstKey,
  count,
  layout = "column",
}: {
  voted: boolean;
  burstKey: number;
  count: number;
  layout?: "column" | "row";
}) {
  return (
    <span
      className={`relative inline-flex items-center justify-center ${
        layout === "column" ? "flex-col" : "flex-row gap-1.5"
      }`}
    >
      {burstKey > 0 && voted && (
        <span
          key={`ring-${burstKey}`}
          aria-hidden="true"
          className="absolute inset-0 m-auto w-7 h-7 rounded-full border-2 border-[#5EEAD4] dark:border-[#5EEAD4] pointer-events-none cpns-burst-ring"
        />
      )}
      <svg
        key={burstKey > 0 && voted ? `pop-${burstKey}` : "idle"}
        aria-hidden="true"
        viewBox="0 0 16 16"
        fill="currentColor"
        className={`w-3.5 h-3.5 shrink-0 ${burstKey > 0 && voted ? "cpns-vote-pop" : ""}`}
      >
        <path d="M8 2.6L13.4 10.6H2.6L8 2.6Z" />
      </svg>
      <span
        key={`cnt-${count}`}
        className={`font-extrabold tabular-nums leading-none ${
          layout === "column" ? "text-sm mt-1" : "text-xs"
        } ${burstKey > 0 ? (voted ? "cpns-odometer-up" : "cpns-odometer-down") : ""}`}
      >
        {count}
      </span>
    </span>
  );
}

/* ============================================================================
 * 13. TideProgressBadge (Smooth rising liquid meter for Checklist readiness)
 * ============================================================================ */
export function TideProgressBadge({ pct }: { pct: number }) {
  const clamped = Math.max(0, Math.min(100, Math.round(pct)));
  const isFull = clamped >= 100;

  return (
    <div
      aria-hidden="true"
      className="relative w-16 h-16 sm:w-[72px] sm:h-[72px] rounded-2xl border-2 border-[#E5E3DB] dark:border-[#25302C] bg-[#EBF3EF] dark:bg-[#0C100F] overflow-hidden shrink-0 flex items-center justify-center select-none"
    >
      {/* Rising liquid fill */}
      <div
        className={`absolute inset-x-0 bottom-0 transition-all duration-500 ease-out ${
          isFull
            ? "bg-[#15803D] dark:bg-[#22C55E]"
            : "bg-[#117560]/85 dark:bg-[#117560]/85"
        }`}
        style={{ height: `${clamped}%` }}
      >
        {/* Subtle wave crest */}
        {clamped > 4 && clamped < 100 && (
          <svg
            viewBox="0 0 80 10"
            preserveAspectRatio="none"
            className="absolute -top-2 left-0 w-full h-2.5 text-[#117560]/85 dark:text-[#117560]/85"
          >
            <path
              d="M0 5 Q 20 0, 40 5 T 80 5 L 80 10 L 0 10 Z"
              fill="currentColor"
            />
          </svg>
        )}
      </div>

      {/* High-contrast centered readout pill */}
      <span className="relative z-10 px-1.5 py-0.5 rounded-md bg-white/92 dark:bg-[#131917]/92 text-[#101A17] dark:text-white text-xs sm:text-sm font-extrabold tabular-nums shadow-xs">
        {clamped}%
      </span>
    </div>
  );
}

/* ============================================================================
 * 14. BreathCalmWidget (Optional 4s inhale/exhale orb with explicit Pause)
 * ============================================================================ */
export function BreathCalmWidget() {
  const [open, setOpen] = useState(false);
  const [paused, setPaused] = useState(false);
  const [phase, setPhase] = useState<"inhale" | "exhale">("inhale");

  useEffect(() => {
    if (!open || paused) return;
    setPhase("inhale");
    const id = setInterval(() => {
      setPhase((p) => (p === "inhale" ? "exhale" : "inhale"));
    }, 4000);
    return () => clearInterval(id);
  }, [open, paused]);

  if (!open) {
    return (
      <div className="flex items-center justify-between gap-2 rounded-xl bg-[#FAF9F5] dark:bg-[#0C100F] border border-[#E5E3DB] dark:border-[#25302C] px-3.5 py-2">
        <p className="text-xs text-[#3B4A45] dark:text-[#9FB2AA]">
          Grogi menghadapi timer 100 menit? Coba tenangkan fokus sebentar (opsional).
        </p>
        <button
          type="button"
          onClick={() => {
            setPaused(false);
            setOpen(true);
          }}
          aria-expanded={false}
          className="min-h-[44px] px-3 rounded-lg text-xs font-extrabold text-[#0F6855] dark:text-[#5EEAD4] hover:bg-[#EBF3EF] dark:hover:bg-[#172420] transition-colors shrink-0"
        >
          Latihan Napas 4 Detik
        </button>
      </div>
    );
  }

  return (
    <div className="rounded-2xl bg-[#EBF3EF]/70 dark:bg-[#172420]/50 border border-[#C6DED4] dark:border-[#2A423A] p-4 flex flex-col sm:flex-row items-center justify-between gap-4">
      <div className="flex items-center gap-4">
        <div className="relative w-14 h-14 flex items-center justify-center shrink-0" aria-hidden="true">
          <span
            className={`absolute inset-0 rounded-full bg-[#117560]/25 dark:bg-[#5EEAD4]/25 cpns-breath-halo ${
              paused ? "cpns-paused" : ""
            }`}
          />
          <span
            className={`relative w-9 h-9 rounded-full bg-[#117560] dark:bg-[#5EEAD4] cpns-breath-orb ${
              paused ? "cpns-paused" : ""
            }`}
          />
        </div>
        <div className="space-y-0.5 text-center sm:text-left">
          <p className="text-xs font-extrabold text-[#0F6855] dark:text-[#5EEAD4]" role="status" aria-live="polite">
            {paused
              ? "Latihan napas dijeda"
              : phase === "inhale"
                ? "Tarik napas pelan (4 detik)..."
                : "Hembuskan perlahan (4 detik)..."}
          </p>
          <p className="text-[11px] text-[#3B4A45] dark:text-[#D8E2DD]">
            Lakukan 2 sampai 3 siklus sebelum menekan Mulai Ujian agar pikiran lebih tenang.
          </p>
        </div>
      </div>

      <div className="flex items-center gap-2 shrink-0">
        <button
          type="button"
          onClick={() => setPaused((p) => !p)}
          aria-pressed={paused}
          className="min-h-[44px] px-3.5 rounded-lg bg-white dark:bg-[#131917] border border-[#E5E3DB] dark:border-[#25302C] text-xs font-bold text-[#101A17] dark:text-white hover:border-[#117560] transition-colors"
        >
          {paused ? "Lanjutkan" : "Jeda"}
        </button>
        <button
          type="button"
          onClick={() => setOpen(false)}
          className="min-h-[44px] px-3 rounded-lg text-xs font-semibold text-[#3B4A45] dark:text-[#9FB2AA] hover:text-[#101A17] dark:hover:text-white transition-colors"
        >
          Tutup
        </button>
      </div>
    </div>
  );
}
