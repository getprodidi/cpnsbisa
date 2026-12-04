"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { IconCheckCircle } from "@/components/Icons";

interface MarkMaterialButtonProps {
  materialId: string;
  initialCompleted: boolean;
}

export function MarkMaterialButton({ materialId, initialCompleted }: MarkMaterialButtonProps) {
  const router = useRouter();
  const [completed, setCompleted] = useState(initialCompleted);
  const [loading, setLoading] = useState(false);

  async function handleToggle() {
    setLoading(true);
    try {
      const res = await fetch(`/api/materials/${materialId}/progress`, { method: "POST" });
      if (res.ok) {
        const data = await res.json();
        setCompleted(Boolean(data.completed));
        router.refresh();
      }
    } finally {
      setLoading(false);
    }
  }

  return (
    <button
      type="button"
      onClick={handleToggle}
      disabled={loading}
      aria-pressed={completed}
      className={`inline-flex items-center gap-2 min-h-[44px] px-4 rounded-lg text-sm font-semibold transition-colors ${
        completed
          ? "bg-[#DCFCE7] dark:bg-green-950/50 border border-green-300 dark:border-green-800 text-[#15803D] dark:text-[#4ADE80]"
          : "border border-[#DCE4F0] dark:border-[#263348] bg-white dark:bg-[#111827] hover:border-[#1D5CE5]"
      }`}
    >
      <IconCheckCircle className="w-5 h-5" />
      <span>
        {loading
          ? "Menyimpan..."
          : completed
            ? "Sudah Dibaca (Klik untuk batal)"
            : "Tandai Sudah Dibaca"}
      </span>
    </button>
  );
}
