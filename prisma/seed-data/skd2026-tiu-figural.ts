import type { QuestionSeed } from "./skd-questions";

/**
 * 12 Soal Baru TIU Figural Penalaran Matriks 3x3 Kurikulum SKD CPNS 2026 (KepmenPANRB 674/2026).
 * Seluruh 12 soal terhubung 1-to-1 ke SVG Matriks 3x3 + 5 kartu opsi SVG di src/lib/figural/skd2026-visuals.ts.
 * Distribusi kesulitan: 3 Mudah, 3 Sedang, 3 Sulit, 3 HOTS (Sangat Sulit).
 */
export const skd2026TiuFiguralQuestions: QuestionSeed[] = [
  {
    topicSlug: "tiu-penalaran-matriks",
    sourceNote: "Kisi-kisi SKD 2026 (KepmenPANRB 674/2026) • Penalaran Matriks 3x3 • Level: Mudah",
    content:
      "[MATRIKS-2026-01] Perhatikan matriks figural 3x3 berikut. Setiap baris dan kolom memuat tepat satu Lingkaran Hitam, satu Persegi Hitam, dan satu Segitiga Hitam. Gambar yang tepat mengisi tanda tanya (?) adalah...",
    explanation:
      "Aturan Latin Square bentuk: setiap baris dan kolom wajib memuat tepat satu Lingkaran, satu Persegi, dan satu Segitiga. Pada Baris 3 sudah terdapat Lingkaran Hitam (Kolom 1) dan Persegi Hitam (Kolom 2), sedangkan Kolom 3 sudah memuat Lingkaran Hitam (Baris 1) dan Persegi Hitam (Baris 2). Maka sel (?) pasti Segitiga Hitam (Opsi B).",
    options: [
      { label: "A", content: "Lingkaran Hitam", scoreWeight: 0 },
      { label: "B", content: "Segitiga Hitam", scoreWeight: 5 },
      { label: "C", content: "Persegi Hitam", scoreWeight: 0 },
      { label: "D", content: "Segitiga Putih", scoreWeight: 0 },
      { label: "E", content: "Belah Ketupat Hitam", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "tiu-penalaran-matriks",
    sourceNote: "Kisi-kisi SKD 2026 (KepmenPANRB 674/2026) • Penalaran Matriks 3x3 • Level: Mudah",
    content:
      "[MATRIKS-2026-02] Perhatikan matriks figural 3x3 berpola warna belah ketupat berikut. Gambar yang tepat melengkapi kotak tanda tanya (?) adalah...",
    explanation:
      "Setiap baris dan kolom memuat tepat satu Belah Ketupat Hitam, satu Belah Ketupat Abu-abu, dan satu Belah Ketupat Putih (Latin Square warna). Pada Baris 3 sudah terdapat Abu-abu dan Hitam; pada Kolom 3 sudah terdapat Hitam dan Abu-abu. Maka sel (?) adalah Belah Ketupat Putih (Opsi D).",
    options: [
      { label: "A", content: "Belah Ketupat Hitam", scoreWeight: 0 },
      { label: "B", content: "Belah Ketupat Abu-abu", scoreWeight: 0 },
      { label: "C", content: "Persegi Putih", scoreWeight: 0 },
      { label: "D", content: "Belah Ketupat Putih", scoreWeight: 5 },
      { label: "E", content: "Lingkaran Putih", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "tiu-penalaran-matriks",
    sourceNote: "Kisi-kisi SKD 2026 (KepmenPANRB 674/2026) • Penalaran Matriks 3x3 • Level: Mudah",
    content:
      "[MATRIKS-2026-03] Perhatikan matriks penjumlahan titik 3x3 berikut (Kolom 1 + Kolom 2 = Kolom 3). Gambar yang tepat menggantikan tanda tanya (?) adalah...",
    explanation:
      "Cek pola per baris: Baris 1 = 1 titik + 2 titik = 3 titik; Baris 2 = 2 titik + 2 titik = 4 titik. Maka Baris 3 = 1 titik + 4 titik = 5 titik (Opsi A).",
    options: [
      { label: "A", content: "5 Titik", scoreWeight: 5 },
      { label: "B", content: "3 Titik", scoreWeight: 0 },
      { label: "C", content: "4 Titik", scoreWeight: 0 },
      { label: "D", content: "6 Titik", scoreWeight: 0 },
      { label: "E", content: "2 Titik", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "tiu-penalaran-matriks",
    sourceNote: "Kisi-kisi SKD 2026 (KepmenPANRB 674/2026) • Penalaran Matriks 3x3 • Level: Sedang",
    content:
      "[MATRIKS-2026-04] Perhatikan matriks 3x3 dengan dua atribut (bentuk dan warna) berikut. Gambar yang tepat melengkapi sel tanda tanya (?) adalah...",
    explanation:
      "Pecah dua atribut terpisah: (1) Bentuk mengikuti Latin Square (Lingkaran, Persegi, Segitiga): Baris 3 sudah punya Lingkaran dan Persegi, maka kurang Segitiga. (2) Warna mengikuti Latin Square (Hitam, Abu-abu, Putih): Baris 3 sudah punya Hitam dan Abu-abu, maka kurang Putih. Gabungan keduanya = Segitiga Putih (Opsi C).",
    options: [
      { label: "A", content: "Segitiga Hitam", scoreWeight: 0 },
      { label: "B", content: "Segitiga Abu-abu", scoreWeight: 0 },
      { label: "C", content: "Segitiga Putih", scoreWeight: 5 },
      { label: "D", content: "Persegi Putih", scoreWeight: 0 },
      { label: "E", content: "Lingkaran Putih", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "tiu-penalaran-matriks",
    sourceNote: "Kisi-kisi SKD 2026 (KepmenPANRB 674/2026) • Penalaran Matriks 3x3 • Level: Sedang",
    content:
      "[MATRIKS-2026-05] Perhatikan matriks rotasi panah 3x3 berikut. Tentukan arah panah yang paling tepat mengisi tanda tanya (?)...",
    explanation:
      "Setiap bergeser 1 kolom ke kanan, panah berputar +90 derajat searah jarum jam (CW); setiap turun 1 baris, panah juga berputar +90 derajat CW. Baris 3: Bawah (180°) -> Kiri (270°) -> Atas (360° = 0°). Cek Kolom 3: Bawah (180°) -> Kiri (270°) -> Atas (0°). Keduanya konsisten menghasilkan Panah Atas (Opsi E).",
    options: [
      { label: "A", content: "Panah Kanan", scoreWeight: 0 },
      { label: "B", content: "Panah Bawah", scoreWeight: 0 },
      { label: "C", content: "Panah Kiri", scoreWeight: 0 },
      { label: "D", content: "Panah Kanan-Atas", scoreWeight: 0 },
      { label: "E", content: "Panah Atas", scoreWeight: 5 },
    ],
  },
  {
    topicSlug: "tiu-penalaran-matriks",
    sourceNote: "Kisi-kisi SKD 2026 (KepmenPANRB 674/2026) • Penalaran Matriks 3x3 • Level: Sedang",
    content:
      "[MATRIKS-2026-06] Perhatikan matriks garis vertikal 3x3 berikut. Amati hubungan antarkolom dari atas ke bawah, lalu tentukan isi tanda tanya (?)...",
    explanation:
      "Uji pola vertikal per kolom (Baris 1 + Baris 2 = Baris 3): Kolom 1 = 1 + 2 = 3 garis; Kolom 2 = 2 + 3 = 5 garis. Maka Kolom 3 = 2 + 2 = 4 garis (Opsi B).",
    options: [
      { label: "A", content: "3 Garis", scoreWeight: 0 },
      { label: "B", content: "4 Garis", scoreWeight: 5 },
      { label: "C", content: "5 Garis", scoreWeight: 0 },
      { label: "D", content: "2 Garis", scoreWeight: 0 },
      { label: "E", content: "6 Garis", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "tiu-penalaran-matriks",
    sourceNote: "Kisi-kisi SKD 2026 (KepmenPANRB 674/2026) • Penalaran Matriks 3x3 • Level: Sulit",
    content:
      "[MATRIKS-2026-07] Perhatikan matriks superposisi sisi kotak 3x3 berikut (Kolom 1 digabung dengan Kolom 2 menghasilkan Kolom 3). Gambar yang tepat mengisi tanda tanya (?) adalah...",
    explanation:
      "Aturan superposisi gabung (OR): semua segmen sisi dari Kolom 1 dan Kolom 2 digabungkan di Kolom 3. Baris 1: [Atas] + [Bawah] = [Atas, Bawah]. Baris 2: [Atas, Kiri] + [Kanan] = [Atas, Kiri, Kanan]. Baris 3: [Bawah, Kiri] + [Atas, Kanan] = keempat sisi lengkap [Atas, Bawah, Kiri, Kanan] (Opsi D).",
    options: [
      { label: "A", content: "Sisi Atas dan Bawah", scoreWeight: 0 },
      { label: "B", content: "Sisi Kiri dan Kanan", scoreWeight: 0 },
      { label: "C", content: "Sisi Atas, Bawah, dan Kiri", scoreWeight: 0 },
      { label: "D", content: "Empat Sisi Lengkap (Persegi Penuh)", scoreWeight: 5 },
      { label: "E", content: "Sisi Atas, Kiri, dan Kanan", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "tiu-penalaran-matriks",
    sourceNote: "Kisi-kisi SKD 2026 (KepmenPANRB 674/2026) • Penalaran Matriks 3x3 • Level: Sulit",
    content:
      "[MATRIKS-2026-08] Perhatikan matriks superposisi XOR garis 3x3 berikut: jika garis yang sama muncul di Kolom 1 dan Kolom 2, garis tersebut SALING MENGHILANGKAN di Kolom 3; garis yang berbeda tetap dipertahankan. Gambar pengisi (?) adalah...",
    explanation:
      "Cek aturan XOR per baris: Baris 1 {/, -} XOR {-, |} = {/, |} (garis - hilang). Baris 2 {\\, |} XOR {/, |} = {/, \\} (garis | hilang). Baris 3 {/, \\, -} XOR {\\, |}: garis \\ sama sehingga hilang, tersisa garis /, -, dan | (Opsi A).",
    options: [
      { label: "A", content: "Garis /, -, dan |", scoreWeight: 5 },
      { label: "B", content: "Garis \\ saja", scoreWeight: 0 },
      { label: "C", content: "Garis /, \\, dan |", scoreWeight: 0 },
      { label: "D", content: "Garis - dan | saja", scoreWeight: 0 },
      { label: "E", content: "Keempat Garis (/, \\, -, |)", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "tiu-penalaran-matriks",
    sourceNote: "Kisi-kisi SKD 2026 (KepmenPANRB 674/2026) • Penalaran Matriks 3x3 • Level: Sulit",
    content:
      "[MATRIKS-2026-09] Perhatikan matriks 3x3 bangun bersarang (luar dan dalam) berikut. Amati aturan terpisah untuk bangun luar dan bangun dalam, lalu pilih gambar yang mengisi tanda tanya (?)...",
    explanation:
      "Dua aturan independen: (1) Bangun LUAR (warna abu-abu) konsisten per baris: Baris 1 = Lingkaran, Baris 2 = Persegi, Baris 3 = Segitiga. (2) Bangun DALAM (warna putih) konsisten per kolom: Kolom 1 = Segitiga, Kolom 2 = Lingkaran, Kolom 3 = Persegi. Maka sel Baris 3 Kolom 3 adalah Segitiga luar berisi Persegi dalam (Opsi C).",
    options: [
      { label: "A", content: "Segitiga berisi Lingkaran", scoreWeight: 0 },
      { label: "B", content: "Persegi berisi Segitiga", scoreWeight: 0 },
      { label: "C", content: "Segitiga berisi Persegi", scoreWeight: 5 },
      { label: "D", content: "Segitiga berisi Segitiga", scoreWeight: 0 },
      { label: "E", content: "Lingkaran berisi Persegi", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "tiu-penalaran-matriks",
    sourceNote: "Kisi-kisi SKD 2026 (KepmenPANRB 674/2026) • Penalaran Matriks 3x3 • Level: HOTS (Sangat Sulit)",
    content:
      "[MATRIKS-2026-10] Perhatikan matriks kuadran 3x3 yang memuat dua elemen bergerak berlawanan arah (Lingkaran Hitam dan Segitiga Biru). Tentukan konfigurasi kotak yang tepat mengisi tanda tanya (?)...",
    explanation:
      "Lacak tiap elemen secara terpisah di 4 sudut (TL=Kiri-Atas, TR=Kanan-Atas, BR=Kanan-Bawah, BL=Kiri-Bawah): (1) Lingkaran Hitam bergerak +1 langkah searah jarum jam (CW) tiap ke kanan maupun tiap ke bawah -> Baris 3: BR -> BL -> TL (Kiri-Atas). (2) Segitiga Biru bergerak +1 langkah berlawanan jarum jam (CCW) tiap ke kanan maupun tiap ke bawah -> Baris 3: BL -> BR -> TR (Kanan-Atas). Verifikasi Kolom 3 juga 100% cocok: Hitam (BR->BL->TL) dan Biru (BL->BR->TR). Hasil: Lingkaran Hitam di Kiri-Atas dan Segitiga Biru di Kanan-Atas (Opsi E).",
    options: [
      { label: "A", content: "Hitam di Kiri-Atas, Biru di Kiri-Bawah", scoreWeight: 0 },
      { label: "B", content: "Hitam di Kanan-Atas, Biru di Kiri-Atas", scoreWeight: 0 },
      { label: "C", content: "Hitam di Kanan-Bawah, Biru di Kanan-Atas", scoreWeight: 0 },
      { label: "D", content: "Hitam di Kiri-Bawah, Biru di Kanan-Bawah", scoreWeight: 0 },
      { label: "E", content: "Hitam di Kiri-Atas, Biru di Kanan-Atas", scoreWeight: 5 },
    ],
  },
  {
    topicSlug: "tiu-penalaran-matriks",
    sourceNote: "Kisi-kisi SKD 2026 (KepmenPANRB 674/2026) • Penalaran Matriks 3x3 • Level: HOTS (Sangat Sulit)",
    content:
      "[MATRIKS-2026-11] Perhatikan matriks 3x3 pita empat lingkaran hitam-putih berikut. Setiap baris mengikuti aturan operasi logika warna antara Kolom 1 dan Kolom 2 untuk menghasilkan Kolom 3. Pita yang tepat mengisi tanda tanya (?) adalah...",
    explanation:
      "Uji aturan posisi-per-posisi (1 sampai 4) antara Kolom 1 dan Kolom 2: jika warna SAMA (Hitam+Hitam atau Putih+Putih) -> Kolom 3 menjadi PUTIH (○); jika warna BERBEDA (Hitam+Putih atau Putih+Hitam) -> Kolom 3 menjadi HITAM (●) [hukum XOR warna]. Cek Baris 1: [●○●○] & [●●○○] -> [○●●○] (cocok). Cek Baris 2: [○●●○] & [●●○●] -> [●○●●] (cocok). Terapkan Baris 3: [●●○●] & [○●●●] -> Posisi 1 (● vs ○ = ●), Posisi 2 (● vs ● = ○), Posisi 3 (○ vs ● = ●), Posisi 4 (● vs ● = ○) => [● ○ ● ○] (Opsi B).",
    options: [
      { label: "A", content: "Putih - Hitam - Putih - Hitam", scoreWeight: 0 },
      { label: "B", content: "Hitam - Putih - Hitam - Putih", scoreWeight: 5 },
      { label: "C", content: "Hitam - Hitam - Putih - Putih", scoreWeight: 0 },
      { label: "D", content: "Putih - Hitam - Hitam - Putih", scoreWeight: 0 },
      { label: "E", content: "Hitam - Putih - Putih - Hitam", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "tiu-penalaran-matriks",
    sourceNote: "Kisi-kisi SKD 2026 (KepmenPANRB 674/2026) • Penalaran Matriks 3x3 • Level: HOTS (Sangat Sulit)",
    content:
      "[MATRIKS-2026-12] Perhatikan matriks 3x3 tiga-atribut berikut (bentuk bingkai luar, warna panah dalam, dan sudut rotasi panah). Gambar yang paling tepat menggantikan tanda tanya (?) adalah...",
    explanation:
      "Pecah ketiga atribut secara sistematis: (1) Bingkai Luar mengikuti Latin Square (Lingkaran, Persegi, Segilima): Baris 3 sudah berisi Segilima dan Lingkaran -> kurang PERSEGI. (2) Warna Panah Dalam mengikuti Latin Square (Hitam, Hijau-Teal, Merah): Baris 3 sudah berisi Hijau-Teal dan Merah -> kurang HITAM. (3) Rotasi Panah bertambah +45° CW per kolom ke kanan dan +90° CW per baris ke bawah: Baris 3 = 180° (Bawah) -> 225° (Kiri-Bawah) -> 270° (Kiri). Cek Kolom 3: 90° -> 180° -> 270° (konsisten!). Jadi jawabannya adalah Persegi berisi Panah Hitam menghadap Kiri (Opsi D).",
    options: [
      { label: "A", content: "Persegi berisi Panah Hitam ke Atas", scoreWeight: 0 },
      { label: "B", content: "Persegi berisi Panah Merah ke Kiri", scoreWeight: 0 },
      { label: "C", content: "Segilima berisi Panah Hitam ke Kiri", scoreWeight: 0 },
      { label: "D", content: "Persegi berisi Panah Hitam ke Kiri", scoreWeight: 5 },
      { label: "E", content: "Persegi berisi Panah Hijau ke Kiri-Atas", scoreWeight: 0 },
    ],
  },
];
