# CPNSbisa!

Platform latihan simulasi CAT SKD & SKB CPNS gratis berbasis web yang dibangun dengan **Next.js 15**, **Prisma**, **SQLite**, dan **Tailwind CSS v4**.

Live: [https://cpnsbisa.web.id](https://cpnsbisa.web.id)

## Fitur Utama (v2.4)

- **Simulasi CAT SKD & SKB Realistis**: Timer 100 menit, navigasi 110 soal, mode Ragu-Ragu, Undo hingga 30 langkah (`Ctrl+Z` / `U`), tombol Kosongkan (`Backspace`), dan modal **Review Jawaban Sebelum Kumpulkan**.
- **Mode Ketat BKN (Anti-Curang)**: Fullscreen guard, deteksi pindah tab/window, dan validasi proktor 0 pelanggaran.
- **Sertifikat Kelulusan Digital PDF A4 + QR Verifikasi**: Terbit otomatis khusus bagi peserta yang lulus seluruh Passing Grade (TWK, TIU, TKP), lengkap dengan halaman verifikasi publik via QR Code.
- **Export Buku Pembahasan PDF (A4)**: Unduh seluruh 110 soal beserta kunci dan pembahasan lengkap, atau pilih mode **Khusus Soal Salah**.
- **Analisis Progres & Rekomendasi Modul Prioritas**: Grafik radar kelemahan per topik plus rekomendasi 4 modul bacaan prioritas dari skor terendah.
- **Filter & Pencarian Instan**: Cari soal pembahasan berdasarkan kata kunci, subtes, topik, atau status jawaban, serta filter modul materi berdasarkan topik dan status baca.
- **Tryout Akbar, Challenge Link, AI Tutor, & Radar Formasi SSCASN**.

## Tech Stack

- **Framework**: Next.js 15 (App Router, React 19, TypeScript)
- **Database**: Prisma ORM + SQLite
- **Styling**: Tailwind CSS v4
- **PDF & QR**: `pdf-lib`, `qrcode`
- **Auth & Security**: `bcryptjs`, `jose` JWT HTTP-only cookies, sliding-window rate limiter

## Menjalankan Secara Lokal

1. Salin file konfigurasi environment:
   ```bash
   cp .env.example .env
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Push skema Prisma dan jalankan seed awal. Seed tidak punya password bawaan, jadi isi
   `SEED_ADMIN_PASSWORD` di `.env` terlebih dahulu:
   ```bash
   npx prisma db push
   npx tsx --env-file=.env prisma/seed.ts
   ```
4. Jalankan server development:
   ```bash
   npm run dev
   ```
   Buka [http://localhost:3000](http://localhost:3000).

## Build Production

```bash
npm run build
npm run start
```
