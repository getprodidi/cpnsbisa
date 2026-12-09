"use client";

import React, { useState } from "react";

interface ShareLinkBarProps {
  path: string;
  shareText: string;
}

export function ShareLinkBar({ path, shareText }: ShareLinkBarProps) {
  const [copied, setCopied] = useState(false);
  const fullUrl = `https://cpnsbisa.com${path}`;
  const waHref = `https://wa.me/?text=${encodeURIComponent(`${shareText}\n${fullUrl}`)}`;
  const xHref = `https://twitter.com/intent/tweet?text=${encodeURIComponent(shareText)}&url=${encodeURIComponent(fullUrl)}`;

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(fullUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      // Fallback for restricted clipboard contexts
      const input = document.createElement("input");
      input.value = fullUrl;
      document.body.appendChild(input);
      input.select();
      document.execCommand("copy");
      document.body.removeChild(input);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    }
  }

  return (
    <div className="flex flex-wrap items-center gap-2 pt-1">
      <span className="text-xs font-semibold text-[#525E59] dark:text-[#9FB2AA] mr-1">
        Bagikan info ini:
      </span>
      <button
        type="button"
        onClick={handleCopy}
        className="inline-flex items-center justify-center min-h-[44px] px-3.5 rounded-xl bg-white dark:bg-[#192220] border border-[#DDDAD0] dark:border-[#2C3A34] hover:border-[#117560] dark:hover:border-[#5EEAD4] text-xs font-semibold text-[#101A17] dark:text-[#F2F7F4] transition-colors"
      >
        {copied ? "✓ Link Tersalin" : "Salin Link"}
      </button>
      <a
        href={waHref}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center justify-center min-h-[44px] px-3.5 rounded-xl bg-[#EBF3EF] dark:bg-[#172420] border border-[#C6DED4] dark:border-[#2A423A] hover:border-[#117560] dark:hover:border-[#5EEAD4] text-xs font-semibold text-[#0F6855] dark:text-[#7FD9C8] transition-colors"
      >
        Share WhatsApp
      </a>
      <a
        href={xHref}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center justify-center min-h-[44px] px-3.5 rounded-xl bg-white dark:bg-[#192220] border border-[#DDDAD0] dark:border-[#2C3A34] hover:border-[#117560] dark:hover:border-[#5EEAD4] text-xs font-semibold text-[#101A17] dark:text-[#F2F7F4] transition-colors"
      >
        Share ke X
      </a>
    </div>
  );
}
