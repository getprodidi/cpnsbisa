import React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import { buildPublicMetadata } from "@/lib/seo-meta";
import { CpnsLogoMark } from "@/components/Icons";
import { ThemeToggle } from "@/components/ThemeToggle";
import { JsonLd, buildBreadcrumbJsonLd } from "@/components/JsonLd";

export const metadata: Metadata = buildPublicMetadata({
  path: "/kebijakan-privasi",
  title: "Kebijakan Privasi Pengguna CPNSbisa!",
  description:
    "Kebijakan Privasi CPNSbisa! mengenai pengumpulan, penggunaan, keamanan, dan penghapusan data peserta termasuk layanan Masuk dengan Google.",
});

export default function KebijakanPrivasiPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#FAF9F5] dark:bg-[#0C100F] text-[#101A17] dark:text-[#F2F7F4]">
      <JsonLd
        data={[
          {
            "@context": "https://schema.org",
            "@type": "WebPage",
            name: "Kebijakan Privasi CPNSbisa!",
            url: "https://cpnsbisa.com/kebijakan-privasi",
            inLanguage: "id-ID",
          },
          buildBreadcrumbJsonLd([
            { name: "Beranda", path: "/" },
            { name: "Kebijakan Privasi", path: "/kebijakan-privasi" },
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
            Kebijakan Privasi CPNSbisa!
          </h1>
          <p className="text-[15px] sm:text-base text-[#3B4A45] dark:text-[#B3C3BC] leading-[1.72] max-w-2xl">
            Kebijakan ini menjelaskan bagaimana CPNSbisa! (https://cpnsbisa.com) mengumpulkan,
            menggunakan, melindungi, dan mengelola data pribadi kamu saat menggunakan platform latihan
            CAT SKD &amp; SKB CPNS kami.
          </p>
        </div>
      </section>

      <main id="main-content" className="flex-1 max-w-4xl w-full mx-auto px-4 sm:px-6 py-8 pb-16 space-y-5">
        <article className="rounded-2xl bg-white dark:bg-[#131917] border border-[#E5E3DB] dark:border-[#25302C] p-6 sm:p-8 space-y-7 text-[15px] leading-[1.78] text-[#24322D] dark:text-[#D8E2DD]">
          <section className="space-y-2.5">
            <h2 className="font-editorial text-xl font-bold text-[#101A17] dark:text-[#F2F7F4]">
              1. Ruang Lingkup Layanan
            </h2>
            <p>
              CPNSbisa! adalah platform edukasi dan simulasi persiapan seleksi CPNS gratis yang dikelola
              secara independen dan tidak berafiliasi dengan Badan Kepegawaian Negara (BKN) maupun
              instansi pemerintah mana pun. Kami berkomitmen melindungi privasi pengguna sesuai prinsip
              perlindungan data pribadi (UU No. 27 Tahun 2022 tentang Pelindungan Data Pribadi).
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="font-editorial text-xl font-bold text-[#101A17] dark:text-[#F2F7F4]">
              2. Data yang Kami Kumpulkan
            </h2>
            <ul className="list-disc pl-5 space-y-2">
              <li>
                <strong className="text-[#101A17] dark:text-[#F2F7F4]">Pendaftaran via Email:</strong>{" "}
                nama lengkap, alamat email, kata sandi (disimpan menggunakan hash kriptografi{" "}
                <code className="text-xs px-1.5 py-0.5 rounded bg-[#F3F2EC] dark:bg-[#1B2320]">bcrypt</code>{" "}
                dan tidak pernah disimpan dalam teks biasa), serta target persiapan opsional (instansi,
                formasi SKB, dan target soal harian).
              </li>
              <li>
                <strong className="text-[#101A17] dark:text-[#F2F7F4]">
                  Masuk / Daftar dengan Google (Google OAuth 2.0):
                </strong>{" "}
                jika kamu memilih opsi <em>Lanjut dengan Google</em>, kami hanya meminta ruang lingkup
                dasar (<code className="text-xs px-1.5 py-0.5 rounded bg-[#F3F2EC] dark:bg-[#1B2320]">openid</code>,{" "}
                <code className="text-xs px-1.5 py-0.5 rounded bg-[#F3F2EC] dark:bg-[#1B2320]">email</code>,{" "}
                <code className="text-xs px-1.5 py-0.5 rounded bg-[#F3F2EC] dark:bg-[#1B2320]">profile</code>)
                untuk menerima <strong>alamat email terverifikasi</strong> dan <strong>nama profil</strong>{" "}
                dari akun Google kamu. Kami tidak meminta akses ke Gmail, Google Drive, Kontak, Kalender,
                atau layanan Google lainnya, serta tidak pernah menerima kata sandi akun Google kamu.
              </li>
              <li>
                <strong className="text-[#101A17] dark:text-[#F2F7F4]">Aktivitas Belajar:</strong>{" "}
                riwayat tryout CAT, skor TWK/TIU/TKP/SKB, streak harian, bookmark soal, peringkat
                leaderboard, komentar pembahasan, dan laporan soal yang kamu kirimkan.
              </li>
              <li>
                <strong className="text-[#101A17] dark:text-[#F2F7F4]">Data Teknis &amp; Keamanan:</strong>{" "}
                cookie sesi login (<code className="text-xs px-1.5 py-0.5 rounded bg-[#F3F2EC] dark:bg-[#1B2320]">cpnsbisa_session</code>,
                bersifat <code className="text-xs px-1.5 py-0.5 rounded bg-[#F3F2EC] dark:bg-[#1B2320]">HttpOnly</code>{" "}
                dan <code className="text-xs px-1.5 py-0.5 rounded bg-[#F3F2EC] dark:bg-[#1B2320]">Secure</code>)
                serta catatan alamat IP pendaftaran dan login terakhir untuk mencegah spam, brute-force,
                dan penyalahgunaan layanan.
              </li>
            </ul>
          </section>

          <section className="space-y-2.5">
            <h2 className="font-editorial text-xl font-bold text-[#101A17] dark:text-[#F2F7F4]">
              3. Fitur yang Diproses 100% Lokal di Browser
            </h2>
            <p>
              Untuk menjaga keamanan dokumen sensitif peserta, fitur{" "}
              <Link href="/alat-berkas" className="font-semibold text-[#0F6855] dark:text-[#6EE0CC] hover:underline">
                Alat Berkas SSCASN
              </Link>
              ,{" "}
              <Link href="/generator-surat" className="font-semibold text-[#0F6855] dark:text-[#6EE0CC] hover:underline">
                Generator Surat CPNS
              </Link>
              , dan pratinjau kamera pada <strong>Mode Ketat BKN</strong> diproses sepenuhnya di browser
              perangkat kamu. Dokumen pendaftaran (KTP, ijazah, pasfoto, isi surat) maupun rekaman kamera
              tidak pernah diunggah atau disimpan di server CPNSbisa!.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="font-editorial text-xl font-bold text-[#101A17] dark:text-[#F2F7F4]">
              4. Penggunaan Data &amp; Kepatuhan Google API
            </h2>
            <p>Kami menggunakan data pribadi kamu semata-mata untuk:</p>
            <ul className="list-disc pl-5 space-y-1.5">
              <li>Mengautentikasi akun dan menjaga keamanan sesi login kamu.</li>
              <li>Menyimpan progres latihan, statistik belajar, sertifikat simulasi, dan leaderboard.</li>
              <li>Menanggapi laporan soal, masukan, atau permintaan dukungan teknis.</li>
            </ul>
            <p>
              Penggunaan dan pemindahan informasi yang diterima CPNSbisa! dari Google API mematuhi{" "}
              <a
                href="https://developers.google.com/terms/api-services-user-data-policy"
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-[#0F6855] dark:text-[#6EE0CC] hover:underline"
              >
                Google API Services User Data Policy
              </a>
              , termasuk persyaratan <strong>Limited Use</strong>. Kami tidak pernah menjual, menyewakan,
              atau membagikan data pengguna kepada pengiklan, broker data, maupun pihak ketiga untuk tujuan
              pemasaran.
            </p>
          </section>

          <section className="space-y-2.5">
            <h2 className="font-editorial text-xl font-bold text-[#101A17] dark:text-[#F2F7F4]">
              5. Keamanan &amp; Retensi Data
            </h2>
            <p>
              Seluruh komunikasi antara browser kamu dan server CPNSbisa! dienkripsi melalui HTTPS (TLS).
              Proses autentikasi Google menggunakan protokol OAuth 2.0 dengan PKCE (S256) dan proteksi
              state anti-CSRF sekali pakai. Kami menyimpan data akun selama akun kamu aktif atau hingga
              kamu mengajukan penghapusan akun.
            </p>
          </section>

          <section className="space-y-2.5">
            <h2 className="font-editorial text-xl font-bold text-[#101A17] dark:text-[#F2F7F4]">
              6. Hak Pengguna &amp; Penghapusan Akun
            </h2>
            <p>
              Kamu berhak mengubah nama dan preferensi profil kapan saja melalui halaman{" "}
              <Link href="/profile" className="font-semibold text-[#0F6855] dark:text-[#6EE0CC] hover:underline">
                Profil
              </Link>
              . Untuk meminta penghapusan akun dan seluruh data terkait secara permanen, kirim email dari
              alamat email terdaftar ke{" "}
              <a
                href="mailto:raave@cpnsbisa.com"
                className="font-semibold text-[#0F6855] dark:text-[#6EE0CC] hover:underline"
              >
                raave@cpnsbisa.com
              </a>{" "}
              dengan subjek <strong>Permintaan Hapus Akun CPNSbisa!</strong>. Permintaan akan diproses
              paling lambat dalam 7 hari kerja. Kamu juga dapat mencabut akses login Google kapan saja
              melalui pengaturan keamanan Akun Google kamu.
            </p>
          </section>

          <section className="space-y-2.5 pt-4 border-t border-[#E5E3DB] dark:border-[#25302C]">
            <h2 className="font-editorial text-xl font-bold text-[#101A17] dark:text-[#F2F7F4]">
              7. Hubungi Kami
            </h2>
            <p>
              Jika ada pertanyaan mengenai Kebijakan Privasi ini atau pengelolaan data pribadi kamu,
              hubungi kami melalui email resmi:{" "}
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
            <Link href="/syarat-ketentuan" className="font-semibold text-[#0F6855] dark:text-[#6EE0CC] hover:underline">
              Syarat &amp; Ketentuan
            </Link>
            <Link href="/login" className="font-semibold text-[#0F6855] dark:text-[#6EE0CC] hover:underline">
              Masuk Akun
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
}
