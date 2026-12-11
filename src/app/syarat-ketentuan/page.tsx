import React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import { buildPublicMetadata } from "@/lib/seo-meta";
import { CpnsLogoMark } from "@/components/Icons";
import { ThemeToggle } from "@/components/ThemeToggle";
import { JsonLd, buildBreadcrumbJsonLd } from "@/components/JsonLd";

export const metadata: Metadata = buildPublicMetadata({
  path: "/syarat-ketentuan",
  title: "Syarat & Ketentuan Layanan CPNSbisa!",
  description:
    "Syarat dan Ketentuan penggunaan platform simulasi CAT SKD & SKB CPNS gratis CPNSbisa!, aturan akun, integritas ujian, dan hak penggunaan materi.",
});

export default function SyaratKetentuanPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#FAF9F5] dark:bg-[#0C100F] text-[#101A17] dark:text-[#F2F7F4]">
      <JsonLd
        data={[
          {
            "@context": "https://schema.org",
            "@type": "WebPage",
            name: "Syarat & Ketentuan CPNSbisa!",
            url: "https://cpnsbisa.com/syarat-ketentuan",
            inLanguage: "id-ID",
          },
          buildBreadcrumbJsonLd([
            { name: "Beranda", path: "/" },
            { name: "Syarat & Ketentuan", path: "/syarat-ketentuan" },
          ]),
        ]}
      />
      <header className="w-full bg-white dark:bg-[#131917] border-b border-[#E5E3DB] dark:border-[#25302C]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
          <Link href="/" className="flex items-center gap-2.5 min-h-[44px] text-[#101A17] dark:text-[#F2F7F4]">
            <span className="w-8 h-8 rounded-lg bg-[#FAF9F5] dark:bg-[#0E1715] border border-[#E5E3DB] dark:border-[#25302C] inline-flex items-center justify-center shrink-0">
              <CpnsLogoMark className="w-6 h-6" />
            </span>
            <span className="font-extrabold text-lg">
              CPNS<span className="text-[#0F6855] dark:text-[#6EE0CC]">bisa!</span>
            </span>
          </Link>
          <div className="flex items-center gap-2.5">
            <Link
              href="/"
              className="inline-flex items-center min-h-[44px] px-3.5 rounded-xl text-xs font-semibold bg-[#FAF9F5] dark:bg-[#1B2320] border border-[#E5E3DB] dark:border-[#25302C] hover:border-[#117560] dark:hover:border-[#6EE0CC]/60 transition-colors"
            >
              Beranda
            </Link>
            <ThemeToggle compact />
          </div>
        </div>
      </header>

      <section className="bg-[#FCFBF8] dark:bg-[#101514] border-b border-[#E5E3DB] dark:border-[#25302C]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8 sm:py-11 space-y-2.5">
          <p className="text-xs font-semibold text-[#0F6855] dark:text-[#6EE0CC]">
            Dokumen Legal • Diperbarui 9 Desember 2026
          </p>
          <h1 className="font-editorial text-3xl sm:text-[40px] font-bold tracking-[-0.02em] leading-[1.14]">
            Syarat &amp; Ketentuan CPNSbisa!
          </h1>
          <p className="text-[15px] sm:text-base text-[#3B4A45] dark:text-[#B3C3BC] leading-[1.72] max-w-2xl">
            Dengan mengakses atau membuat akun di CPNSbisa! (https://cpnsbisa.com), kamu menyetujui
            ketentuan penggunaan layanan berikut.
          </p>
        </div>
      </section>

      <main id="main-content" className="flex-1 max-w-4xl w-full mx-auto px-4 sm:px-6 py-8 pb-16 space-y-5">
        <article className="rounded-2xl bg-white dark:bg-[#131917] border border-[#E5E3DB] dark:border-[#25302C] p-6 sm:p-8 space-y-7 text-[15px] leading-[1.78] text-[#24322D] dark:text-[#D8E2DD]">
          <section className="space-y-2.5">
            <h2 className="font-editorial text-xl font-bold text-[#101A17] dark:text-[#F2F7F4]">
              1. Sifat Layanan &amp; Penafian Afiliasi
            </h2>
            <p>
              CPNSbisa! adalah platform edukasi, simulasi CAT SKD &amp; SKB, serta alat bantu persiapan
              seleksi CPNS gratis yang dikelola secara independen. CPNSbisa! <strong>bukan</strong>{" "}
              platform resmi Badan Kepegawaian Negara (BKN), SSCASN, maupun kementerian/instansi
              pemerintah mana pun. Data formasi, jadwal, dan kisi-kisi disediakan sebagai referensi
              belajar; peserta tetap wajib memverifikasi informasi resmi di portal SSCASN BKN dan situs
              instansi tujuan.
            </p>
          </section>

          <section className="space-y-2.5">
            <h2 className="font-editorial text-xl font-bold text-[#101A17] dark:text-[#F2F7F4]">
              2. Akun Peserta &amp; Autentikasi
            </h2>
            <p>
              Kamu dapat mendaftar menggunakan alamat email aktif atau masuk langsung melalui akun Google
              (Google OAuth). Kamu bertanggung jawab menjaga keamanan akunmu, menggunakan nama tampilan
              yang wajar (tidak meniru nama tim pengelola atau admin), serta tidak membuat akun secara
              massal atau otomatis.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="font-editorial text-xl font-bold text-[#101A17] dark:text-[#F2F7F4]">
              3. Penggunaan yang Diperbolehkan &amp; Larangan
            </h2>
            <p>Seluruh fitur latihan disediakan gratis untuk persiapan belajar pribadi. Kamu dilarang:</p>
            <ul className="list-disc pl-5 space-y-1.5">
              <li>Melakukan scraping otomatis, spam permintaan, atau tindakan yang membebani server.</li>
              <li>Mencoba menembus keamanan, memanipulasi skor tryout, atau mengakali leaderboard.</li>
              <li>Mengirimkan komentar atau konten yang melanggar hukum, mengandung SARA, ujaran kebencian, atau promosi spam.</li>
              <li>Menyalin dan memperjualbelikan ulang bank soal, pembahasan, atau materi CPNSbisa! tanpa izin tertulis.</li>
            </ul>
          </section>

          <section className="space-y-2.5">
            <h2 className="font-editorial text-xl font-bold text-[#101A17] dark:text-[#F2F7F4]">
              4. Hak Kekayaan Intelektual
            </h2>
            <p>
              Merek CPNSbisa!, tampilan antarmuka, kode program, dan kumpulan materi latihan yang kami
              susun dilindungi hak kekayaan intelektual. Kamu diperbolehkan menggunakan materi, mencetak
              surat, dan membagikan sertifikat simulasi untuk keperluan belajar pribadi maupun non-komersial.
            </p>
          </section>

          <section className="space-y-2.5">
            <h2 className="font-editorial text-xl font-bold text-[#101A17] dark:text-[#F2F7F4]">
              5. Batasan Tanggung Jawab
            </h2>
            <p>
              Layanan CPNSbisa! disediakan sebagaimana adanya (<em>as is</em>). Kami terus berupaya
              menjaga akurasi soal, referensi regulasi, dan stabilitas sistem, namun tidak memberikan
              jaminan kelulusan seleksi CPNS maupun bertanggung jawab atas keputusan pendaftaran yang
              diambil berdasarkan referensi di situs ini.
            </p>
          </section>

          <section className="space-y-2.5">
            <h2 className="font-editorial text-xl font-bold text-[#101A17] dark:text-[#F2F7F4]">
              6. Privasi &amp; Perubahan Ketentuan
            </h2>
            <p>
              Pengelolaan data pribadi pengguna diatur secara terpisah dalam{" "}
              <Link href="/kebijakan-privasi" className="font-semibold text-[#0F6855] dark:text-[#6EE0CC] hover:underline">
                Kebijakan Privasi CPNSbisa!
              </Link>
              . Kami berhak menangguhkan akun yang melanggar ketentuan ini serta memperbarui Syarat &amp;
              Ketentuan sewaktu-waktu dengan mencantumkan tanggal pembaruan terbaru di bagian atas halaman.
            </p>
          </section>

          <section className="space-y-2.5 pt-4 border-t border-[#E5E3DB] dark:border-[#25302C]">
            <h2 className="font-editorial text-xl font-bold text-[#101A17] dark:text-[#F2F7F4]">
              7. Kontak Resmi
            </h2>
            <p>
              Untuk pertanyaan, masukan, atau laporan pelanggaran terkait Syarat &amp; Ketentuan ini,
              hubungi kami di{" "}
              <a
                href="mailto:raave@cpnsbisa.com"
                className="font-semibold text-[#0F6855] dark:text-[#6EE0CC] hover:underline"
              >
                raave@cpnsbisa.com
              </a>
              .
            </p>
          </section>
        </article>

        <div className="flex flex-wrap items-center justify-between gap-3 text-sm text-[#525E59] dark:text-[#9FB2AA]">
          <Link href="/" className="font-semibold text-[#0F6855] dark:text-[#6EE0CC] hover:underline">
            ← Kembali ke Beranda
          </Link>
          <div className="flex items-center gap-4">
            <Link href="/kebijakan-privasi" className="font-semibold text-[#0F6855] dark:text-[#6EE0CC] hover:underline">
              Kebijakan Privasi
            </Link>
            <Link href="/register" className="font-semibold text-[#0F6855] dark:text-[#6EE0CC] hover:underline">
              Daftar Gratis
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
}
