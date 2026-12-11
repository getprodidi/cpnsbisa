"use client";

import React, { useState } from "react";
import {
  getInstansiAbbr,
  getInstansiFallbackColor,
  getInstansiLogoPath,
} from "@/lib/instansi-logos";

interface InstansiLogoProps {
  name: string;
  size?: "xs" | "sm" | "md" | "lg";
  className?: string;
}

const SIZE_MAP = {
  xs: "w-6 h-6 rounded-full p-0.5 text-[10px]",
  sm: "w-8 h-8 rounded-lg p-1 text-[11px]",
  md: "w-11 h-11 rounded-xl p-1 text-xs",
  lg: "w-13 h-13 rounded-2xl p-1.5 text-sm",
};

const SIZE_PX: Record<NonNullable<InstansiLogoProps["size"]>, number> = {
  xs: 24,
  sm: 32,
  md: 44,
  lg: 52,
};

export function InstansiLogo({ name, size = "md", className = "" }: InstansiLogoProps) {
  const [imgFailed, setImgFailed] = useState(false);
  const logoPath = getInstansiLogoPath(name);
  const sizeCls = SIZE_MAP[size];
  const dim = SIZE_PX[size];

  if (!logoPath || imgFailed) {
    return (
      <span
        aria-hidden="true"
        className={`${sizeCls} ${getInstansiFallbackColor(name)} inline-flex items-center justify-center font-extrabold tracking-tight shrink-0 ${className}`}
      >
        {getInstansiAbbr(name)}
      </span>
    );
  }

  return (
    <span
      className={`${sizeCls} bg-white outline outline-1 -outline-offset-1 outline-black/10 dark:outline-white/10 inline-flex items-center justify-center shrink-0 overflow-hidden shadow-2xs ${className}`}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={logoPath}
        width={dim}
        height={dim}
        alt={`Logo ${name}`}
        loading="lazy"
        decoding="async"
        onError={() => setImgFailed(true)}
        className="w-full h-full object-contain"
      />
    </span>
  );
}
