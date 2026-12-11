import React from "react";
import { PageLoadingCard } from "@/components/PageLoadingCard";

export default function Loading() {
  return (
    <PageLoadingCard
      label="Memuat Panel Admin..."
      sublabel="Menyiapkan metrik, pengguna, dan data moderasi."
    />
  );
}
