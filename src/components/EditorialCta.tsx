import React from "react";
import Link from "next/link";
import { IconArrowRight } from "./Icons";

export type EditorialCtaVariant = "primary" | "secondary" | "frosted" | "frosted-accent";
export type EditorialCtaSize = "sm" | "md" | "lg";

interface EditorialCtaProps {
  children: React.ReactNode;
  href?: string;
  external?: boolean;
  onClick?: () => void;
  type?: "button" | "submit" | "reset";
  disabled?: boolean;
  variant?: EditorialCtaVariant;
  size?: EditorialCtaSize;
  fullWidth?: boolean;
  mobileFullWidth?: boolean;
  leadingIcon?: React.ReactNode;
  hideArrow?: boolean;
  className?: string;
  ariaLabel?: string;
  prefetch?: boolean;
}

const SIZE_CLASSES: Record<EditorialCtaSize, string> = {
  sm: "min-h-[44px] pl-3.5 pr-2 py-1.5 gap-2.5 text-xs sm:text-sm rounded-xl",
  md: "min-h-[44px] pl-4 pr-2.5 py-2 gap-3 text-xs sm:text-sm rounded-xl",
  lg: "min-h-[48px] pl-5 pr-2.5 py-2 gap-3.5 text-sm sm:text-base rounded-xl",
};

const COMPACT_NO_BUBBLE_PADDING: Record<EditorialCtaSize, string> = {
  sm: "min-h-[44px] px-3.5 gap-2 text-xs sm:text-sm rounded-xl",
  md: "min-h-[44px] px-4 gap-2 text-xs sm:text-sm rounded-xl",
  lg: "min-h-[48px] px-6 gap-2.5 text-sm sm:text-base rounded-xl",
};

const VARIANT_CLASSES: Record<EditorialCtaVariant, string> = {
  /* HyperUI CTA with icon bubble pattern (MIT) adapted to Botanical tokens */
  primary:
    "bg-[#117560] hover:bg-[#0D5D4C] dark:bg-[#5EEAD4] dark:hover:bg-[#34D8C1] text-white dark:text-[#0C100F] shadow-xs active:scale-[0.99]",
  secondary:
    "bg-white hover:bg-[#F3F2EC] dark:bg-[#131917] dark:hover:bg-[#1B2320] border border-[#DDDAD0] dark:border-[#25302C] hover:border-[#B9C7C0] dark:hover:border-[#3A4D46] text-[#101A17] dark:text-[#F2F7F4] shadow-xs active:scale-[0.99]",
  /* Adapted Uiverse "old emu 32" Frosted Glass Sweep (MIT) for dark surfaces */
  frosted: "btn-frosted-sweep active:scale-[0.99]",
  "frosted-accent":
    "btn-frosted-sheen bg-[#5EEAD4] hover:bg-[#34D8C1] text-[#0C100F] shadow-xs active:scale-[0.99]",
};

const BUBBLE_CLASSES: Record<EditorialCtaVariant, string> = {
  primary: "bg-white/15 dark:bg-[#0C100F]/12 text-white dark:text-[#0C100F]",
  secondary:
    "bg-[#F3F2EC] dark:bg-[#1B2320] text-[#525E59] dark:text-[#9FB2AA] group-hover:text-[#101A17] dark:group-hover:text-[#F2F7F4]",
  frosted: "bg-[#5EEAD4]/15 text-[#5EEAD4] group-hover:bg-[#5EEAD4]/25 group-hover:text-[#F2F7F4]",
  "frosted-accent": "bg-[#0C100F]/12 text-[#0C100F]",
};

const BUBBLE_SIZE: Record<EditorialCtaSize, string> = {
  sm: "w-6 h-6 rounded-lg",
  md: "w-7 h-7 rounded-lg",
  lg: "w-8 h-8 rounded-lg",
};

/**
 * Shared HyperUI Icon-Bubble and Frosted Glass Sweep CTA action control.
 */
export function EditorialCta({
  children,
  href,
  external = false,
  onClick,
  type = "button",
  disabled = false,
  variant = "primary",
  size = "md",
  fullWidth = false,
  mobileFullWidth = false,
  leadingIcon,
  hideArrow = false,
  className = "",
  ariaLabel,
  prefetch,
}: EditorialCtaProps) {
  const layoutCls = hideArrow ? COMPACT_NO_BUBBLE_PADDING[size] : SIZE_CLASSES[size];
  const widthCls = fullWidth
    ? "w-full justify-between sm:justify-center"
    : mobileFullWidth
      ? "w-full sm:w-auto justify-center"
      : "shrink-0 justify-center";
  const baseCls = [
    "group inline-flex items-center font-semibold transition-all whitespace-nowrap select-none",
    layoutCls,
    VARIANT_CLASSES[variant],
    widthCls,
    disabled ? "opacity-55 pointer-events-none" : "",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  const inner = (
    <>
      {leadingIcon && <span className="inline-flex shrink-0">{leadingIcon}</span>}
      <span>{children}</span>
      {!hideArrow && (
        <span
          aria-hidden="true"
          className={`inline-flex items-center justify-center shrink-0 transition-colors ${BUBBLE_SIZE[size]} ${BUBBLE_CLASSES[variant]}`}
        >
          <IconArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
        </span>
      )}
    </>
  );

  if (href) {
    if (external || href.startsWith("http") || href.startsWith("#")) {
      return (
        <a
          href={href}
          target={external ? "_blank" : undefined}
          rel={external ? "noopener noreferrer" : undefined}
          onClick={onClick}
          aria-label={ariaLabel}
          className={baseCls}
        >
          {inner}
        </a>
      );
    }
    return (
      <Link
        href={href}
        prefetch={prefetch}
        onClick={onClick}
        aria-label={ariaLabel}
        className={baseCls}
      >
        {inner}
      </Link>
    );
  }

  return (
    <button
      type={type}
      disabled={disabled}
      onClick={onClick}
      aria-label={ariaLabel}
      className={baseCls}
    >
      {inner}
    </button>
  );
}
