import React from "react";
import type { Metadata } from "next";
import { getSessionUser } from "@/lib/auth";
import { AppShell } from "@/components/AppShell";
import { LandingNavbar } from "@/components/LandingNavbar";
import { SiteFooter } from "@/components/SiteFooter";
import { JsonLd, buildBreadcrumbJsonLd, buildWebAppJsonLd } from "@/components/JsonLd";
import { LatihanMatriksClient } from "./LatihanMatriksClient";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Latihan Matriks Figural 3x3 Tanpa Batas (TIU CPNS 2026)",
  description:
    "Simulator generator soal Penalaran Matriks 3x3 sesuai kisi-kisi baru KepmenPANRB 674/2026: rotasi, distribusi Latin, aritmetika elemen, XOR garis, pergeseran grid, dan HOTS 2 aturan gratis tanpa login.",
  alternates: { canonical: "/latihan-matriks" },
};

export default async function LatihanMatriksPage() {
  const user = await getSessionUser();

  if (user) {
    return (
      <AppShell user={user} mode="member" title="Latihan Matriks 3x3">
        <div className="max-w-5xl space-y-6">
          <section className="rounded-2xl bg-[#EBF3EF] dark:bg-[#172420] border border-[#CADED5] dark:border-[#28443C] p-5 sm:p-6 space-y-1.5">
            <p className="text-xs font-semibold text-[#0F6855] dark:text-[#6EE0CC]">
              Kisi-Kisi Baru TIU KepmenPANRB 674/2026 • Generator Prosedural Tanpa Batas
            </p>
            <h1 className="font-editorial text-2xl sm:text-3xl font-bold tracking-[-0.015em] text-[#101A17] dark:text-[#F2F7F4]">
              Simulator Penalaran Matriks 3x3
            </h1>
            <p className="text-sm text-[#3B4A45] dark:text-[#B3C3BC] max-w-2xl">
              Latih kepekaan pola visual dari 6 keluarga aturan resmi (rotasi, distribusi Latin,
              aritmetika elemen, XOR garis, geser grid, dan kombinasi 2 aturan) dengan sorotan langkah
              pembahasan otomatis.
            </p>
          </section>
          <LatihanMatriksClient isLoggedIn={true} />
        </div>
      </AppShell>
    );
  }

  return (
    <div className="min-h-screen bg-[#FAF9F5] dark:bg-[#0C100F] text-[#101A17] dark:text-[#F2F7F4]">
      <JsonLd
        data={[
          buildWebAppJsonLd({
            name: "Generator Latihan Matriks Figural 3x3 TIU CPNS 2026",
            description:
              "Simulator soal Penalaran Matriks 3x3 tanpa batas sesuai kisi-kisi TIU KepmenPANRB 674/2026 lengkap dengan 6 keluarga pola logika dan pembahasan otomatis.",
            path: "/latihan-matriks",
            category: "EducationalApplication",
          }),
          buildBreadcrumbJsonLd([
            { name: "Beranda", path: "/" },
            { name: "Latihan Matriks 3x3", path: "/latihan-matriks" },
          ]),
        ]}
      />
      <LandingNavbar isLoggedIn={false} isAdmin={false} />
      <main id="main-content">
        <section className="bg-[#FCFBF8] dark:bg-[#101514] border-b border-[#E5E3DB] dark:border-[#25302C]">
          <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-7 sm:py-10">
            <div className="max-w-3xl space-y-2.5">
              <p className="text-xs font-semibold text-[#0F6855] dark:text-[#6EE0CC]">
                Gratis tanpa login • Subtes Baru TIU Figural KepmenPANRB 674/2026
              </p>
              <h1 className="font-editorial text-3xl sm:text-4xl font-bold tracking-[-0.02em] text-[#101A17] dark:text-[#F2F7F4]">
                Generator Latihan Matriks Figural 3x3
              </h1>
              <p className="text-sm sm:text-base text-[#3B4A45] dark:text-[#B3C3BC] leading-relaxed">
                Ribuan variasi soal Penalaran Matriks 3x3 siap pakai dengan 6 keluarga pola logika
                dan pembahasan interaktif per baris &amp; kolom.
              </p>
            </div>
          </div>
        </section>

        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-7 sm:py-9">
          <LatihanMatriksClient isLoggedIn={false} />
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
