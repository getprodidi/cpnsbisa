import React from "react";
import type { Metadata } from "next";
import { getSessionUser } from "@/lib/auth";
import { LandingNavbar } from "@/components/LandingNavbar";
import { AppShell } from "@/components/AppShell";
import { GoogleOneClickBanner } from "@/components/GoogleOneClickBanner";
import { SiteFooter } from "@/components/SiteFooter";
import {
  JsonLd,
  buildBreadcrumbJsonLd,
  buildFaqJsonLd,
  buildWebAppJsonLd,
} from "@/components/JsonLd";
import { SanggahClient } from "./SanggahClient";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Cek Kelayakan & Generator Kalimat Sanggah Administrasi TMS CPNS 2026 | CPNSbisa!",
  description:
    "Cek apakah alasan TMS CPNS 2026 dari verifikator layak disanggah dan buat kalimat sanggah administrasi SSCASN yang baku, sopan, dan tepat sasaran untuk Masa Sanggah 9-11 Januari 2027.",
  alternates: { canonical: "/sanggah-administrasi" },
};

const FAQS = [
  {
    question: "Kapan jadwal Masa Sanggah Seleksi Administrasi CPNS 2026?",
    answer:
      "Berdasarkan jadwal resmi BKN, Pengumuman Hasil Seleksi Administrasi berlangsung 5-8 Januari 2027, Masa Sanggah 9-11 Januari 2027, Jawab Sanggah 9-13 Januari 2027, dan Pengumuman Pasca Sanggah 14-16 Januari 2027.",
  },
  {
    question: "Apakah saat Masa Sanggah boleh mengunggah ulang dokumen yang salah?",
    answer:
      "Tidak. Sesuai ketentuan resmi BKN, Masa Sanggah bukan untuk memperbaiki kesalahan pelamar atau mengunggah file susulan, melainkan untuk menyanggah apabila terjadi kekeliruan verifikasi dari panitia terhadap dokumen yang sudah diunggah dengan benar.",
  },
  {
    question: "Apakah data yang saya ketik di Generator Sanggah ini disimpan di server?",
    answer:
      "Tidak. Seluruh pemilihan kasus dan penyusunan kalimat sanggah diproses 100% secara lokal di browser perangkat kamu tanpa dikirim ke server CPNSbisa!.",
  },
];

export default async function SanggahAdministrasiPage() {
  const user = await getSessionUser();

  if (user) {
    return (
      <AppShell user={user} mode="member" title="Sanggah Administrasi TMS">
        <div className="max-w-6xl space-y-5">
          <section className="rounded-2xl bg-[#EBF3EF] dark:bg-[#172420] border border-[#C6DED4] dark:border-[#2A423A] p-5 sm:p-6 space-y-1.5">
            <p className="text-xs font-semibold text-[#0F6855] dark:text-[#7FD9C8]">
              Anti-TMS • Masa Sanggah SSCASN 9-11 Januari 2027
            </p>
            <h1 className="font-editorial text-2xl sm:text-3xl font-bold tracking-[-0.015em] text-[#101A17] dark:text-[#F2F7F4]">
              Cek Kelayakan &amp; Generator Kalimat Sanggah TMS CPNS 2026
            </h1>
            <p className="text-xs sm:text-sm text-[#3B4A45] dark:text-[#B3C3BC] max-w-2xl">
              Periksa apakah alasan TMS berasal dari kelalaian verifikator dan susun kalimat sanggah
              yang baku, ringkas, dan sopan siap tempel ke portal SSCASN.
            </p>
          </section>
          <SanggahClient />
        </div>
      </AppShell>
    );
  }

  return (
    <div className="min-h-screen bg-[#FAF9F5] dark:bg-[#0C100F] text-[#101A17] dark:text-[#F2F7F4]">
      <JsonLd
        data={[
          buildWebAppJsonLd({
            name: "Generator & Cek Kelayakan Sanggah Administrasi TMS CPNS 2026",
            description:
              "Alat gratis cek kelayakan sanggah TMS dan penyusun kalimat sanggah administrasi SSCASN CPNS 2026 100% lokal di browser.",
            path: "/sanggah-administrasi",
            category: "UtilitiesApplication",
          }),
          buildBreadcrumbJsonLd([
            { name: "Beranda", path: "/" },
            { name: "Sanggah Administrasi TMS 2026", path: "/sanggah-administrasi" },
          ]),
          buildFaqJsonLd(FAQS),
        ]}
      />
      <LandingNavbar isLoggedIn={false} isAdmin={false} />
      <section className="bg-[#FCFBF8] dark:bg-[#101514] border-b border-[#E5E3DB] dark:border-[#25302C]">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-7 sm:py-10">
          <div className="max-w-3xl space-y-2.5">
            <p className="text-xs font-semibold text-[#0F6855] dark:text-[#6EE0CC]">
              Gratis tanpa login • 100% Lokal di Browser
            </p>
            <h1 className="font-editorial text-3xl sm:text-[42px] font-bold tracking-[-0.02em] leading-[1.12] text-[#101A17] dark:text-[#F2F7F4]">
              Cek Kelayakan &amp; Generator Sanggah Administrasi TMS 2026
            </h1>
            <p className="text-[15.5px] sm:text-base text-[#3B4A45] dark:text-[#B3C3BC] leading-[1.72] max-w-[62ch]">
              Pahami alasan TMS mana yang benar-benar layak disanggah sesuai aturan BKN, lalu susun
              kalimat sanggah yang sopan, faktual, dan padat untuk Masa Sanggah 9-11 Januari 2027.
            </p>
          </div>
        </div>
      </section>

      <main id="main-content" className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-6 pb-16 space-y-8">
        <SanggahClient />

        <section className="rounded-2xl bg-white dark:bg-[#131917] border border-[#E5E3DB] dark:border-[#25302C] p-5 sm:p-7 space-y-4">
          <h2 className="font-editorial text-xl sm:text-2xl font-bold">
            Pertanyaan Umum tentang Masa Sanggah CPNS 2026
          </h2>
          <div className="divide-y divide-[#E5E3DB] dark:divide-[#25302C]">
            {FAQS.map((faq) => (
              <div key={faq.question} className="py-4 first:pt-1 last:pb-0 space-y-1.5">
                <h3 className="font-bold text-[15px] text-[#101A17] dark:text-[#F2F7F4]">
                  {faq.question}
                </h3>
                <p className="text-sm text-[#3B4A45] dark:text-[#B3C3BC] leading-relaxed">
                  {faq.answer}
                </p>
              </div>
            ))}
          </div>
        </section>

        <GoogleOneClickBanner
          nextPath="/tryouts/skd"
          title="Sambil tunggu pengumuman administrasi, mulai cicil skor SKD gratis"
          description="Masuk 1 klik lewat Google untuk akses 12 paket Tryout Akbar SKD 110 soal, 23 formasi SKB, dan pembahasan resmi sebelum CAT 2-21 Februari 2027."
        />
      </main>
      <SiteFooter />
    </div>
  );
}
