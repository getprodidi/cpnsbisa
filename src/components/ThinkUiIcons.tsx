"use client";

import React, { useEffect, useId, useState } from "react";

/**
 * Curated self-contained SMIL animated SVG icons sourced via ThinkUI (all MIT).
 * Sets:
 * - Material Line Icons (line-md): MIT (https://github.com/cyberalien/line-md/blob/main/license.txt)
 * - SVG Spinners (svg-spinners by n3r4zzurr0): MIT (https://github.com/n3r4zzurr0/svg-spinners/blob/main/LICENSE)
 * - EOS Icons (eos-icons): MIT (https://gitlab.com/SUSE-UIUX/eos-icons/-/blob/master/LICENSE)
 *
 * Automatically renders crisp static final-frame SVGs when prefers-reduced-motion: reduce is active.
 */
function usePrefersReducedMotion(): boolean {
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined" || typeof window.matchMedia !== "function") return;
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setReduced(e.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  return reduced;
}

interface SmilIconProps {
  className?: string;
}

/** line-md/confirm (MIT): stroke-draw checkmark (0.6s freeze). */
export function SmilConfirmIcon({ className = "w-4 h-4 shrink-0" }: SmilIconProps) {
  const reduced = usePrefersReducedMotion();
  return (
    <svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" className={className}>
      <path
        fill="none"
        stroke="currentColor"
        strokeDasharray={reduced ? undefined : "26"}
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2.2"
        d="M5 11l6 6l10 -10"
      >
        {!reduced && (
          <animate fill="freeze" attributeName="stroke-dashoffset" dur="0.55s" values="26;0" />
        )}
      </path>
    </svg>
  );
}

/** line-md/check-all (MIT): staggered double checkmark (0.8s freeze). */
export function SmilCheckAllIcon({ className = "w-4 h-4 shrink-0" }: SmilIconProps) {
  const reduced = usePrefersReducedMotion();
  const rawId = useId();
  const maskId = `smil-ca-${rawId.replace(/[^a-zA-Z0-9_-]/g, "")}`;

  if (reduced) {
    return (
      <svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" className={className}>
        <g fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2">
          <path d="M2 13.5l4 4l10.75 -10.75" />
          <path d="M7.5 13.5l4 4l10.75 -10.75" />
        </g>
      </svg>
    );
  }

  return (
    <svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" className={className}>
      <defs>
        <mask id={maskId}>
          <g fill="none" strokeDasharray="24" strokeLinecap="round" strokeLinejoin="round">
            <path stroke="#fff" strokeWidth="2" d="M2 13.5l4 4l10.75 -10.75">
              <animate fill="freeze" attributeName="stroke-dashoffset" dur="0.5s" values="24;0" />
            </path>
            <path stroke="#000" strokeDashoffset="24" strokeWidth="6" d="M7.5 13.5l4 4l10.75 -10.75">
              <animate fill="freeze" attributeName="stroke-dashoffset" begin="0.5s" dur="0.3s" to="0" />
            </path>
          </g>
        </mask>
      </defs>
      <path fill="currentColor" d="M0 0h24v24H0z" mask={`url(#${maskId})`} />
      <path
        fill="none"
        stroke="currentColor"
        strokeDasharray="24"
        strokeDashoffset="24"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        d="M7.5 13.5l4 4l10.75 -10.75"
      >
        <animate fill="freeze" attributeName="stroke-dashoffset" begin="0.5s" dur="0.3s" to="0" />
      </path>
    </svg>
  );
}

/** line-md/email-check (MIT): envelope + checkmark draw (1.1s freeze). */
export function SmilEmailCheckIcon({ className = "w-5 h-5 shrink-0" }: SmilIconProps) {
  const reduced = usePrefersReducedMotion();
  const rawId = useId();
  const maskId = `smil-ec-${rawId.replace(/[^a-zA-Z0-9_-]/g, "")}`;

  if (reduced) {
    return (
      <svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" className={className}>
        <g fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2">
          <path d="M4 5h16a1 1 0 0 1 1 1v7M4 5a1 1 0 0 0 -1 1v12a1 1 0 0 0 1 1h9" />
          <path d="M3 6.5l9 5.5l9 -5.5" />
          <path d="M16 19l1.75 1.75l3.75 -3.75" />
        </g>
      </svg>
    );
  }

  return (
    <svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" className={className}>
      <defs>
        <mask id={maskId}>
          <g fill="none" stroke="#fff" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2">
            <path
              strokeDasharray="66"
              d="M4 5h16c0.55 0 1 0.45 1 1v12c0 0.55 -0.45 1 -1 1h-16c-0.55 0 -1 -0.45 -1 -1v-12c0 -0.55 0.45 -1 1 -1Z"
            >
              <animate fill="freeze" attributeName="stroke-dashoffset" dur="0.6s" values="66;0" />
            </path>
            <path strokeDasharray="24" strokeDashoffset="24" d="M3 6.5l9 5.5l9 -5.5">
              <animate fill="freeze" attributeName="stroke-dashoffset" begin="0.6s" dur="0.3s" to="0" />
            </path>
          </g>
          <path
            d="M19 13c3.31 0 6 2.69 6 6c0 3.31 -2.69 6 -6 6c-3.31 0 -6 -2.69 -6 -6c0 -3.31 2.69 -6 6 -6Z"
            opacity="0"
          >
            <set fill="freeze" attributeName="opacity" begin="0.9s" to="1" />
          </path>
        </mask>
      </defs>
      <path fill="currentColor" d="M0 0h24v24H0z" mask={`url(#${maskId})`} />
      <path
        fill="none"
        stroke="currentColor"
        strokeDasharray="10"
        strokeDashoffset="10"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        d="M16 19l1.75 1.75l3.75 -3.75"
      >
        <animate fill="freeze" attributeName="stroke-dashoffset" begin="0.9s" dur="0.2s" to="0" />
      </path>
    </svg>
  );
}

/** line-md/folder-check (MIT): document folder + checkmark draw (1.0s freeze). */
export function SmilFolderCheckIcon({ className = "w-5 h-5 shrink-0" }: SmilIconProps) {
  const reduced = usePrefersReducedMotion();
  const rawId = useId();
  const maskId = `smil-fc-${rawId.replace(/[^a-zA-Z0-9_-]/g, "")}`;

  if (reduced) {
    return (
      <svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" className={className}>
        <g fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2">
          <path d="M12 7h8a1 1 0 0 1 1 1v5M12 7l-2 -2h-6a1 1 0 0 0 -1 1v12a1 1 0 0 0 1 1h9" />
          <path d="M16 19l1.75 1.75l3.75 -3.75" />
        </g>
      </svg>
    );
  }

  return (
    <svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" className={className}>
      <defs>
        <mask id={maskId}>
          <g fill="none" stroke="#fff" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2">
            <path
              strokeDasharray="62"
              d="M12 7h8c0.55 0 1 0.45 1 1v10c0 0.55 -0.45 1 -1 1h-16c-0.55 0 -1 -0.45 -1 -1v-11Z"
            >
              <animate fill="freeze" attributeName="stroke-dashoffset" dur="0.6s" values="62;0" />
            </path>
            <path d="M12 7h-9v-1c0 -0.55 0.45 -1 1 -1h6Z" opacity="0">
              <set fill="freeze" attributeName="opacity" begin="0.6s" to="1" />
              <animate
                fill="freeze"
                attributeName="d"
                begin="0.6s"
                dur="0.2s"
                values="M12 7h-9v0c0 0 0.45 0 1 0h6Z;M12 7h-9v-1c0 -0.55 0.45 -1 1 -1h6Z"
              />
            </path>
          </g>
          <path
            d="M19 13c3.31 0 6 2.69 6 6c0 3.31 -2.69 6 -6 6c-3.31 0 -6 -2.69 -6 -6c0 -3.31 2.69 -6 6 -6Z"
            opacity="0"
          >
            <set fill="freeze" attributeName="opacity" begin="0.8s" to="1" />
          </path>
        </mask>
      </defs>
      <path fill="currentColor" d="M0 0h24v24H0z" mask={`url(#${maskId})`} />
      <path
        fill="none"
        stroke="currentColor"
        strokeDasharray="10"
        strokeDashoffset="10"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        d="M16 19l1.75 1.75l3.75 -3.75"
      >
        <animate fill="freeze" attributeName="stroke-dashoffset" begin="0.8s" dur="0.2s" to="0" />
      </path>
    </svg>
  );
}

/** line-md/download (MIT): animated download tray & arrow fill. */
export function SmilDownloadIcon({ className = "w-4 h-4 shrink-0" }: SmilIconProps) {
  const reduced = usePrefersReducedMotion();
  return (
    <svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" className={className}>
      <g stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2">
        <path
          fill="currentColor"
          fillOpacity={reduced ? "1" : "0"}
          strokeDasharray={reduced ? undefined : "20"}
          d="M12 4h2v6h2.5l-4.5 4.5M12 4h-2v6h-2.5l4.5 4.5"
        >
          {!reduced && (
            <>
              <animate fill="freeze" attributeName="stroke-dashoffset" dur="0.5s" values="20;0" />
              <animate fill="freeze" attributeName="fill-opacity" begin="0.7s" dur="0.35s" to="1" />
            </>
          )}
        </path>
        <path
          fill="none"
          strokeDasharray={reduced ? undefined : "14"}
          strokeDashoffset={reduced ? undefined : "14"}
          d="M6 19h12"
        >
          {!reduced && (
            <animate fill="freeze" attributeName="stroke-dashoffset" begin="0.5s" dur="0.2s" to="0" />
          )}
        </path>
      </g>
    </svg>
  );
}

/** line-md/upload (MIT): animated upload tray & arrow fill. */
export function SmilUploadIcon({ className = "w-5 h-5 shrink-0" }: SmilIconProps) {
  const reduced = usePrefersReducedMotion();
  return (
    <svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" className={className}>
      <g stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2">
        <path
          fill="currentColor"
          fillOpacity={reduced ? "1" : "0"}
          strokeDasharray={reduced ? undefined : "20"}
          d="M12 15h2v-6h2.5l-4.5 -4.5M12 15h-2v-6h-2.5l4.5 -4.5"
        >
          {!reduced && (
            <>
              <animate fill="freeze" attributeName="stroke-dashoffset" dur="0.5s" values="20;0" />
              <animate fill="freeze" attributeName="fill-opacity" begin="0.7s" dur="0.35s" to="1" />
            </>
          )}
        </path>
        <path
          fill="none"
          strokeDasharray={reduced ? undefined : "14"}
          strokeDashoffset={reduced ? undefined : "14"}
          d="M6 19h12"
        >
          {!reduced && (
            <animate fill="freeze" attributeName="stroke-dashoffset" begin="0.5s" dur="0.2s" to="0" />
          )}
        </path>
      </g>
    </svg>
  );
}

/** svg-spinners/90-ring or 180-ring (MIT by n3r4zzurr0): lightweight SMIL loading arc. */
export function SmilSpinnerRingIcon({
  variant = "90",
  className = "w-4 h-4 shrink-0",
}: SmilIconProps & { variant?: "90" | "180" }) {
  const reduced = usePrefersReducedMotion();
  const d =
    variant === "180"
      ? "M12,4a8,8,0,0,1,7.89,6.7A1.53,1.53,0,0,0,21.38,12h0a1.5,1.5,0,0,0,1.48-1.75,11,11,0,0,0-21.72,0A1.5,1.5,0,0,0,2.62,12h0a1.53,1.53,0,0,0,1.49-1.3A8,8,0,0,1,12,4Z"
      : "M10.14,1.16a11,11,0,0,0-9,8.92A1.59,1.59,0,0,0,2.46,12,1.52,1.52,0,0,0,4.11,10.7a8,8,0,0,1,6.66-6.61A1.42,1.42,0,0,0,12,2.69h0A1.57,1.57,0,0,0,10.14,1.16Z";

  return (
    <svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" className={className}>
      <path fill="currentColor" d={d}>
        {!reduced && (
          <animateTransform
            attributeName="transform"
            dur="0.75s"
            repeatCount="indefinite"
            type="rotate"
            values="0 12 12;360 12 12"
          />
        )}
      </path>
    </svg>
  );
}

/** eos-icons/arrow-rotate (MIT): gentle continuous sync arrows (5s/rev). */
export function SmilArrowRotateIcon({
  spinning = true,
  className = "w-4 h-4 shrink-0",
}: SmilIconProps & { spinning?: boolean }) {
  const reduced = usePrefersReducedMotion();
  return (
    <svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" className={className}>
      <path
        fill="currentColor"
        d="M19 8l-4 4h3c0 3.31-2.69 6-6 6c-1.01 0-1.97-.25-2.8-.7l-1.46 1.46C8.97 19.54 10.43 20 12 20c4.42 0 8-3.58 8-8h3l-4-4zM6 12c0-3.31 2.69-6 6-6c1.01 0 1.97.25 2.8.7l1.46-1.46C15.03 4.46 13.57 4 12 4c-4.42 0-8 3.58-8 8H1l4 4l4-4H6z"
      >
        {spinning && !reduced && (
          <animateTransform
            attributeName="transform"
            attributeType="XML"
            dur="2.4s"
            from="360 12 12"
            repeatCount="indefinite"
            to="0 12 12"
            type="rotate"
          />
        )}
      </path>
    </svg>
  );
}
