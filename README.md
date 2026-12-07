# CPNSbisa!

Platform latihan simulasi CAT SKD & SKB CPNS 2026 gratis berbasis web dengan arsitektur **Hybrid Pure Go API + Next.js 15 SSR**.

Live: [https://cpnsbisa.web.id](https://cpnsbisa.web.id)

## Arsitektur

Produksi berjalan dalam mode hybrid di belakang Nginx dan berbagi satu database SQLite (mode WAL) dengan format timestamp Prisma yang identik:

- **Pure Go API Server (`:8080`, `CGO_ENABLED=0`)**: Menangani seluruh 59+ API route (`/api/*`), 3 endpoint offload SSR CASN (`/api/casn/stats`, `/api/casn/jabatan-catalog`, `/api/casn/tahapan/nasional`), healthcheck (`/api/health`), SEO (`/robots.txt`, `/sitemap.xml`), PWA (`/manifest.webmanifest`, `/pwa-icon/{size}`), dan middleware keamanan (CSRF Origin/Referer/Sec-Fetch-Site + pemblokir header `Next-Action`).
- **Next.js 15 SSR UI (`:3000`)**: Merender halaman React/App Router dan meneruskan query dataset BKN 28.000+ formasi ke Go via `GO_API_BASE_URL=http://127.0.0.1:8080` sehingga beban memori V8 tetap rendah dan respon SSR cepat.

## Fitur Utama

- **Simulasi CAT SKD & SKB 2026 (KepmenPANRB No. 674/2026)**: 110 soal SKD dalam 100 menit (130 menit opsi disabilitas sensorik netra), 22 formasi SKB, navigasi Ragu-Ragu, Undo (`Ctrl+Z` / `U`), Kosongkan (`Backspace`), dan modal review sebelum submit.
- **Mode Ketat BKN (Anti-Curang)**: Fullscreen guard, deteksi pindah tab/window, batas pelanggaran, dan verifikasi proktor.
- **Sertifikat Kelulusan & Buku Pembahasan PDF (Pure Go)**: Generator PDF A4 vektor (`fpdf` + `go-qrcode/v2`) untuk sertifikat kelulusan lengkap QR verifikasi publik dan buku pembahasan 110 soal (mode lengkap atau khusus soal salah).
- **5 Alat Persiapan CPNS 2026**: Latihan Matriks Figural 3x3 (`/latihan-matriks`), Simulasi Ranking SKD+SKB (`/simulasi-ranking`), Generator Surat SSCASN (`/generator-surat`), Radar Formasi Sepi (`/formasi-sepi`), dan Analisis Heatmap Tempo CAT.
- **Bedah TIU 12 Episode**: Video panduan 9:16 via Cloudflare R2 CDN dengan mini-kuis interaktif per episode (`/bedah-tiu`).
- **Explorer Formasi & Jadwal BKN Live**: Pencarian 28.000+ formasi CASN, statistik gaji/kuota/pelamar, peluang jurusan, dan jadwal tahapan nasional (`/formasi`, `/statistik-formasi`, `/peluang-jurusan`, `/jadwal`).
- **Komunitas & Latihan Interaktif**: Duel 1v1 real-time (`/duel`), Ruang Mabar Grup (`/ruang-belajar`), Kuis Harian 5 soal, Custom Drill, Tes Diagnostik bertanda tangan HMAC, Chat Komunitas dengan filter anti-spam/anti-joki, Request Soal SKB, dan **Mimin AI Tutor** (multi-key Gemini + failover OpenAI-compatible).

## Tech Stack

- **Backend API**: Go 1.26 (`CGO_ENABLED=0`), `net/http`, `modernc.org/sqlite`, `golang-jwt/jwt/v5`, `golang.org/x/crypto/bcrypt`, `go-pdf/fpdf`, `yeqown/go-qrcode/v2`
- **Frontend & SSR**: Next.js 15 (App Router, React 19, TypeScript), Tailwind CSS v4
- **Schema & Seed**: Prisma ORM + SQLite (WAL)
- **Infra**: Nginx reverse proxy, systemd (`cpnsbisa-go.service`), PM2 (`cpnsbisa`), Cloudflare R2

## Struktur Direktori

```text
.
├── src/                # Next.js 15 App Router pages, UI components, dan helper SSR
├── prisma/             # Skema Prisma (schema.prisma) dan skrip seed bank soal/materi
├── go/
│   ├── app/            # Pure Go API server (59+ route, PDF engine, CASN engine, integration tests)
│   └── deploy/         # Unit systemd non-root, konfigurasi Nginx hybrid, dan panduan deploy
└── public/             # Aset statis publik
```

## Menjalankan Secara Lokal

1. Salin file environment dan isi variabel yang diperlukan:
   ```bash
   cp .env.example .env
   ```
2. Install dependency Node.js dan inisialisasi database SQLite (isi `SEED_ADMIN_PASSWORD` di `.env` sebelum seed):
   ```bash
   npm install
   npx prisma db push
   npx tsx --env-file=.env prisma/seed.ts
   ```
3. Jalankan Pure Go API server di port `8080`:
   ```bash
   cd go/app
   GO_API_ONLY=1 BIND_ADDR=127.0.0.1:8080 APP_ROOT=../.. go run .
   ```
4. Pada terminal lain, jalankan Next.js dev server:
   ```bash
   npm run dev
   ```
   Buka [http://localhost:3000](http://localhost:3000).

## Pengujian

```bash
# Integration & security hardening tests (Pure Go)
cd go/app && CGO_ENABLED=0 go test -v ./...

# TypeScript type-check (Next.js)
npx tsc --noEmit
```

## Build & Deploy Production

1. Build binary Linux statis Pure Go (tanpa cgo dan tanpa path lokal):
   ```bash
   cd go/app
   CGO_ENABLED=0 GOOS=linux GOARCH=amd64 go build -trimpath -ldflags "-s -w" -o bin/cpnsbisa-go-linux-amd64 .
   ```
2. Build Next.js production:
   ```bash
   npm run build
   ```
3. Pasang unit systemd dan routing Nginx sesuai panduan lengkap di [go/deploy/README.md](go/deploy/README.md).
