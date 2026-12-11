import React from "react";
import { PageLoadingCard } from "@/components/PageLoadingCard";

export default function Loading() {
  return (
    <PageLoadingCard
      label="Menyiapkan Ruang Ujian CAT..."
      sublabel="Memuat daftar soal dan timer simulasi."
    />
  );
}
