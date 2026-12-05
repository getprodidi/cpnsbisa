import type { QuestionSeed } from "./skd-questions";

/**
 * 50 Soal Baru TIU Numerik Kurikulum SKD CPNS 2026 (KepmenPANRB 674/2026):
 * - 12 Berhitung: Perkalian Setara & Pembagian Setara
 * - 12 Deret: Matriks Deret & Pola Bilangan Tabel (visual dataTable di skd2026-visuals.ts)
 * - 14 Perbandingan Kuantitatif: Kecukupan Data (Aljabar, Bilangan, Soal Cerita)
 * - 12 Soal Cerita: Tabel Pernyataan (6 Kombinasi Pernyataan + 6 Kombinasi Optimal, visual dataTable)
 * Distribusi kesulitan progresif: Mudah -> Sedang -> Sulit -> HOTS (Sangat Sulit).
 */

const KD_OPTIONS = (correct: "A" | "B" | "C" | "D" | "E") =>
  [
    {
      label: "A" as const,
      content: "Pernyataan (1) SAJA cukup untuk menjawab pertanyaan, tetapi pernyataan (2) SAJA tidak cukup.",
      scoreWeight: correct === "A" ? 5 : 0,
    },
    {
      label: "B" as const,
      content: "Pernyataan (2) SAJA cukup untuk menjawab pertanyaan, tetapi pernyataan (1) SAJA tidak cukup.",
      scoreWeight: correct === "B" ? 5 : 0,
    },
    {
      label: "C" as const,
      content: "DUA pernyataan BERSAMA-SAMA cukup untuk menjawab pertanyaan, tetapi SATU pernyataan saja tidak cukup.",
      scoreWeight: correct === "C" ? 5 : 0,
    },
    {
      label: "D" as const,
      content: "Pernyataan (1) SAJA cukup untuk menjawab pertanyaan dan pernyataan (2) SAJA cukup.",
      scoreWeight: correct === "D" ? 5 : 0,
    },
    {
      label: "E" as const,
      content: "Pernyataan (1) dan pernyataan (2) tidak cukup untuk menjawab pertanyaan.",
      scoreWeight: correct === "E" ? 5 : 0,
    },
  ];

export const skd2026TiuNumerikQuestions: QuestionSeed[] = [
  // ============================================================================
  // A. BERHITUNG: PERKALIAN SETARA & PEMBAGIAN SETARA (12 SOAL)
  // ============================================================================
  {
    topicSlug: "tiu-deret-berhitung",
    sourceNote: "Kisi-kisi SKD 2026 (KepmenPANRB 674/2026) • Perkalian Setara • Level: Mudah",
    content: "Operasi perkalian 25 x 36 memiliki nilai yang setara dengan...",
    explanation:
      "Aturan perkalian setara: a x b = (a x k) x (b / k). Kalikan 25 dengan 4 menjadi 100, lalu bagi 36 dengan 4 menjadi 9. Diperoleh 100 x 9 = 900 (sama dengan 25 x 36 = 900) (Opsi A).",
    options: [
      { label: "A", content: "100 x 9", scoreWeight: 5 },
      { label: "B", content: "100 x 18", scoreWeight: 0 },
      { label: "C", content: "50 x 9", scoreWeight: 0 },
      { label: "D", content: "75 x 18", scoreWeight: 0 },
      { label: "E", content: "200 x 9", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "tiu-deret-berhitung",
    sourceNote: "Kisi-kisi SKD 2026 (KepmenPANRB 674/2026) • Pembagian Setara • Level: Mudah",
    content: "Operasi pembagian 180 : 15 memiliki hasil yang setara dengan...",
    explanation:
      "Aturan pembagian setara: a : b = (a x k) : (b x k) (keduanya dikali bilangan yang sama). Kalikan 180 dan 15 masing-masing dengan 2 -> 360 : 30 = 12 (Opsi C).",
    options: [
      { label: "A", content: "360 : 7,5", scoreWeight: 0 },
      { label: "B", content: "90 : 30", scoreWeight: 0 },
      { label: "C", content: "360 : 30", scoreWeight: 5 },
      { label: "D", content: "540 : 30", scoreWeight: 0 },
      { label: "E", content: "360 : 60", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "tiu-deret-berhitung",
    sourceNote: "Kisi-kisi SKD 2026 (KepmenPANRB 674/2026) • Perkalian Setara • Level: Mudah",
    content: "Bentuk perkalian berikut yang setara nilainya dengan 15 x 44 adalah...",
    explanation:
      "Kalikan faktor pertama dengan 2 (15 x 2 = 30) dan bagi faktor kedua dengan 2 (44 / 2 = 22), sehingga 15 x 44 = 30 x 22 = 660 (Opsi B).",
    options: [
      { label: "A", content: "30 x 88", scoreWeight: 0 },
      { label: "B", content: "30 x 22", scoreWeight: 5 },
      { label: "C", content: "45 x 22", scoreWeight: 0 },
      { label: "D", content: "60 x 22", scoreWeight: 0 },
      { label: "E", content: "7,5 x 22", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "tiu-deret-berhitung",
    sourceNote: "Kisi-kisi SKD 2026 (KepmenPANRB 674/2026) • Pembagian Setara • Level: Sedang",
    content: "Operasi pembagian 455 : 35 paling cepat diselesaikan dalam bentuk setara...",
    explanation:
      "Untuk pembagi berujung 5, kalikan kedua ruas dengan 2 agar menjadi kelipatan 10: (455 x 2) : (35 x 2) = 910 : 70 = 91 : 7 = 13 (Opsi D).",
    options: [
      { label: "A", content: "910 : 17,5", scoreWeight: 0 },
      { label: "B", content: "227,5 : 70", scoreWeight: 0 },
      { label: "C", content: "1.365 : 70", scoreWeight: 0 },
      { label: "D", content: "910 : 70", scoreWeight: 5 },
      { label: "E", content: "910 : 140", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "tiu-deret-berhitung",
    sourceNote: "Kisi-kisi SKD 2026 (KepmenPANRB 674/2026) • Perkalian Setara • Level: Sedang",
    content: "Nilai dari 1,25 x 64 setara dengan bentuk perkalian sederhana...",
    explanation:
      "Karena 1,25 x 8 = 10, kalikan faktor pertama dengan 8 dan bagi faktor kedua dengan 8: (1,25 x 8) x (64 / 8) = 10 x 8 = 80 (Opsi E).",
    options: [
      { label: "A", content: "10 x 16", scoreWeight: 0 },
      { label: "B", content: "5 x 32", scoreWeight: 0 },
      { label: "C", content: "25 x 8", scoreWeight: 0 },
      { label: "D", content: "100 x 0,4", scoreWeight: 0 },
      { label: "E", content: "10 x 8", scoreWeight: 5 },
    ],
  },
  {
    topicSlug: "tiu-deret-berhitung",
    sourceNote: "Kisi-kisi SKD 2026 (KepmenPANRB 674/2026) • Pembagian Setara • Level: Sedang",
    content: "Operasi pembagian desimal 8,4 : 0,35 memiliki nilai yang setara dengan...",
    explanation:
      "Kalikan pembilang dan penyebut dengan 20 agar desimal hilang sekaligus 0,35 berubah menjadi bilangan bulat 7: (8,4 x 20) : (0,35 x 20) = 168 : 7 = 24 (Opsi A).",
    options: [
      { label: "A", content: "168 : 7", scoreWeight: 5 },
      { label: "B", content: "84 : 35", scoreWeight: 0 },
      { label: "C", content: "168 : 3,5", scoreWeight: 0 },
      { label: "D", content: "42 : 7", scoreWeight: 0 },
      { label: "E", content: "840 : 7", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "tiu-deret-berhitung",
    sourceNote: "Kisi-kisi SKD 2026 (KepmenPANRB 674/2026) • Perkalian Setara • Level: Sulit",
    content: "Manakah di antara operasi perkalian berikut yang TIDAK setara dengan (3/8) x 96?",
    explanation:
      "Nilai (3/8) x 96 = 0,375 x 96 = 36. Cek satu per satu: A = 0,75 x 48 = 36; B = 1,5 x 24 = 36; C = 0,1875 x 192 = 36; D = 3 x 12 = 36. Sedangkan Opsi E (0,75 x 192 = 144) salah arah karena kedua faktornya sama-sama dikali 2 (Opsi E).",
    options: [
      { label: "A", content: "0,75 x 48", scoreWeight: 0 },
      { label: "B", content: "1,5 x 24", scoreWeight: 0 },
      { label: "C", content: "0,1875 x 192", scoreWeight: 0 },
      { label: "D", content: "3 x 12", scoreWeight: 0 },
      { label: "E", content: "0,75 x 192", scoreWeight: 5 },
    ],
  },
  {
    topicSlug: "tiu-deret-berhitung",
    sourceNote: "Kisi-kisi SKD 2026 (KepmenPANRB 674/2026) • Pembagian Setara • Level: Sulit",
    content: "Bentuk pembagian yang setara dengan 27,5 : 1,25 adalah...",
    explanation:
      "Ingat 1,25 x 8 = 10. Kalikan kedua bilangan dengan 8: (27,5 x 8) : (1,25 x 8) = 220 : 10 = 22. Opsi B bernilai tepat 22, sedangkan A = 11, C = 11, D = 2,2, dan E = 44 (Opsi B).",
    options: [
      { label: "A", content: "110 : 10", scoreWeight: 0 },
      { label: "B", content: "220 : 10", scoreWeight: 5 },
      { label: "C", content: "55 : 5", scoreWeight: 0 },
      { label: "D", content: "275 : 125", scoreWeight: 0 },
      { label: "E", content: "110 : 2,5", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "tiu-deret-berhitung",
    sourceNote: "Kisi-kisi SKD 2026 (KepmenPANRB 674/2026) • Perkalian Setara • Level: Sulit",
    content:
      "Diketahui persamaan perkalian setara: a x b = 125 x 72. Jika nilai a = 250 x 3, berapakah nilai b agar kesetaraan tetap berlaku?",
    explanation:
      "Faktor a = 250 x 3 = 750 = 125 x 6 (faktor pertama dikali 6). Agar hasil perkalian tetap setara, faktor kedua wajib dibagi 6: b = 72 / 6 = 12. Cek: 750 x 12 = 9.000 = 125 x 72 (Opsi C).",
    options: [
      { label: "A", content: "9", scoreWeight: 0 },
      { label: "B", content: "10", scoreWeight: 0 },
      { label: "C", content: "12", scoreWeight: 5 },
      { label: "D", content: "15", scoreWeight: 0 },
      { label: "E", content: "18", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "tiu-deret-berhitung",
    sourceNote: "Kisi-kisi SKD 2026 (KepmenPANRB 674/2026) • Pembagian Setara • Level: HOTS (Sangat Sulit)",
    content:
      "Diketahui hasil pembagian P : Q = 48. Apabila nilai P dinaikkan sebesar 50% dan nilai Q diturunkan sebesar 25%, maka hasil pembagian P_baru : Q_baru adalah...",
    explanation:
      "P_baru = 150% P = (3/2)P, sedangkan Q_baru = 75% Q = (3/4)Q. Maka P_baru : Q_baru = [(3/2) : (3/4)] x (P : Q) = 2 x 48 = 96 (Opsi D).",
    options: [
      { label: "A", content: "36", scoreWeight: 0 },
      { label: "B", content: "64", scoreWeight: 0 },
      { label: "C", content: "72", scoreWeight: 0 },
      { label: "D", content: "96", scoreWeight: 5 },
      { label: "E", content: "108", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "tiu-deret-berhitung",
    sourceNote: "Kisi-kisi SKD 2026 (KepmenPANRB 674/2026) • Perkalian Setara • Level: HOTS (Sangat Sulit)",
    content: "Hasil perkalian berantai 0,375 x 12,8 x 625 setara dengan...",
    explanation:
      "Ubah ke pecahan istimewa dan kompensasi faktor: 0,375 = 3/8. Bagi 12,8 dengan 8 -> 1,6, sehingga tersisa 3 x 1,6 x 625. Karena 1,6 x 625 = (16/10) x 625 = 8 x 125 = 1.000, maka hasil keseluruhannya setara dengan 3 x 1.000 = 3.000 (Opsi A).",
    options: [
      { label: "A", content: "3 x 1.000", scoreWeight: 5 },
      { label: "B", content: "6 x 1.000", scoreWeight: 0 },
      { label: "C", content: "3 x 500", scoreWeight: 0 },
      { label: "D", content: "4,8 x 500", scoreWeight: 0 },
      { label: "E", content: "1,5 x 1.000", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "tiu-deret-berhitung",
    sourceNote: "Kisi-kisi SKD 2026 (KepmenPANRB 674/2026) • Pembagian Setara • Level: HOTS (Sangat Sulit)",
    content: "Operasi pembagian notasi ilmiah (3,6 x 10^5) : (0,045 x 10^2) setara nilainya dengan...",
    explanation:
      "Pisahkan koefisien dan pangkat 10: (3,6 : 0,045) x (10^5 : 10^2). Untuk 3,6 : 0,045, kalikan kedua ruas dengan 1.000 -> 3.600 : 45, lalu kalikan 2 -> 7.200 : 90 = 80. Sementara 10^5 : 10^2 = 10^3. Hasil akhir: 80 x 10^3 = 8 x 10^4 (Opsi C).",
    options: [
      { label: "A", content: "8 x 10^2", scoreWeight: 0 },
      { label: "B", content: "8 x 10^3", scoreWeight: 0 },
      { label: "C", content: "8 x 10^4", scoreWeight: 5 },
      { label: "D", content: "8 x 10^5", scoreWeight: 0 },
      { label: "E", content: "4 x 10^4", scoreWeight: 0 },
    ],
  },

  // ============================================================================
  // B. DERET: MATRIKS DERET & POLA BILANGAN TABEL (12 SOAL)
  // ============================================================================
  {
    topicSlug: "tiu-deret-berhitung",
    sourceNote: "Kisi-kisi SKD 2026 (KepmenPANRB 674/2026) • Matriks Deret • Level: Mudah",
    content:
      "[TABEL-DERET-2026-01] Perhatikan matriks bilangan 3x3 berikut: Baris 1 = [7, 9, 16], Baris 2 = [12, 15, 27], Baris 3 = [18, 14, ?]. Bilangan yang tepat menggantikan tanda tanya (?) adalah...",
    explanation:
      "Pola horizontal per baris adalah Kolom 1 + Kolom 2 = Kolom 3. Cek Baris 1: 7 + 9 = 16; Baris 2: 12 + 15 = 27. Maka Baris 3: 18 + 14 = 32 (Opsi B).",
    options: [
      { label: "A", content: "30", scoreWeight: 0 },
      { label: "B", content: "32", scoreWeight: 5 },
      { label: "C", content: "34", scoreWeight: 0 },
      { label: "D", content: "36", scoreWeight: 0 },
      { label: "E", content: "28", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "tiu-deret-berhitung",
    sourceNote: "Kisi-kisi SKD 2026 (KepmenPANRB 674/2026) • Pola Bilangan Tabel • Level: Mudah",
    content:
      "[TABEL-DERET-2026-02] Perhatikan tabel pola bilangan berikut: Baris 1 = [4, 6, 7], Baris 2 = [5, 8, 9], Baris 3 = [20, 48, ?]. Nilai yang tepat mengisi tanda tanya (?) adalah...",
    explanation:
      "Pola vertikal per kolom adalah Baris 1 x Baris 2 = Baris 3. Kolom 1: 4 x 5 = 20; Kolom 2: 6 x 8 = 48. Maka Kolom 3: 7 x 9 = 63 (Opsi D).",
    options: [
      { label: "A", content: "56", scoreWeight: 0 },
      { label: "B", content: "60", scoreWeight: 0 },
      { label: "C", content: "62", scoreWeight: 0 },
      { label: "D", content: "63", scoreWeight: 5 },
      { label: "E", content: "72", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "tiu-deret-berhitung",
    sourceNote: "Kisi-kisi SKD 2026 (KepmenPANRB 674/2026) • Matriks Deret • Level: Mudah",
    content:
      "[TABEL-DERET-2026-03] Perhatikan matriks pola bilangan berikut: Baris 1 = [3, 5, 13], Baris 2 = [6, 4, 14], Baris 3 = [9, 7, ?]. Bilangan pengisi tanda tanya (?) adalah...",
    explanation:
      "Pola tiap baris: Kolom 1 + (2 x Kolom 2) = Kolom 3. Baris 1: 3 + 2(5) = 13; Baris 2: 6 + 2(4) = 14. Maka Baris 3: 9 + 2(7) = 9 + 14 = 23 (Opsi A).",
    options: [
      { label: "A", content: "23", scoreWeight: 5 },
      { label: "B", content: "21", scoreWeight: 0 },
      { label: "C", content: "25", scoreWeight: 0 },
      { label: "D", content: "27", scoreWeight: 0 },
      { label: "E", content: "19", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "tiu-deret-berhitung",
    sourceNote: "Kisi-kisi SKD 2026 (KepmenPANRB 674/2026) • Pola Bilangan Tabel • Level: Sedang",
    content:
      "[TABEL-DERET-2026-04] Perhatikan pola bilangan pada tabel berikut: Baris 1 = [3, 4, 15], Baris 2 = [5, 6, 35], Baris 3 = [7, 5, ?]. Bilangan yang menggantikan tanda tanya (?) adalah...",
    explanation:
      "Pola per baris adalah (Kolom 1 x Kolom 2) + Kolom 1 = Kolom 3 (atau Kolom 1 x (Kolom 2 + 1)). Baris 1: 3x4 + 3 = 15; Baris 2: 5x6 + 5 = 35. Maka Baris 3: 7x5 + 7 = 42 (Opsi E).",
    options: [
      { label: "A", content: "38", scoreWeight: 0 },
      { label: "B", content: "40", scoreWeight: 0 },
      { label: "C", content: "41", scoreWeight: 0 },
      { label: "D", content: "45", scoreWeight: 0 },
      { label: "E", content: "42", scoreWeight: 5 },
    ],
  },
  {
    topicSlug: "tiu-deret-berhitung",
    sourceNote: "Kisi-kisi SKD 2026 (KepmenPANRB 674/2026) • Pola Bilangan Tabel • Level: Sedang",
    content:
      "[TABEL-DERET-2026-05] Perhatikan tabel pola bilangan berikut: Baris 1 = [4, 7, 9], Baris 2 = [6, 5, 8], Baris 3 = [20, 24, ?]. Angka yang tepat untuk menggantikan (?) adalah...",
    explanation:
      "Pola per kolom adalah 2 x (Baris 1 + Baris 2) = Baris 3. Kolom 1: 2 x (4 + 6) = 20; Kolom 2: 2 x (7 + 5) = 24. Maka Kolom 3: 2 x (9 + 8) = 34 (Opsi C).",
    options: [
      { label: "A", content: "30", scoreWeight: 0 },
      { label: "B", content: "32", scoreWeight: 0 },
      { label: "C", content: "34", scoreWeight: 5 },
      { label: "D", content: "36", scoreWeight: 0 },
      { label: "E", content: "38", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "tiu-deret-berhitung",
    sourceNote: "Kisi-kisi SKD 2026 (KepmenPANRB 674/2026) • Matriks Deret • Level: Sedang",
    content:
      "[TABEL-DERET-2026-06] Perhatikan matriks deret bertingkat 3x4 berikut: Baris 1 = [3, 6, 11, 18], Baris 2 = [4, 8, 14, 22], Baris 3 = [5, 10, 17, ?]. Nilai pengisi (?) adalah...",
    explanation:
      "Pola horizontal bertingkat (+2 pada selisih tiap langkah): Baris 1 (+3, +5, +7), Baris 2 (+4, +6, +8), Baris 3 (+5, +7, +9) -> 17 + 9 = 26. Verifikasi vertikal: Kolom 1 (+1), Kolom 2 (+2), Kolom 3 (+3), Kolom 4 (+4: 18 -> 22 -> 26). Kedua arah konsisten menghasilkan 26 (Opsi B).",
    options: [
      { label: "A", content: "24", scoreWeight: 0 },
      { label: "B", content: "26", scoreWeight: 5 },
      { label: "C", content: "27", scoreWeight: 0 },
      { label: "D", content: "28", scoreWeight: 0 },
      { label: "E", content: "25", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "tiu-deret-berhitung",
    sourceNote: "Kisi-kisi SKD 2026 (KepmenPANRB 674/2026) • Pola Bilangan Tabel • Level: Sulit",
    content:
      "[TABEL-DERET-2026-07] Perhatikan tabel pola kuadrat berikut: Baris 1 = [5, 7, 18], Baris 2 = [6, 11, 25], Baris 3 = [8, 19, ?]. Nilai yang tepat menggantikan (?) adalah...",
    explanation:
      "Pola per baris adalah (Kolom 1)^2 - Kolom 2 = Kolom 3. Baris 1: 5^2 - 7 = 25 - 7 = 18; Baris 2: 6^2 - 11 = 36 - 11 = 25. Maka Baris 3: 8^2 - 19 = 64 - 19 = 45 (Opsi D).",
    options: [
      { label: "A", content: "41", scoreWeight: 0 },
      { label: "B", content: "43", scoreWeight: 0 },
      { label: "C", content: "44", scoreWeight: 0 },
      { label: "D", content: "45", scoreWeight: 5 },
      { label: "E", content: "47", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "tiu-deret-berhitung",
    sourceNote: "Kisi-kisi SKD 2026 (KepmenPANRB 674/2026) • Matriks Deret • Level: Sulit",
    content:
      "[TABEL-DERET-2026-08] Perhatikan matriks deret geometri berikut dengan tanda tanya di kolom tengah: Baris 1 = [4, 6, 9], Baris 2 = [4, 8, 16], Baris 3 = [5, ?, 20]. Bilangan positif yang tepat mengisi (?) adalah...",
    explanation:
      "Setiap baris membentuk deret geometri di mana (Kolom 2)^2 = Kolom 1 x Kolom 3. Baris 1: 4 x 9 = 36 = 6^2; Baris 2: 4 x 16 = 64 = 8^2. Maka Baris 3: (?)^2 = 5 x 20 = 100 -> (?) = 10 (Opsi A).",
    options: [
      { label: "A", content: "10", scoreWeight: 5 },
      { label: "B", content: "12", scoreWeight: 0 },
      { label: "C", content: "12,5", scoreWeight: 0 },
      { label: "D", content: "15", scoreWeight: 0 },
      { label: "E", content: "9", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "tiu-deret-berhitung",
    sourceNote: "Kisi-kisi SKD 2026 (KepmenPANRB 674/2026) • Pola Bilangan Tabel • Level: Sulit",
    content:
      "[TABEL-DERET-2026-09] Perhatikan tabel pola bilangan 4 baris berikut: Baris 1 = [5, 6, 8], Baris 2 = [4, 7, 9], Baris 3 = [3, 4, 5], Baris 4 = [11, 17, ?]. Nilai yang tepat mengisi (?) adalah...",
    explanation:
      "Pola per kolom adalah (Baris 1 x Baris 3) - Baris 2 = Baris 4. Cek Kolom 1: (5 x 3) - 4 = 15 - 4 = 11; Kolom 2: (6 x 4) - 7 = 24 - 7 = 17. Maka Kolom 3: (8 x 5) - 9 = 40 - 9 = 31 (Opsi C).",
    options: [
      { label: "A", content: "27", scoreWeight: 0 },
      { label: "B", content: "29", scoreWeight: 0 },
      { label: "C", content: "31", scoreWeight: 5 },
      { label: "D", content: "33", scoreWeight: 0 },
      { label: "E", content: "35", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "tiu-deret-berhitung",
    sourceNote: "Kisi-kisi SKD 2026 (KepmenPANRB 674/2026) • Matriks Deret • Level: HOTS (Sangat Sulit)",
    content:
      "[TABEL-DERET-2026-10] Perhatikan matriks pola operasi ganda berikut: Baris 1 = [2, 5, 17], Baris 2 = [4, 3, 19], Baris 3 = [6, 7, ?]. Bilangan yang tepat menggantikan (?) adalah...",
    explanation:
      "Pola per baris adalah (Kolom 1 x Kolom 2) + Kolom 1 + Kolom 2 = Kolom 3 (ekuivalen dengan (A + 1)(B + 1) - 1). Baris 1: 2x5 + 2 + 5 = 17; Baris 2: 4x3 + 4 + 3 = 19. Maka Baris 3: 6x7 + 6 + 7 = 42 + 13 = 55 (Opsi E).",
    options: [
      { label: "A", content: "49", scoreWeight: 0 },
      { label: "B", content: "51", scoreWeight: 0 },
      { label: "C", content: "53", scoreWeight: 0 },
      { label: "D", content: "56", scoreWeight: 0 },
      { label: "E", content: "55", scoreWeight: 5 },
    ],
  },
  {
    topicSlug: "tiu-deret-berhitung",
    sourceNote: "Kisi-kisi SKD 2026 (KepmenPANRB 674/2026) • Pola Bilangan Tabel • Level: HOTS (Sangat Sulit)",
    content:
      "[TABEL-DERET-2026-11] Perhatikan tabel 3x4 dengan tanda tanya di Kolom 2: Baris 1 = [3, 4, 5, 32], Baris 2 = [6, 3, 4, 30], Baris 3 = [5, ?, 7, 72]. Nilai yang tepat mengisi (?) adalah...",
    explanation:
      "Pola per baris adalah (Kolom 1 + Kolom 3) x Kolom 2 = Kolom 4. Cek Baris 1: (3 + 5) x 4 = 8 x 4 = 32; Baris 2: (6 + 4) x 3 = 10 x 3 = 30. Maka Baris 3: (5 + 7) x (?) = 72 -> 12 x (?) = 72 -> (?) = 6 (Opsi B).",
    options: [
      { label: "A", content: "5", scoreWeight: 0 },
      { label: "B", content: "6", scoreWeight: 5 },
      { label: "C", content: "7", scoreWeight: 0 },
      { label: "D", content: "8", scoreWeight: 0 },
      { label: "E", content: "9", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "tiu-deret-berhitung",
    sourceNote: "Kisi-kisi SKD 2026 (KepmenPANRB 674/2026) • Matriks Deret • Level: HOTS (Sangat Sulit)",
    content:
      "[TABEL-DERET-2026-12] Perhatikan matriks deret kuadrat dua-arah berikut: Baris 1 = [2, 6, 15], Baris 2 = [5, 14, 30], Baris 3 = [10, 26, ?]. Bilangan yang tepat menggantikan (?) adalah...",
    explanation:
      "Pola selisih horizontal menggunakan bilangan kuadrat berurutan: Baris 1 (+2^2 = +4, +3^2 = +9 -> 2, 6, 15); Baris 2 (+3^2 = +9, +4^2 = +16 -> 5, 14, 30); Baris 3 (+4^2 = +16, +5^2 = +25 -> 10, 26, 26 + 25 = 51). Secara vertikal selisih Kolom 1 (+3, +5), Kolom 2 (+8, +12), Kolom 3 (+15, +21) juga sangat konsisten menghasilkan 51 (Opsi D).",
    options: [
      { label: "A", content: "46", scoreWeight: 0 },
      { label: "B", content: "48", scoreWeight: 0 },
      { label: "C", content: "50", scoreWeight: 0 },
      { label: "D", content: "51", scoreWeight: 5 },
      { label: "E", content: "54", scoreWeight: 0 },
    ],
  },

  // ============================================================================
  // C. PERBANDINGAN KUANTITATIF: KECUKUPAN DATA (14 SOAL)
  // ============================================================================
  {
    topicSlug: "tiu-kecukupan-data",
    sourceNote: "Kisi-kisi SKD 2026 (KepmenPANRB 674/2026) • Kecukupan Data - Aljabar • Level: Mudah",
    content:
      "Berapakah nilai x?\nPutuskan apakah pernyataan (1) dan (2) berikut cukup untuk menjawab pertanyaan tersebut.\n(1) 3x - 5 = 16\n(2) x > 4",
    explanation:
      "Uji (1) saja: 3x = 21 -> x = 7 (tunggal, CUKUP!). Uji (2) saja: x > 4 memiliki tak hingga nilai (TIDAK cukup). Maka pernyataan (1) SAJA cukup, tetapi (2) SAJA tidak cukup (Opsi A).",
    options: KD_OPTIONS("A"),
  },
  {
    topicSlug: "tiu-kecukupan-data",
    sourceNote: "Kisi-kisi SKD 2026 (KepmenPANRB 674/2026) • Kecukupan Data - Bilangan • Level: Mudah",
    content:
      "Apakah bilangan bulat n merupakan bilangan genap?\nPutuskan apakah pernyataan (1) dan (2) berikut cukup untuk menjawab pertanyaan tersebut.\n(1) n > 10\n(2) n = 4k + 6 untuk suatu bilangan bulat k",
    explanation:
      "Uji (1) saja: n > 10 bisa 11 (ganjil) atau 12 (genap) -> TIDAK cukup. Uji (2) saja: n = 4k + 6 = 2(2k + 3), kelipatan 2 untuk setiap bilangan bulat k -> PASTI genap (CUKUP!). Jadi pernyataan (2) SAJA cukup (Opsi B).",
    options: KD_OPTIONS("B"),
  },
  {
    topicSlug: "tiu-kecukupan-data",
    sourceNote: "Kisi-kisi SKD 2026 (KepmenPANRB 674/2026) • Kecukupan Data - Soal Cerita • Level: Mudah",
    content:
      "Berapakah harga 1 buah pulpen di koperasi kantor?\nPutuskan apakah pernyataan (1) dan (2) berikut cukup untuk menjawab pertanyaan tersebut.\n(1) Harga 3 pulpen dan 2 buku catatan adalah Rp34.000.\n(2) Harga 1 buku catatan adalah Rp11.000.",
    explanation:
      "Uji (1) saja: 3p + 2b = 34.000 masih memuat 2 variabel -> tidak cukup. Uji (2) saja: hanya memberi harga buku tanpa kaitan ke pulpen -> tidak cukup. Gabungan (1) & (2): 3p + 2(11.000) = 34.000 -> 3p = 12.000 -> p = Rp4.000 (tunggal, CUKUP bersama-sama) (Opsi C).",
    options: KD_OPTIONS("C"),
  },
  {
    topicSlug: "tiu-kecukupan-data",
    sourceNote: "Kisi-kisi SKD 2026 (KepmenPANRB 674/2026) • Kecukupan Data - Aljabar • Level: Mudah",
    content:
      "Berapakah nilai dari 2a + 2b?\nPutuskan apakah pernyataan (1) dan (2) berikut cukup untuk menjawab pertanyaan tersebut.\n(1) a + b = 13\n(2) 4a + 4b = 52",
    explanation:
      "Target adalah nilai utuh 2a + 2b (tidak perlu tahu a dan b masing-masing). Uji (1) saja: 2(a + b) = 2(13) = 26 (CUKUP!). Uji (2) saja: bagi kedua ruas dengan 2 -> 2a + 2b = 26 (CUKUP!). Maka masing-masing pernyataan saja sudah cukup (Opsi D).",
    options: KD_OPTIONS("D"),
  },
  {
    topicSlug: "tiu-kecukupan-data",
    sourceNote: "Kisi-kisi SKD 2026 (KepmenPANRB 674/2026) • Kecukupan Data - Bilangan • Level: Sedang",
    content:
      "Berapakah nilai bilangan bulat x?\nPutuskan apakah pernyataan (1) dan (2) berikut cukup untuk menjawab pertanyaan tersebut.\n(1) x^2 - 9 = 0\n(2) x < 0",
    explanation:
      "Jebakan solusi ganda! Uji (1) saja: x^2 = 9 menghasilkan DUA nilai (x = 3 atau x = -3) -> TIDAK cukup. Uji (2) saja: x < 0 punya tak hingga bilangan bulat negatif -> TIDAK cukup. Gabungan (1) & (2): dari {-3, 3} yang negatif hanya x = -3 (tunggal!). Maka DUA pernyataan bersama-sama cukup (Opsi C).",
    options: KD_OPTIONS("C"),
  },
  {
    topicSlug: "tiu-kecukupan-data",
    sourceNote: "Kisi-kisi SKD 2026 (KepmenPANRB 674/2026) • Kecukupan Data - Aljabar • Level: Sedang",
    content:
      "Berapakah nilai y?\nPutuskan apakah pernyataan (1) dan (2) berikut cukup untuk menjawab pertanyaan tersebut.\n(1) 2x + 3y = 18\n(2) 6x + 9y = 54",
    explanation:
      "Hati-hati! Persamaan (2) adalah kelipatan 3 persis dari persamaan (1) [3 x (2x + 3y) = 3 x 18]. Meskipun digabungkan, secara aljabar tetap hanya 1 persamaan linear dengan 2 variabel (bisa x = 0, y = 6 atau x = 3, y = 4). Jadi keduanya tidak cukup (Opsi E).",
    options: KD_OPTIONS("E"),
  },
  {
    topicSlug: "tiu-kecukupan-data",
    sourceNote: "Kisi-kisi SKD 2026 (KepmenPANRB 674/2026) • Kecukupan Data - Soal Cerita • Level: Sedang",
    content:
      "Berapakah usia Andi saat ini (dalam bilangan bulat positif)?\nPutuskan apakah pernyataan (1) dan (2) berikut cukup untuk menjawab pertanyaan tersebut.\n(1) Lima tahun lagi, usia Andi tepat dua kali usia Budi saat itu.\n(2) Selisih usia Andi dan Budi saat ini adalah 8 tahun.",
    explanation:
      "Uji (1) saja: A + 5 = 2(B + 5) -> A - 2B = 5 (2 variabel, tidak cukup). Uji (2) saja: |A - B| = 8 (2 variabel, tidak cukup). Gabungkan (1) & (2): dari A = 2B + 5 dengan B > 0, pasti A > B sehingga selisihnya tunggal A - B = 8 (bukan B - A = 8). Substitusi: (B + 8) - 2B = 5 -> B = 3, sehingga A = 11 tahun (cek 5 tahun lagi: 16 = 2 x 8). Tunggal! Maka cukup bersama-sama (Opsi C).",
    options: KD_OPTIONS("C"),
  },
  {
    topicSlug: "tiu-kecukupan-data",
    sourceNote: "Kisi-kisi SKD 2026 (KepmenPANRB 674/2026) • Kecukupan Data - Bilangan • Level: Sedang",
    content:
      "Apakah nilai x lebih besar dari 10?\nPutuskan apakah pernyataan (1) dan (2) berikut cukup untuk menjawab pertanyaan tersebut.\n(1) x < 7\n(2) x > 5",
    explanation:
      "Ingat aturan pertanyaan Ya/Tidak: jawaban 'PASTI TIDAK' tetap dianggap CUKUP! Uji (1) saja: jika x < 7, maka x PASTI TIDAK lebih besar dari 10 -> CUKUP! Uji (2) saja: jika x > 5, x bisa 6 (Tidak) atau 12 (Ya) -> TIDAK cukup. Jadi pernyataan (1) SAJA cukup (Opsi A).",
    options: KD_OPTIONS("A"),
  },
  {
    topicSlug: "tiu-kecukupan-data",
    sourceNote: "Kisi-kisi SKD 2026 (KepmenPANRB 674/2026) • Kecukupan Data - Aljabar • Level: Sulit",
    content:
      "Jika p dan q adalah bilangan real, apakah p > q?\nPutuskan apakah pernyataan (1) dan (2) berikut cukup untuk menjawab pertanyaan tersebut.\n(1) p^2 > q^2\n(2) p - q > 3",
    explanation:
      "Uji (1) saja: p^2 > q^2 tidak menentukan p > q karena bilangan negatif bisa membalik tanda (misal p = -5, q = 2 memberi 25 > 4 tetapi p < q; sedangkan p = 5, q = 2 memberi p > q) -> TIDAK cukup. Uji (2) saja: p - q > 3 > 0 menjamin p > q pasti bernilai YA -> CUKUP! Maka (2) SAJA cukup (Opsi B).",
    options: KD_OPTIONS("B"),
  },
  {
    topicSlug: "tiu-kecukupan-data",
    sourceNote: "Kisi-kisi SKD 2026 (KepmenPANRB 674/2026) • Kecukupan Data - Bilangan • Level: Sulit",
    content:
      "Jika n adalah bilangan bulat positif, berapakah sisa pembagian n oleh 6?\nPutuskan apakah pernyataan (1) dan (2) berikut cukup untuk menjawab pertanyaan tersebut.\n(1) n habis dibagi 12.\n(2) n = 18k + 12 untuk suatu bilangan bulat non-negatif k.",
    explanation:
      "Uji (1) saja: karena 12 adalah kelipatan 6, setiap bilangan yang habis dibagi 12 pasti habis dibagi 6 (sisa tunggal = 0) -> CUKUP! Uji (2) saja: n = 18k + 12 = 6(3k + 2), pasti kelipatan 6 (sisa tunggal = 0) -> CUKUP! Jadi masing-masing pernyataan saja sudah cukup (Opsi D).",
    options: KD_OPTIONS("D"),
  },
  {
    topicSlug: "tiu-kecukupan-data",
    sourceNote: "Kisi-kisi SKD 2026 (KepmenPANRB 674/2026) • Kecukupan Data - Soal Cerita • Level: Sulit",
    content:
      "Sebuah mobil menempuh perjalanan pulang-pergi dari Kota A ke Kota B melalui jalur dengan jarak yang sama persis. Berapakah kecepatan rata-rata keseluruhan perjalanan tersebut?\nPutuskan apakah pernyataan (1) dan (2) berikut cukup untuk menjawab pertanyaan tersebut.\n(1) Jarak antara Kota A dan Kota B adalah 120 km.\n(2) Kecepatan rata-rata saat berangkat 40 km/jam dan saat pulang 60 km/jam.",
    explanation:
      "Uji (1) saja: mengetahui jarak tanpa informasi waktu atau kecepatan tidak bisa menghitung kecepatan -> TIDAK cukup. Uji (2) saja: untuk jarak pulang-pergi sama (s), kecepatan rata-rata total adalah 2s / (s/40 + s/60) = (2 x 40 x 60)/(40 + 60) = 48 km/jam. Variabel jarak s saling habis! Jadi (2) SAJA sudah cukup tanpa perlu tahu jaraknya (Opsi B).",
    options: KD_OPTIONS("B"),
  },
  {
    topicSlug: "tiu-kecukupan-data",
    sourceNote: "Kisi-kisi SKD 2026 (KepmenPANRB 674/2026) • Kecukupan Data - Aljabar • Level: HOTS (Sangat Sulit)",
    content:
      "Jika x dan y adalah bilangan real, berapakah nilai y?\nPutuskan apakah pernyataan (1) dan (2) berikut cukup untuk menjawab pertanyaan tersebut.\n(1) x(y - 7) = 0\n(2) x^2 + y^2 = 49",
    explanation:
      "Jebakan HOTS! Uji (1) saja: bisa x = 0 dengan y sembarang -> tidak cukup. Uji (2) saja: lingkaran berjari-jari 7 punya banyak nilai y -> tidak cukup. Gabungkan (1) & (2): jika x = 0, persamaan (2) memberi y^2 = 49 sehingga y = 7 ATAU y = -7! Kedua pasangan (0, 7) dan (0, -7) sama-sama memenuhi (1) dan (2), sehingga nilai y tetap tidak tunggal! Jadi pernyataan (1) dan (2) tidak cukup (Opsi E).",
    options: KD_OPTIONS("E"),
  },
  {
    topicSlug: "tiu-kecukupan-data",
    sourceNote: "Kisi-kisi SKD 2026 (KepmenPANRB 674/2026) • Kecukupan Data - Bilangan • Level: HOTS (Sangat Sulit)",
    content:
      "Jika m adalah bilangan bulat, berapakah nilai m?\nPutuskan apakah pernyataan (1) dan (2) berikut cukup untuk menjawab pertanyaan tersebut.\n(1) m^2 - 6m + 9 <= 0\n(2) m^2 - 5m + 6 = 0",
    explanation:
      "Uji (1) saja: faktorkan m^2 - 6m + 9 = (m - 3)^2 <= 0. Karena kuadrat bilangan real tidak pernah negatif (>= 0), satu-satunya nilai yang memenuhi (m - 3)^2 <= 0 adalah (m - 3)^2 = 0 -> m = 3 (TUNGGAL, CUKUP!). Uji (2) saja: (m - 2)(m - 3) = 0 menghasilkan dua solusi (m = 2 atau m = 3) -> TIDAK cukup. Jadi (1) SAJA cukup (Opsi A).",
    options: KD_OPTIONS("A"),
  },
  {
    topicSlug: "tiu-kecukupan-data",
    sourceNote: "Kisi-kisi SKD 2026 (KepmenPANRB 674/2026) • Kecukupan Data - Soal Cerita • Level: HOTS (Sangat Sulit)",
    content:
      "Pada suatu instansi, rata-rata skor SKD peserta laki-laki adalah 410 dan rata-rata skor SKD peserta perempuan adalah 430. Apakah rata-rata skor SKD seluruh peserta di instansi tersebut lebih dari 420?\nPutuskan apakah pernyataan (1) dan (2) berikut cukup untuk menjawab pertanyaan tersebut.\n(1) Total seluruh peserta di instansi tersebut adalah 120 orang.\n(2) Selisih antara jumlah peserta perempuan dan peserta laki-laki adalah 20 orang.",
    explanation:
      "Rata-rata gabungan melebihi titik tengah 420 HANYA jika jumlah perempuan > jumlah laki-laki. Uji (1) saja: tidak tahu perbandingan P vs L -> tidak cukup. Uji (2) saja: 'selisih 20 orang' tidak memberitahu kelompok mana yang lebih banyak -> tidak cukup. Gabungan (1) & (2): bisa P = 70 & L = 50 (rata-rata = 421,67 > 420 -> Ya), ATAU P = 50 & L = 70 (rata-rata = 418,33 < 420 -> Tidak). Karena masih ada 2 kemungkinan berlawanan, keduanya TIDAK cukup (Opsi E).",
    options: KD_OPTIONS("E"),
  },

  // ============================================================================
  // D. SOAL CERITA: TABEL PERNYATAAN (KOMBINASI PERNYATAAN & OPTIMAL) (12 SOAL)
  // ============================================================================
  {
    topicSlug: "tiu-tabel-pernyataan",
    sourceNote: "Kisi-kisi SKD 2026 (KepmenPANRB 674/2026) • Tabel Pernyataan - Kombinasi • Level: Mudah",
    content:
      "[TABEL-CERITA-2026-01] Perhatikan tabel kinerja harian empat loket arsip digital berikut, lalu evaluasi keempat pernyataan di bawahnya:\n(1) Total berkas yang diselesaikan keempat loket adalah 265 berkas.\n(2) Produktivitas per petugas tertinggi dicapai oleh Loket D.\n(3) Produktivitas per petugas Loket A sama dengan Loket C.\n(4) Rata-rata berkas per loket melebihi 70 berkas.\n\nKombinasi pernyataan yang BENAR adalah...",
    explanation:
      "Cek tabel: Total = 40 + 75 + 60 + 90 = 265 -> (1) BENAR. Produktivitas per petugas: A = 40/2 = 20, B = 75/3 = 25 (tertinggi!), C = 60/3 = 20, D = 90/4 = 22,5 -> (2) SALAH, (3) BENAR (20 = 20). Rata-rata = 265 / 4 = 66,25 (< 70) -> (4) SALAH. Jadi hanya (1) dan (3) yang benar (Opsi B).",
    options: [
      { label: "A", content: "(1) dan (2) saja", scoreWeight: 0 },
      { label: "B", content: "(1) dan (3) saja", scoreWeight: 5 },
      { label: "C", content: "(2) dan (4) saja", scoreWeight: 0 },
      { label: "D", content: "(1), (2), dan (3)", scoreWeight: 0 },
      { label: "E", content: "(1), (3), dan (4)", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "tiu-tabel-pernyataan",
    sourceNote: "Kisi-kisi SKD 2026 (KepmenPANRB 674/2026) • Tabel Pernyataan - Optimal • Level: Mudah",
    content:
      "[TABEL-CERITA-2026-02] Panitia diklat memiliki anggaran maksimal Rp500.000 untuk memilih TEPAT 2 paket perlengkapan dari tabel berikut agar total kapasitas peserta yang terlayani MAKSIMAL.\n\nKombinasi 2 paket paling optimal adalah...",
    explanation:
      "Saring dulu yang biayanya <= Rp500.000: P + Q = Rp500.000 (kapasitas 30 + 48 = 78 peserta); P + R = Rp450.000 (30 + 42 = 72 peserta). Pasangan lain (Q+R = 550rb, P+S = 550rb, R+S = 600rb, Q+S = 650rb) semuanya melebihi anggaran. Maka kombinasi paling optimal adalah Paket P dan Paket Q dengan 78 peserta (Opsi A).",
    options: [
      { label: "A", content: "Paket P dan Paket Q (78 peserta)", scoreWeight: 5 },
      { label: "B", content: "Paket P dan Paket R (72 peserta)", scoreWeight: 0 },
      { label: "C", content: "Paket Q dan Paket R (90 peserta)", scoreWeight: 0 },
      { label: "D", content: "Paket P dan Paket S (90 peserta)", scoreWeight: 0 },
      { label: "E", content: "Paket R dan Paket S (102 peserta)", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "tiu-tabel-pernyataan",
    sourceNote: "Kisi-kisi SKD 2026 (KepmenPANRB 674/2026) • Tabel Pernyataan - Kombinasi • Level: Mudah",
    content:
      "[TABEL-CERITA-2026-03] Berdasarkan tabel kunjungan Perpustakaan Daerah selama empat hari berikut, evaluasi pernyataan di bawah ini:\n(1) Persentase pengunjung pelajar tertinggi terjadi pada hari Rabu dan Kamis.\n(2) Total seluruh pengunjung selama empat hari adalah 500 orang.\n(3) Setiap hari, pengunjung kategori umum selalu lebih banyak daripada pelajar.\n(4) Selisih total pengunjung hari Selasa dan Rabu adalah 40 orang.\n\nKombinasi pernyataan yang BENAR adalah...",
    explanation:
      "Persentase pelajar: Senin = 30/120 (25%), Selasa = 60/150 (40%), Rabu = 50/100 (50%), Kamis = 65/130 (50%) -> (1) BENAR. Total = 120 + 150 + 100 + 130 = 500 -> (2) BENAR. Pada Rabu (50 vs 50) dan Kamis (65 vs 65) jumlah umum sama dengan pelajar -> (3) SALAH. Selisih Selasa - Rabu = 150 - 100 = 50 -> (4) SALAH. Jadi (1) dan (2) saja (Opsi C).",
    options: [
      { label: "A", content: "(1) dan (3) saja", scoreWeight: 0 },
      { label: "B", content: "(2) dan (4) saja", scoreWeight: 0 },
      { label: "C", content: "(1) dan (2) saja", scoreWeight: 5 },
      { label: "D", content: "(1), (2), dan (3)", scoreWeight: 0 },
      { label: "E", content: "Semua pernyataan benar", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "tiu-tabel-pernyataan",
    sourceNote: "Kisi-kisi SKD 2026 (KepmenPANRB 674/2026) • Tabel Pernyataan - Optimal • Level: Sedang",
    content:
      "[TABEL-CERITA-2026-04] Tim inspektorat memiliki batas waktu maksimal 10 jam kerja untuk memilih TEPAT 3 kegiatan pemeriksaan dari tabel berikut guna memperoleh total poin temuan TERTINGGI.\n\nKombinasi 3 kegiatan paling optimal adalah...",
    explanation:
      "Cek kombinasi 3 kegiatan dengan total waktu <= 10 jam: (a) K1+K2+K4 = 4+3+2 = 9 jam -> 36+28+17 = 81 poin; (b) K1+K4+K5 = 4+2+4 = 10 jam -> 36+17+33 = 86 poin; (c) K2+K3+K4 = 3+5+2 = 10 jam -> 28+44+17 = 89 poin; (d) K2+K4+K5 = 9 jam -> 78 poin; sedangkan K1+K2+K3 (12 jam) dan K1+K3+K4 (11 jam) melebihi batas waktu. Tertinggi adalah K2, K3, dan K4 (89 poin) (Opsi D).",
    options: [
      { label: "A", content: "K1, K2, dan K4 (81 poin)", scoreWeight: 0 },
      { label: "B", content: "K1, K4, dan K5 (86 poin)", scoreWeight: 0 },
      { label: "C", content: "K1, K3, dan K4 (97 poin)", scoreWeight: 0 },
      { label: "D", content: "K2, K3, dan K4 (89 poin)", scoreWeight: 5 },
      { label: "E", content: "K2, K4, dan K5 (78 poin)", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "tiu-tabel-pernyataan",
    sourceNote: "Kisi-kisi SKD 2026 (KepmenPANRB 674/2026) • Tabel Pernyataan - Kombinasi • Level: Sedang",
    content:
      "[TABEL-CERITA-2026-05] Panitia pengadaan server menetapkan 4 syarat wajib tender: Harga <= Rp90 juta, Garansi >= 3 tahun, Uptime >= 99,5%, dan Waktu kirim <= 10 hari. Berdasarkan tabel 4 vendor berikut, evaluasi pernyataan ini:\n(1) Hanya Vendor A dan Vendor D yang lolos seluruh syarat tender.\n(2) Di antara vendor yang lolos tender, Vendor D memiliki waktu kirim tercepat.\n(3) Selisih harga antara Vendor B dan Vendor C adalah Rp23 juta.\n(4) Vendor C memenuhi minimal tiga dari empat syarat tender.\n\nKombinasi pernyataan yang BENAR adalah...",
    explanation:
      "Cek syarat tender: Vendor A (80jt, 3 thn, 99,5%, 10 hari -> LOLOS), Vendor B (95jt > 90jt -> GAGAL), Vendor C (hanya lolos harga 72jt; gagal di garansi, uptime, dan waktu kirim -> GAGAL, cuma lolos 1 syarat), Vendor D (88jt, 4 thn, 99,8%, 6 hari -> LOLOS). Maka (1) BENAR, (2) BENAR (6 hari < 10 hari), (3) BENAR (95 - 72 = 23 juta), dan (4) SALAH. Jadi (1), (2), dan (3) (Opsi E).",
    options: [
      { label: "A", content: "(1) dan (2) saja", scoreWeight: 0 },
      { label: "B", content: "(1) dan (3) saja", scoreWeight: 0 },
      { label: "C", content: "(2) dan (4) saja", scoreWeight: 0 },
      { label: "D", content: "(1), (3), dan (4)", scoreWeight: 0 },
      { label: "E", content: "(1), (2), dan (3)", scoreWeight: 5 },
    ],
  },
  {
    topicSlug: "tiu-tabel-pernyataan",
    sourceNote: "Kisi-kisi SKD 2026 (KepmenPANRB 674/2026) • Tabel Pernyataan - Optimal • Level: Sedang",
    content:
      "[TABEL-CERITA-2026-06] BPBD harus menyewa kombinasi armada angkut dari tabel berikut untuk mengirim minimal 25 ton logistik bencana dalam sekali angkut (tiap armada hanya tersedia 1 unit) dengan TOTAL BIAYA PALING RENDAH.\n\nKombinasi armada paling hemat adalah...",
    explanation:
      "Filter kombinasi dengan total kapasitas >= 25 ton: Armada 1 + 2 (22 ton, kurang), Armada 3 + 4 (23 ton, kurang). Yang memenuhi >= 25 ton: (a) Armada 1 + Armada 3 = 10 + 15 = 25 ton dengan biaya 4,5 + 6,4 = Rp10,9 juta; (b) Armada 2 + Armada 3 = 27 ton dengan biaya 5,2 + 6,4 = Rp11,6 juta; (c) Armada 1 + 2 + 4 = 30 ton dengan biaya Rp13,3 juta. Maka paling murah adalah Armada 1 dan Armada 3 (Rp10,9 juta) (Opsi B).",
    options: [
      { label: "A", content: "Armada 2 dan Armada 3 (Rp11,6 juta)", scoreWeight: 0 },
      { label: "B", content: "Armada 1 dan Armada 3 (Rp10,9 juta)", scoreWeight: 5 },
      { label: "C", content: "Armada 3 dan Armada 4 (Rp10,0 juta)", scoreWeight: 0 },
      { label: "D", content: "Armada 1, Armada 2, dan Armada 4 (Rp13,3 juta)", scoreWeight: 0 },
      { label: "E", content: "Armada 1 dan Armada 2 (Rp9,7 juta)", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "tiu-tabel-pernyataan",
    sourceNote: "Kisi-kisi SKD 2026 (KepmenPANRB 674/2026) • Tabel Pernyataan - Kombinasi • Level: Sulit",
    content:
      "[TABEL-CERITA-2026-07] Perhatikan tabel Pagu dan Realisasi Anggaran empat bidang (dalam miliar rupiah) berikut, lalu uji keempat pernyataan ini:\n(1) Persentase serapan keseluruhan keempat bidang tepat 85%.\n(2) Sisa anggaran terbesar dalam rupiah terjadi pada Bidang Kesehatan.\n(3) Tepat dua bidang memiliki persentase serapan di atas persentase serapan keseluruhan.\n(4) Total sisa anggaran keempat bidang sama persis dengan pagu Bidang Digital.\n\nKombinasi pernyataan yang BENAR adalah...",
    explanation:
      "Total Pagu = 40+50+80+30 = 200M; Total Realisasi = 36+42+64+28 = 170M. Serapan total = 170/200 = 85% -> (1) BENAR. Sisa anggaran: Pendidikan 4M, Kesehatan 8M, Infrastruktur 16M (terbesar!), Digital 2M -> (2) SALAH. Serapan per bidang: Pendidikan 90% (>85%), Kesehatan 84%, Infrastruktur 80%, Digital 93,33% (>85%) -> tepat 2 bidang -> (3) BENAR. Total sisa = 200 - 170 = 30M = Pagu Digital (30M) -> (4) BENAR. Jadi (1), (3), dan (4) (Opsi C).",
    options: [
      { label: "A", content: "(1) dan (3) saja", scoreWeight: 0 },
      { label: "B", content: "(1), (2), dan (3)", scoreWeight: 0 },
      { label: "C", content: "(1), (3), dan (4)", scoreWeight: 5 },
      { label: "D", content: "(2), (3), dan (4)", scoreWeight: 0 },
      { label: "E", content: "Semua pernyataan benar", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "tiu-tabel-pernyataan",
    sourceNote: "Kisi-kisi SKD 2026 (KepmenPANRB 674/2026) • Tabel Pernyataan - Optimal • Level: Sulit",
    content:
      "[TABEL-CERITA-2026-08] Sebuah unit kerja memiliki anggaran maksimal Rp12 juta untuk memilih paket modul pelatihan dari tabel berikut. Syarat wajib: harus memuat MINIMAL 1 modul kategori Teknis DAN MINIMAL 1 modul kategori Manajerial. Kombinasi modul yang menghasilkan total Indeks Kompetensi TERTINGGI adalah...",
    explanation:
      "Uji seluruh kombinasi valid (<= Rp12 juta, minimal 1 Teknis + 1 Manajerial): (a) M3 (7jt, Teknis) + M5 (5jt, Manajerial) = Rp12 juta -> 60 + 45 = 105 indeks! (b) M2 (4jt) + M4 (3jt) + M5 (5jt) = Rp12 juta -> 33 + 26 + 45 = 104 indeks; (c) M1 (5jt) + M2 (4jt) + M4 (3jt) = Rp12 juta -> 42 + 33 + 26 = 101 indeks; (d) M1 + M5 = Rp10 juta -> 87 indeks. Tertinggi adalah M3 dan M5 (105 indeks) (Opsi A).",
    options: [
      { label: "A", content: "M3 dan M5 (105 indeks)", scoreWeight: 5 },
      { label: "B", content: "M2, M4, dan M5 (104 indeks)", scoreWeight: 0 },
      { label: "C", content: "M1, M2, dan M4 (101 indeks)", scoreWeight: 0 },
      { label: "D", content: "M1 dan M5 (87 indeks)", scoreWeight: 0 },
      { label: "E", content: "M3 dan M4 (86 indeks)", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "tiu-tabel-pernyataan",
    sourceNote: "Kisi-kisi SKD 2026 (KepmenPANRB 674/2026) • Tabel Pernyataan - Kombinasi • Level: Sulit",
    content:
      "[TABEL-CERITA-2026-09] Tabel berikut memuat skor SKD dan SKB (skala 0-100) lima pelamar CPNS dengan bobot integrasi resmi SKD 40% dan SKB 60%. Evaluasi pernyataan berikut:\n(1) Nilai akhir tertinggi diraih oleh Vina.\n(2) Nilai akhir Sinta sama persis dengan nilai akhir Wira.\n(3) Pelamar dengan skor SKD tertinggi menempati peringkat terakhir nilai akhir.\n(4) Selisih nilai akhir Raka dan Tono adalah 2,0 poin.\n\nKombinasi pernyataan yang BENAR adalah...",
    explanation:
      "Hitung nilai akhir (0,4 x SKD + 0,6 x SKB): Raka = 32 + 45 = 77,0; Sinta = 30 + 48 = 78,0; Tono = 34 + 42 = 76,0; Vina = 28 + 51 = 79,0; Wira = 31,2 + 46,8 = 78,0. Cek: (1) Vina 79,0 tertinggi -> BENAR; (2) Sinta 78,0 = Wira 78,0 -> BENAR; (3) Tono SKD tertinggi (85) punya nilai akhir terendah (76,0) -> BENAR; (4) Selisih Raka - Tono = 77,0 - 76,0 = 1,0 poin (bukan 2,0) -> SALAH. Jadi (1), (2), dan (3) (Opsi D).",
    options: [
      { label: "A", content: "(1) dan (2) saja", scoreWeight: 0 },
      { label: "B", content: "(1) dan (3) saja", scoreWeight: 0 },
      { label: "C", content: "(2), (3), dan (4)", scoreWeight: 0 },
      { label: "D", content: "(1), (2), dan (3)", scoreWeight: 5 },
      { label: "E", content: "Semua pernyataan benar", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "tiu-tabel-pernyataan",
    sourceNote: "Kisi-kisi SKD 2026 (KepmenPANRB 674/2026) • Tabel Pernyataan - Optimal • Level: HOTS (Sangat Sulit)",
    content:
      "[TABEL-CERITA-2026-10] Pemerintah daerah akan memilih TEPAT 3 proyek dari tabel berikut dengan tiga kendala ketat: (a) Total biaya <= Rp100 juta, (b) Total durasi <= 8 minggu, dan (c) Proyek P1 dan P2 TIDAK boleh dipilih bersamaan karena memakai lokasi yang sama.\n\nKombinasi 3 proyek valid dengan total penerima manfaat TERBESAR adalah...",
    explanation:
      "Hati-hati pada dua jebakan kendala! Cek kandidat kuat: P2+P4+P5 = Rp105 juta (GUGUR, lewat anggaran!); P3+P4+P5 = Rp100 juta tetapi waktu 3+2+4 = 9 minggu (GUGUR, lewat batas 8 minggu!); P1+P2+P4 melanggar syarat (c). Kandidat yang LOLOS ketiga syarat: P1+P3+P4 (biaya 40+30+25 = Rp95jt, waktu 3+3+2 = 8 mgg, manfaat 520+410+340 = 1.270 warga) dan P2+P3+P4 (Rp90jt, 7 mgg, 1.220 warga). Tertinggi adalah P1, P3, dan P4 (Opsi C).",
    options: [
      { label: "A", content: "P2, P4, dan P5 (1.370 warga)", scoreWeight: 0 },
      { label: "B", content: "P3, P4, dan P5 (1.310 warga)", scoreWeight: 0 },
      { label: "C", content: "P1, P3, dan P4 (1.270 warga)", scoreWeight: 5 },
      { label: "D", content: "P2, P3, dan P4 (1.220 warga)", scoreWeight: 0 },
      { label: "E", content: "P1, P2, dan P4 (1.330 warga)", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "tiu-tabel-pernyataan",
    sourceNote: "Kisi-kisi SKD 2026 (KepmenPANRB 674/2026) • Tabel Pernyataan - Kombinasi • Level: HOTS (Sangat Sulit)",
    content:
      "[TABEL-CERITA-2026-11] Perhatikan tabel kinerja penyelesaian berkas empat unit layanan publik berikut, lalu evaluasi keempat pernyataan ini:\n(1) Persentase penyelesaian total (tepat waktu + terlambat terhadap target) tertinggi diraih Unit Delta.\n(2) Persentase berkas tepat waktu terhadap target pada Unit Alpha dan Unit Gamma adalah sama.\n(3) Jika dihitung hanya dari berkas yang telah selesai, Unit Beta mencatat rasio tepat waktu tertinggi (>93%).\n(4) Total berkas belum selesai di keempat unit kurang dari 8% dari total target seluruh unit.\n\nKombinasi pernyataan yang BENAR adalah...",
    explanation:
      "Cek presisi satu per satu: (1) Selesai total/target: Alpha 184/200 (92%), Beta 135/150 (90%), Gamma 230/250 (92%), Delta 94/100 (94%, tertinggi!) -> BENAR. (2) Tepat waktu/target: Alpha 160/200 = 80%, Gamma 200/250 = 80% -> BENAR. (3) Tepat waktu/selesai: Alpha 160/184 = 86,96%, Beta 126/135 = 93,33% (tertinggi!), Gamma 86,96%, Delta 82/94 = 87,23% -> BENAR. (4) Total belum selesai = 16+15+20+6 = 57; total target = 700. Padahal 8% x 700 = 56, sehingga 57/700 = 8,14% (> 8%) -> SALAH! Jadi (1), (2), dan (3) (Opsi E).",
    options: [
      { label: "A", content: "(1) dan (2) saja", scoreWeight: 0 },
      { label: "B", content: "(1), (2), dan (4)", scoreWeight: 0 },
      { label: "C", content: "(2), (3), dan (4)", scoreWeight: 0 },
      { label: "D", content: "(1), (3), dan (4)", scoreWeight: 0 },
      { label: "E", content: "(1), (2), dan (3)", scoreWeight: 5 },
    ],
  },
  {
    topicSlug: "tiu-tabel-pernyataan",
    sourceNote: "Kisi-kisi SKD 2026 (KepmenPANRB 674/2026) • Tabel Pernyataan - Optimal • Level: HOTS (Sangat Sulit)",
    content:
      "[TABEL-CERITA-2026-12] Panitia ujian harus menyewa kombinasi ruangan dari tabel berikut untuk menampung minimal 240 peserta (tiap ruangan tersedia 1 unit). Aturan tambahan: Ruang Aula dan Ruang Seminar TIDAK boleh dipakai bersamaan, dan setiap ruangan yang disewa dikenakan biaya kebersihan tambahan Rp200.000 per ruangan.\n\nKombinasi ruangan valid dengan TOTAL BIAYA PALING RENDAH adalah...",
    explanation:
      "Hitung total biaya (sewa + Rp200.000 x jumlah ruangan) untuk kombinasi berkapasitas >= 240: (a) Kelas A + Kelas B + Kelas C = 90+80+70 = 240 peserta -> sewa (2,2+1,9+1,7 = 5,8jt) + kebersihan (3 x 0,2 = 0,6jt) = Rp6.400.000! (b) Aula + Kelas A = 150+90 = 240 peserta -> sewa (4,0+2,2 = 6,2jt) + kebersihan (2 x 0,2 = 0,4jt) = Rp6.600.000; (c) Seminar + Kelas B + Kelas C = 270 peserta -> 6,7 + 0,6 = Rp7.300.000; (d) Aula + Seminar melanggar syarat eksklusif sekaligus lebih mahal (Rp7,5jt). Termurah adalah Kelas A, Kelas B, dan Kelas C (Rp6.400.000) (Opsi A).",
    options: [
      { label: "A", content: "Kelas A, Kelas B, dan Kelas C (Rp6.400.000)", scoreWeight: 5 },
      { label: "B", content: "Aula dan Kelas A (Rp6.600.000)", scoreWeight: 0 },
      { label: "C", content: "Seminar, Kelas B, dan Kelas C (Rp7.300.000)", scoreWeight: 0 },
      { label: "D", content: "Aula dan Seminar (Rp7.500.000)", scoreWeight: 0 },
      { label: "E", content: "Seminar, Kelas A, dan Kelas C (Rp7.600.000)", scoreWeight: 0 },
    ],
  },
];
