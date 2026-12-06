import React from "react";

interface IconProps {
  className?: string;
  "aria-hidden"?: boolean | "true" | "false";
}

interface LogoMarkProps extends IconProps {
  variant?: "default" | "badge";
}

export function CpnsLogoMark({
  className = "w-8 h-8",
  variant = "default",
}: LogoMarkProps) {
  const shieldContent = (
    <>
      <path d="M11.6 13.8V22.2" stroke="#14B8A6" strokeWidth="2.1" strokeLinecap="round" />
      <path d="M11.6 21L9.4 29.2H13.8L11.6 21Z" fill="#14B8A6" />
      <path d="M32 4.5L6.5 14.8L15 18.2V25L32 20V4.5Z" fill="#0B4A3E" />
      <path d="M32 4.5L57.5 14.8L49 18.2V25L32 20V4.5Z" fill="#117560" />
      <path d="M15 28.5L32 23.5V60C22.8 56.8 15 51 15 41.5V28.5Z" fill="#0B4A3E" />
      <path d="M32 23.5L49 28.5V41.5C49 51 41.2 56.8 32 60V23.5Z" fill="#117560" />
      <path d="M32 23.5L49 28.5L32 42.5V23.5Z" fill="#2DD4BF" />
      <path
        d="M21 38.6L24.4 35.2L30.8 41.6L47.5 28.06L49 28.5V31.6L31 49.4L21 38.6Z"
        fill="#FFFFFF"
      />
      <path d="M48.8 30.2L54.2 21.8L48.8 35.6V30.2Z" fill="#117560" />
    </>
  );

  if (variant === "badge") {
    return (
      <svg className={className} viewBox="0 0 64 64" fill="none" aria-hidden="true">
        <rect width="64" height="64" rx="14" fill="#FFFFFF" />
        <g transform="translate(4.5, 4.5) scale(0.86)">{shieldContent}</g>
      </svg>
    );
  }

  return (
    <svg className={className} viewBox="0 0 64 64" fill="none" aria-hidden="true">
      {shieldContent}
    </svg>
  );
}

export function IconDashboard({ className = "w-5 h-5" }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <rect x="3" y="3" width="8" height="8" rx="2" fill="currentColor" fillOpacity="0.22" stroke="currentColor" strokeWidth="1.8" />
      <rect x="13" y="3" width="8" height="5" rx="1.8" stroke="currentColor" strokeWidth="1.8" />
      <rect x="13" y="10" width="8" height="11" rx="2" fill="currentColor" fillOpacity="0.15" stroke="currentColor" strokeWidth="1.8" />
      <rect x="3" y="13" width="8" height="8" rx="2" stroke="currentColor" strokeWidth="1.8" />
    </svg>
  );
}

export function IconBook({ className = "w-5 h-5" }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M4 5.5C4 4.4 4.9 3.5 6 3.5H11C12.1 3.5 13 4.4 13 5.5V20C13 18.9 12.1 18 11 18H4V5.5Z" fill="currentColor" fillOpacity="0.18" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
      <path d="M20 5.5C20 4.4 19.1 3.5 18 3.5H13V20C13 18.9 13.9 18 15 18H20V5.5Z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
    </svg>
  );
}

export function IconExam({ className = "w-5 h-5" }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <rect x="4" y="3" width="16" height="18" rx="2.5" fill="currentColor" fillOpacity="0.14" stroke="currentColor" strokeWidth="1.8" />
      <path d="M8 8.5H16M8 12.5H16M8 16.5H12.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}

export function IconBriefcase({ className = "w-5 h-5" }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <rect x="3" y="7" width="18" height="13" rx="2.5" fill="currentColor" fillOpacity="0.14" stroke="currentColor" strokeWidth="1.8" />
      <path d="M8.5 7V5.2C8.5 4.3 9.2 3.5 10.2 3.5H13.8C14.8 3.5 15.5 4.3 15.5 5.2V7" stroke="currentColor" strokeWidth="1.8" />
      <path d="M3 12.5H21" stroke="currentColor" strokeWidth="1.8" />
    </svg>
  );
}

export function IconTrophy({ className = "w-5 h-5" }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M7 4H17V10.5C17 13.3 14.8 15.5 12 15.5C9.2 15.5 7 13.3 7 10.5V4Z" fill="currentColor" fillOpacity="0.18" stroke="currentColor" strokeWidth="1.8" />
      <path d="M7 6H4.5V8.5C4.5 10.2 5.6 11.4 7 11.7M17 6H19.5V8.5C19.5 10.2 18.4 11.4 17 11.7" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M12 15.5V19.5M8.5 20H15.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}

export function IconBookmark({ className = "w-5 h-5" }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M6 4.5C6 3.7 6.7 3 7.5 3H16.5C17.3 3 18 3.7 18 4.5V20.5L12 16.8L6 20.5V4.5Z" fill="currentColor" fillOpacity="0.16" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
    </svg>
  );
}

export function IconChart({ className = "w-5 h-5" }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M4 19.5H20" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      <rect x="6" y="11" width="3.5" height="8.5" rx="1" fill="currentColor" fillOpacity="0.24" stroke="currentColor" strokeWidth="1.6" />
      <rect x="11" y="7" width="3.5" height="12.5" rx="1" fill="currentColor" fillOpacity="0.35" stroke="currentColor" strokeWidth="1.6" />
      <rect x="16" y="4" width="3.5" height="15.5" rx="1" fill="currentColor" fillOpacity="0.5" stroke="currentColor" strokeWidth="1.6" />
    </svg>
  );
}

export function IconClock({ className = "w-5 h-5" }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle cx="12" cy="12" r="8.5" fill="currentColor" fillOpacity="0.14" stroke="currentColor" strokeWidth="1.8" />
      <path d="M12 7.5V12L15 14" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function IconUser({ className = "w-5 h-5" }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle cx="12" cy="8" r="3.8" fill="currentColor" fillOpacity="0.18" stroke="currentColor" strokeWidth="1.8" />
      <path d="M5 19.5C5.6 16.2 8.4 14.5 12 14.5C15.6 14.5 18.4 16.2 19 19.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}

export function IconUpload({ className = "w-5 h-5" }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M12 15V4.5M12 4.5L8 8.5M12 4.5L16 8.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M4.5 15.5V18C4.5 19.1 5.4 20 6.5 20H17.5C18.6 20 19.5 19.1 19.5 18V15.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}

export function IconFlag({ className = "w-5 h-5" }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M5.5 20.5V4.5H16.5L14.5 9L16.5 13.5H5.5" fill="currentColor" fillOpacity="0.16" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" strokeLinecap="round" />
    </svg>
  );
}

export function IconChat({ className = "w-5 h-5" }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M4.5 6.5C4.5 5.1 5.6 4 7 4H17C18.4 4 19.5 5.1 19.5 6.5V14.5C19.5 15.9 18.4 17 17 17H10.5L6 20V17H7C5.6 17 4.5 15.9 4.5 14.5V6.5Z" fill="currentColor" fillOpacity="0.15" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
    </svg>
  );
}

export function IconSun({ className = "w-5 h-5" }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle cx="12" cy="12" r="4.2" fill="currentColor" fillOpacity="0.2" stroke="currentColor" strokeWidth="1.8" />
      <path d="M12 2.5V5M12 19V21.5M4.5 12H2M22 12H19.5M5.6 5.6L7.4 7.4M16.6 16.6L18.4 18.4M18.4 5.6L16.6 7.4M7.4 16.6L5.6 18.4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}

export function IconMoon({ className = "w-5 h-5" }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M19.5 14.8A7.8 7.8 0 0 1 9.2 4.5A8.2 8.2 0 1 0 19.5 14.8Z" fill="currentColor" fillOpacity="0.2" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
    </svg>
  );
}

export function IconMenu({ className = "w-5 h-5" }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M4 7H20M4 12H20M4 17H20" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" />
    </svg>
  );
}

export function IconClose({ className = "w-5 h-5" }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M6 6L18 18M18 6L6 18" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" />
    </svg>
  );
}

export function IconLogout({ className = "w-5 h-5" }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M10 4.5H6.5C5.4 4.5 4.5 5.4 4.5 6.5V17.5C4.5 18.6 5.4 19.5 6.5 19.5H10" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M15.5 8.5L19.5 12L15.5 15.5M19.5 12H9.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function IconCheckCircle({ className = "w-5 h-5" }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle cx="12" cy="12" r="8.5" fill="currentColor" fillOpacity="0.16" stroke="currentColor" strokeWidth="1.8" />
      <path d="M8.5 12.2L10.8 14.5L15.8 9.5" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function IconSearch({ className = "w-5 h-5" }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle cx="11" cy="11" r="6.5" stroke="currentColor" strokeWidth="1.8" />
      <path d="M16 16L20 20" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}

export function IconShield({ className = "w-5 h-5" }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M12 3L5 6V11.8C5 16.2 8 19.9 12 21C16 19.9 19 16.2 19 11.8V6L12 3Z" fill="currentColor" fillOpacity="0.16" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
      <path d="M9.2 12.2L11.2 14.2L15 10.2" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function IconAward({ className = "w-5 h-5" }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle cx="12" cy="9.5" r="5.5" fill="currentColor" fillOpacity="0.16" stroke="currentColor" strokeWidth="1.8" />
      <path d="M8.8 14.2L7.5 21L12 18.6L16.5 21L15.2 14.2" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M9.8 9.6L11.2 11L14.4 7.8" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function IconDownload({ className = "w-5 h-5" }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M12 4.5V15M12 15L8 11M12 15L16 11" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M4.5 15.5V18C4.5 19.1 5.4 20 6.5 20H17.5C18.6 20 19.5 19.1 19.5 18V15.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}

export function IconPrinter({ className = "w-5 h-5" }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M7 9V4.5H17V9" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
      <rect x="4" y="9" width="16" height="8" rx="2" fill="currentColor" fillOpacity="0.14" stroke="currentColor" strokeWidth="1.8" />
      <path d="M7 14.5H17V20H7V14.5Z" fill="currentColor" fillOpacity="0.12" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
    </svg>
  );
}

export function IconLink({ className = "w-5 h-5" }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M9.5 14.5L14.5 9.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M11 7.5L13.2 5.3C14.7 3.8 17.2 3.8 18.7 5.3C20.2 6.8 20.2 9.3 18.7 10.8L16.5 13" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M13 16.5L10.8 18.7C9.3 20.2 6.8 20.2 5.3 18.7C3.8 17.2 3.8 14.7 5.3 13.2L7.5 11" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}

export function IconArrowLeft({ className = "w-5 h-5" }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M19 12H5M5 12L11 6M5 12L11 18" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function IconDuel({ className = "w-5 h-5" }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M5 19L16 8M14 5L19 5V10M11 19L5 13M19 19L14.5 14.5M9.5 9.5L5 5"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/* Material Line Icons (line-md) SMIL self-contained animated icons - MIT Licence (cyberalien/line-md) */
export function IconAnimatedCheckAll({ className = "w-5 h-5" }: IconProps) {
  const maskId = React.useId();
  return (
    <svg className={className} viewBox="0 0 24 24" aria-hidden="true">
      <defs>
        <mask id={maskId}>
          <g fill="none" strokeDasharray="24" strokeLinecap="round" strokeLinejoin="round">
            <path stroke="#fff" strokeWidth="2" d="M2 13.5l4 4l10.75 -10.75">
              <animate fill="freeze" attributeName="stroke-dashoffset" dur="0.45s" values="24;0" />
            </path>
            <path stroke="#000" strokeDashoffset="24" strokeWidth="6" d="M7.5 13.5l4 4l10.75 -10.75">
              <animate fill="freeze" attributeName="stroke-dashoffset" begin="0.45s" dur="0.3s" to="0" />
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
        <animate fill="freeze" attributeName="stroke-dashoffset" begin="0.45s" dur="0.3s" to="0" />
      </path>
    </svg>
  );
}

export function IconAnimatedBriefcaseCheck({ className = "w-5 h-5" }: IconProps) {
  const maskId = React.useId();
  return (
    <svg className={className} viewBox="0 0 24 24" aria-hidden="true">
      <defs>
        <mask id={maskId}>
          <g fill="none" stroke="#fff" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2">
            <path strokeDasharray="64" d="M9 7h11c0.55 0 1 0.45 1 1v11c0 0.55 -0.45 1 -1 1h-16c-0.55 0 -1 -0.45 -1 -1v-11c0 -0.55 0.45 -1 1 -1Z">
              <animate fill="freeze" attributeName="stroke-dashoffset" dur="0.5s" values="64;0" />
            </path>
            <path strokeDasharray="16" strokeDashoffset="16" d="M9 7v-3c0 -0.55 0.45 -1 1 -1h4c0.55 0 1 0.45 1 1v3">
              <animate fill="freeze" attributeName="stroke-dashoffset" begin="0.5s" dur="0.25s" to="0" />
            </path>
          </g>
          <path d="M19 13c3.31 0 6 2.69 6 6c0 3.31 -2.69 6 -6 6c-3.31 0 -6 -2.69 -6 -6c0 -3.31 2.69 -6 6 -6Z" opacity="0">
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
