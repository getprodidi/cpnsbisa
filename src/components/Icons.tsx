import React from "react";
import { ArrowLeftIcon } from "@phosphor-icons/react/dist/ssr/ArrowLeft";
import { ArrowRightIcon } from "@phosphor-icons/react/dist/ssr/ArrowRight";
import { ArrowUpRightIcon } from "@phosphor-icons/react/dist/ssr/ArrowUpRight";
import { BookmarkSimpleIcon } from "@phosphor-icons/react/dist/ssr/BookmarkSimple";
import { BookOpenIcon } from "@phosphor-icons/react/dist/ssr/BookOpen";
import { BriefcaseIcon } from "@phosphor-icons/react/dist/ssr/Briefcase";
import { CalculatorIcon } from "@phosphor-icons/react/dist/ssr/Calculator";
import { CalendarCheckIcon } from "@phosphor-icons/react/dist/ssr/CalendarCheck";
import { ChartBarIcon } from "@phosphor-icons/react/dist/ssr/ChartBar";
import { ChatsCircleIcon } from "@phosphor-icons/react/dist/ssr/ChatsCircle";
import { CheckCircleIcon } from "@phosphor-icons/react/dist/ssr/CheckCircle";
import { ClipboardTextIcon } from "@phosphor-icons/react/dist/ssr/ClipboardText";
import { ClockIcon } from "@phosphor-icons/react/dist/ssr/Clock";
import { CompassIcon } from "@phosphor-icons/react/dist/ssr/Compass";
import { DownloadSimpleIcon } from "@phosphor-icons/react/dist/ssr/DownloadSimple";
import { FlagIcon } from "@phosphor-icons/react/dist/ssr/Flag";
import { FlameIcon } from "@phosphor-icons/react/dist/ssr/Flame";
import { GraduationCapIcon } from "@phosphor-icons/react/dist/ssr/GraduationCap";
import { LinkSimpleIcon } from "@phosphor-icons/react/dist/ssr/LinkSimple";
import { ListIcon } from "@phosphor-icons/react/dist/ssr/List";
import { MagnifyingGlassIcon } from "@phosphor-icons/react/dist/ssr/MagnifyingGlass";
import { MedalIcon } from "@phosphor-icons/react/dist/ssr/Medal";
import { MoonIcon } from "@phosphor-icons/react/dist/ssr/Moon";
import { PrinterIcon } from "@phosphor-icons/react/dist/ssr/Printer";
import { ShieldCheckIcon } from "@phosphor-icons/react/dist/ssr/ShieldCheck";
import { SignOutIcon } from "@phosphor-icons/react/dist/ssr/SignOut";
import { SparkleIcon } from "@phosphor-icons/react/dist/ssr/Sparkle";
import { SquaresFourIcon } from "@phosphor-icons/react/dist/ssr/SquaresFour";
import { SunIcon } from "@phosphor-icons/react/dist/ssr/Sun";
import { SwordIcon } from "@phosphor-icons/react/dist/ssr/Sword";
import { TargetIcon } from "@phosphor-icons/react/dist/ssr/Target";
import { TrophyIcon } from "@phosphor-icons/react/dist/ssr/Trophy";
import { UploadSimpleIcon } from "@phosphor-icons/react/dist/ssr/UploadSimple";
import { UserIcon } from "@phosphor-icons/react/dist/ssr/User";
import { XIcon } from "@phosphor-icons/react/dist/ssr/X";

export type PhosphorWeight = "thin" | "light" | "regular" | "bold" | "fill" | "duotone";

interface IconProps {
  className?: string;
  weight?: PhosphorWeight;
  "aria-hidden"?: boolean | "true" | "false";
}

interface LogoMarkProps extends IconProps {
  variant?: "default" | "badge";
  surface?: "auto" | "light" | "dark";
}

export function CpnsLogoMark({
  className = "w-8 h-8",
  variant = "default",
  surface = "auto",
}: LogoMarkProps) {
  const topFill =
    surface === "dark"
      ? "fill-[#5EEAD4]"
      : surface === "light"
        ? "fill-[#0D9488]"
        : "fill-[#0D9488] dark:fill-[#5EEAD4]";
  const bottomFill =
    surface === "dark"
      ? "fill-[#17967B]"
      : surface === "light"
        ? "fill-[#117560]"
        : "fill-[#117560] dark:fill-[#17967B]";
  const wingFill =
    surface === "dark"
      ? "fill-[#FAF9F5]"
      : surface === "light"
        ? "fill-[#0C100F]"
        : "fill-[#0C100F] dark:fill-[#FAF9F5]";

  const prismaContent = (
    <>
      <path d="M10.1 17.6L18.8 9L27.4 17.6V34.9L10.1 17.6Z" className={topFill} />
      <path d="M4.4 34.9L13 26.2L27.4 40.6V57.9L4.4 34.9Z" className={bottomFill} />
      <path d="M31.7 57.9V32L57.6 6.1V32L31.7 57.9Z" className={wingFill} />
    </>
  );

  if (variant === "badge") {
    return (
      <svg className={className} viewBox="0 0 64 64" fill="none" aria-hidden="true">
        <rect
          width="64"
          height="64"
          rx="14"
          className={
            surface === "dark"
              ? "fill-[#0C100F]"
              : surface === "light"
                ? "fill-[#FAF9F5]"
                : "fill-[#FAF9F5] dark:fill-[#0C100F]"
          }
        />
        <g transform="translate(7.2, 6.8) scale(0.78)">{prismaContent}</g>
      </svg>
    );
  }

  return (
    <svg className={className} viewBox="0 0 64 64" fill="none" aria-hidden="true">
      {prismaContent}
    </svg>
  );
}

/* Phosphor Icons UI Set (MIT Licence: https://github.com/phosphor-icons/core) */
export function IconDashboard({ className = "w-5 h-5", weight = "duotone" }: IconProps) {
  return <SquaresFourIcon className={className} weight={weight} aria-hidden="true" />;
}

export function IconBook({ className = "w-5 h-5", weight = "duotone" }: IconProps) {
  return <BookOpenIcon className={className} weight={weight} aria-hidden="true" />;
}

export function IconExam({ className = "w-5 h-5", weight = "duotone" }: IconProps) {
  return <ClipboardTextIcon className={className} weight={weight} aria-hidden="true" />;
}

export function IconBriefcase({ className = "w-5 h-5", weight = "duotone" }: IconProps) {
  return <BriefcaseIcon className={className} weight={weight} aria-hidden="true" />;
}

export function IconTrophy({ className = "w-5 h-5", weight = "duotone" }: IconProps) {
  return <TrophyIcon className={className} weight={weight} aria-hidden="true" />;
}

export function IconBookmark({ className = "w-5 h-5", weight = "duotone" }: IconProps) {
  return <BookmarkSimpleIcon className={className} weight={weight} aria-hidden="true" />;
}

export function IconChart({ className = "w-5 h-5", weight = "duotone" }: IconProps) {
  return <ChartBarIcon className={className} weight={weight} aria-hidden="true" />;
}

export function IconClock({ className = "w-5 h-5", weight = "duotone" }: IconProps) {
  return <ClockIcon className={className} weight={weight} aria-hidden="true" />;
}

export function IconUser({ className = "w-5 h-5", weight = "duotone" }: IconProps) {
  return <UserIcon className={className} weight={weight} aria-hidden="true" />;
}

export function IconUpload({ className = "w-5 h-5", weight = "duotone" }: IconProps) {
  return <UploadSimpleIcon className={className} weight={weight} aria-hidden="true" />;
}

export function IconFlag({ className = "w-5 h-5", weight = "duotone" }: IconProps) {
  return <FlagIcon className={className} weight={weight} aria-hidden="true" />;
}

export function IconChat({ className = "w-5 h-5", weight = "duotone" }: IconProps) {
  return <ChatsCircleIcon className={className} weight={weight} aria-hidden="true" />;
}

export function IconSun({ className = "w-5 h-5", weight = "duotone" }: IconProps) {
  return <SunIcon className={className} weight={weight} aria-hidden="true" />;
}

export function IconMoon({ className = "w-5 h-5", weight = "duotone" }: IconProps) {
  return <MoonIcon className={className} weight={weight} aria-hidden="true" />;
}

export function IconMenu({ className = "w-5 h-5", weight = "bold" }: IconProps) {
  return <ListIcon className={className} weight={weight} aria-hidden="true" />;
}

export function IconClose({ className = "w-5 h-5", weight = "bold" }: IconProps) {
  return <XIcon className={className} weight={weight} aria-hidden="true" />;
}

export function IconLogout({ className = "w-5 h-5", weight = "duotone" }: IconProps) {
  return <SignOutIcon className={className} weight={weight} aria-hidden="true" />;
}

export function IconCheckCircle({ className = "w-5 h-5", weight = "duotone" }: IconProps) {
  return <CheckCircleIcon className={className} weight={weight} aria-hidden="true" />;
}

export function IconSearch({ className = "w-5 h-5", weight = "duotone" }: IconProps) {
  return <MagnifyingGlassIcon className={className} weight={weight} aria-hidden="true" />;
}

export function IconShield({ className = "w-5 h-5", weight = "duotone" }: IconProps) {
  return <ShieldCheckIcon className={className} weight={weight} aria-hidden="true" />;
}

export function IconAward({ className = "w-5 h-5", weight = "duotone" }: IconProps) {
  return <MedalIcon className={className} weight={weight} aria-hidden="true" />;
}

export function IconDownload({ className = "w-5 h-5", weight = "duotone" }: IconProps) {
  return <DownloadSimpleIcon className={className} weight={weight} aria-hidden="true" />;
}

export function IconPrinter({ className = "w-5 h-5", weight = "duotone" }: IconProps) {
  return <PrinterIcon className={className} weight={weight} aria-hidden="true" />;
}

export function IconLink({ className = "w-5 h-5", weight = "duotone" }: IconProps) {
  return <LinkSimpleIcon className={className} weight={weight} aria-hidden="true" />;
}

export function IconArrowLeft({ className = "w-5 h-5", weight = "bold" }: IconProps) {
  return <ArrowLeftIcon className={className} weight={weight} aria-hidden="true" />;
}

export function IconArrowRight({ className = "w-5 h-5", weight = "bold" }: IconProps) {
  return <ArrowRightIcon className={className} weight={weight} aria-hidden="true" />;
}

export function IconArrowUpRight({ className = "w-5 h-5", weight = "bold" }: IconProps) {
  return <ArrowUpRightIcon className={className} weight={weight} aria-hidden="true" />;
}

export function IconDuel({ className = "w-5 h-5", weight = "duotone" }: IconProps) {
  return <SwordIcon className={className} weight={weight} aria-hidden="true" />;
}

export function IconCalculator({ className = "w-5 h-5", weight = "duotone" }: IconProps) {
  return <CalculatorIcon className={className} weight={weight} aria-hidden="true" />;
}

export function IconSparkle({ className = "w-5 h-5", weight = "duotone" }: IconProps) {
  return <SparkleIcon className={className} weight={weight} aria-hidden="true" />;
}

export function IconFlame({ className = "w-5 h-5", weight = "duotone" }: IconProps) {
  return <FlameIcon className={className} weight={weight} aria-hidden="true" />;
}

export function IconTarget({ className = "w-5 h-5", weight = "duotone" }: IconProps) {
  return <TargetIcon className={className} weight={weight} aria-hidden="true" />;
}

export function IconCalendar({ className = "w-5 h-5", weight = "duotone" }: IconProps) {
  return <CalendarCheckIcon className={className} weight={weight} aria-hidden="true" />;
}

export function IconCompass({ className = "w-5 h-5", weight = "duotone" }: IconProps) {
  return <CompassIcon className={className} weight={weight} aria-hidden="true" />;
}

export function IconGraduationCap({ className = "w-5 h-5", weight = "duotone" }: IconProps) {
  return <GraduationCapIcon className={className} weight={weight} aria-hidden="true" />;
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

export function IconAnimatedConfirm({ className = "w-5 h-5" }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" aria-hidden="true">
      <path
        fill="none"
        stroke="currentColor"
        strokeDasharray="26"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        d="M5 11l6 6l10 -10"
      >
        <animate fill="freeze" attributeName="stroke-dashoffset" dur="0.6s" values="26;0" />
      </path>
    </svg>
  );
}

export function IconAnimatedDocument({ className = "w-5 h-5" }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" aria-hidden="true">
      <g fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round">
        <path strokeDasharray="64" strokeWidth="2" d="M13 3l6 6v12h-14v-18h8">
          <animate fill="freeze" attributeName="stroke-dashoffset" dur="0.6s" values="64;0" />
        </path>
        <path strokeDasharray="14" strokeDashoffset="14" strokeWidth="1.8" d="M12.5 3v5.5h6.5">
          <animate fill="freeze" attributeName="stroke-dashoffset" begin="0.7s" dur="0.2s" to="0" />
        </path>
      </g>
    </svg>
  );
}

export function IconAnimatedClipboardArrow({ className = "w-5 h-5" }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" aria-hidden="true">
      <g fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round">
        <g strokeWidth="2">
          <path strokeDasharray="18" d="M12 3h7v8">
            <animate fill="freeze" attributeName="stroke-dashoffset" dur="0.3s" values="18;0" />
          </path>
          <path strokeDasharray="46" strokeDashoffset="46" d="M19 17v4h-14v-18h7">
            <animate fill="freeze" attributeName="stroke-dashoffset" begin="0.3s" dur="0.5s" to="0" />
          </path>
        </g>
        <path strokeDasharray="14" strokeDashoffset="14" strokeWidth="2" d="M14.5 3.5v3h-5v-3">
          <animate fill="freeze" attributeName="stroke-dashoffset" begin="0.8s" dur="0.2s" to="0" />
        </path>
        <g strokeWidth="2">
          <path strokeDasharray="12" strokeDashoffset="12" d="M21 14h-8.5">
            <animate fill="freeze" attributeName="stroke-dashoffset" begin="1s" dur="0.2s" to="0" />
          </path>
          <path strokeDasharray="8" strokeDashoffset="8" d="M12 14l3 3M12 14l3 -3">
            <animate fill="freeze" attributeName="stroke-dashoffset" begin="1.15s" dur="0.2s" to="0" />
          </path>
        </g>
      </g>
    </svg>
  );
}

export function IconAnimatedSpeedometer({ className = "w-5 h-5" }: IconProps) {
  const maskId = React.useId();
  return (
    <svg className={className} viewBox="0 0 24 24" aria-hidden="true">
      <defs>
        <mask id={maskId}>
          <path
            fill="none"
            stroke="#fff"
            strokeDasharray="46"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
            d="M5.64 19.36c-3.52 -3.51 -3.52 -9.21 0 -12.72c3.51 -3.52 9.21 -3.52 12.72 0c3.52 3.51 3.52 9.21 0 12.72"
          >
            <animate fill="freeze" attributeName="stroke-dashoffset" dur="0.5s" values="46;0" />
          </path>
          <path
            d="M12 14c0 0 0 0 0 0c0 0 0 0 0 0c0 0 0 0 0 0c0 0 0 0 0 0Z"
            transform="rotate(-100 12 13)"
          >
            <animate
              fill="freeze"
              attributeName="d"
              begin="0.5s"
              dur="0.2s"
              to="M17 13c0 2.76 -2.24 5 -5 5c-2.76 0 -5 -2.24 -5 -5c0 -2.76 5 -15 5 -15c0 0 5 12.24 5 15Z"
            />
            <animateTransform
              fill="freeze"
              attributeName="transform"
              begin="0.7s"
              dur="0.3s"
              type="rotate"
              values="-100 12 13;65 12 13"
            />
          </path>
        </mask>
      </defs>
      <g fill="currentColor">
        <path d="M0 0h24v24H0z" mask={`url(#${maskId})`} />
        <path
          d="M15 13c0 1.66 -1.34 3 -3 3c-1.66 0 -3 -1.34 -3 -3c0 -1.66 3 -11 3 -11c0 0 3 9.34 3 11Z"
          opacity="0"
          transform="rotate(-100 12 13)"
        >
          <set fill="freeze" attributeName="opacity" begin="0.5s" to="1" />
          <animate
            fill="freeze"
            attributeName="d"
            begin="0.5s"
            dur="0.2s"
            values="M12 14c0 0 0 0 0 0c0 0 0 0 0 0c0 0 0 0 0 0c0 0 0 0 0 0Z;M15 13c0 1.66 -1.34 3 -3 3c-1.66 0 -3 -1.34 -3 -3c0 -1.66 3 -11 3 -11c0 0 3 9.34 3 11Z"
          />
          <animateTransform
            fill="freeze"
            attributeName="transform"
            begin="0.7s"
            dur="0.3s"
            type="rotate"
            values="-100 12 13;65 12 13"
          />
        </path>
      </g>
    </svg>
  );
}

export function IconAnimatedCalendar({ className = "w-5 h-5" }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" aria-hidden="true">
      <path
        fill="none"
        stroke="currentColor"
        strokeDasharray="66"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        d="M12 4h7c0.55 0 1 0.45 1 1v14c0 0.55 -0.45 1 -1 1h-14c-0.55 0 -1 -0.45 -1 -1v-14c0 -0.55 0.45 -1 1 -1Z"
      >
        <animate fill="freeze" attributeName="stroke-dashoffset" dur="0.6s" values="66;0" />
      </path>
      <path fill="currentColor" d="M5 5h14v0h-14Z">
        <animate fill="freeze" attributeName="d" begin="0.6s" dur="0.2s" to="M5 5h14v3h-14Z" />
      </path>
      <g fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2">
        <path strokeDasharray="4" strokeDashoffset="4" d="M7 4v-2M17 4v-2">
          <animate fill="freeze" attributeName="stroke-dashoffset" begin="0.8s" dur="0.2s" to="0" />
        </path>
        <path strokeDasharray="12" strokeDashoffset="12" d="M7 11h10">
          <animate fill="freeze" attributeName="stroke-dashoffset" begin="0.8s" dur="0.2s" to="0" />
        </path>
        <path strokeDasharray="10" strokeDashoffset="10" d="M7 15h7">
          <animate fill="freeze" attributeName="stroke-dashoffset" begin="0.8s" dur="0.2s" to="0" />
        </path>
      </g>
    </svg>
  );
}

export function IconAnimatedSearch({ className = "w-5 h-5" }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" aria-hidden="true">
      <g fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2">
        <path
          strokeDasharray="40"
          d="M10.76 13.24c-2.34 -2.34 -2.34 -6.14 0 -8.49c2.34 -2.34 6.14 -2.34 8.49 0c2.34 2.34 2.34 6.14 0 8.49c-2.34 2.34 -6.14 2.34 -8.49 0Z"
        >
          <animate fill="freeze" attributeName="stroke-dashoffset" dur="0.5s" values="40;0" />
        </path>
        <path strokeDasharray="14" strokeDashoffset="14" d="M10.5 13.5l-7.5 7.5">
          <animate fill="freeze" attributeName="stroke-dashoffset" begin="0.5s" dur="0.2s" to="0" />
        </path>
      </g>
    </svg>
  );
}

/* EOS Icons SMIL Spinner - MIT Licence (https://gitlab.com/SUSE-UIUX/eos-icons) */
export function IconAnimatedSpinner({ className = "w-4 h-4" }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" aria-hidden="true">
      <path
        fill="currentColor"
        d="M12 2A10 10 0 1 0 22 12A10 10 0 0 0 12 2Zm0 18a8 8 0 1 1 8-8A8 8 0 0 1 12 20Z"
        opacity=".35"
      />
      <path fill="currentColor" d="M20 12h2A10 10 0 0 0 12 2V4A8 8 0 0 1 20 12Z">
        <animateTransform
          attributeName="transform"
          dur="1s"
          from="0 12 12"
          repeatCount="indefinite"
          to="360 12 12"
          type="rotate"
        />
      </path>
    </svg>
  );
}
