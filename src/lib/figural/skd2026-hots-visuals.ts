import { CellSpec, QuestionVisualEntry, ShapeFill, ShapeKind, ShapeSpec } from "./types";

const sh = (
  kind: ShapeKind,
  fill: ShapeFill = "black",
  rot?: number,
  size?: "xs" | "sm" | "md" | "lg"
): ShapeSpec => ({ kind, fill, rot, size });

const cell = (shape: ShapeSpec): CellSpec => ({ type: "shape", shape });
const Q: CellSpec = { type: "qmark" };

const ci = (fill: ShapeFill = "black", size?: "xs" | "sm" | "md" | "lg") => sh("circle", fill, 0, size);
const tri = (rot = 0, fill: ShapeFill = "black", size?: "xs" | "sm" | "md" | "lg") => sh("tri", fill, rot, size);
const arr = (rot = 0, fill: ShapeFill = "black", size?: "xs" | "sm" | "md" | "lg") => sh("arrow", fill, rot, size);
const star = (fill: ShapeFill = "red", size?: "xs" | "sm" | "md" | "lg") => sh("star", fill, 0, size);

export const SKD2026_HOTS_VISUALS: QuestionVisualEntry[] = [
  {
    match: "[figural-hots-01]",
    cleanPrompt:
      "Perhatikan analogi transformasi dua atribut (arah dan warna) berikut: Gambar 1 berubah menjadi Gambar 2. Terapkan aturan persis sama pada Gambar 3 untuk menentukan gambar pengisi tanda tanya (?)...",
    diagram: {
      type: "analogy",
      a: cell(arr(0, "black")),
      b: cell(arr(135, "white")),
      c: cell(arr(270, "white")),
    },
    visualOptions: true,
    optionCaption: "none",
    optionMap: {
      "Panah Hitam ke Kanan-Atas": cell(arr(45, "black")),
      "Panah Putih ke Kanan-Atas": cell(arr(45, "white")),
      "Panah Hitam ke Kanan-Bawah": cell(arr(135, "black")),
      "Panah Hitam ke Kiri-Atas": cell(arr(315, "black")),
      "Panah Hitam ke Atas": cell(arr(0, "black")),
    },
  },
  {
    match: "[figural-hots-02]",
    cleanPrompt:
      "Perhatikan deret empat kotak kuadran berikut yang memuat Lingkaran Hitam dan Bintang Merah bergerak dengan arah berlawanan. Tentukan gambar kelima yang tepat mengisi tanda tanya (?)...",
    diagram: {
      type: "sequence",
      items: [
        { type: "quadrant", gridLines: true, tokens: [{ pos: "TL", shape: ci("black", "sm") }, { pos: "TR", shape: star("red", "sm") }] },
        { type: "quadrant", gridLines: true, tokens: [{ pos: "TR", shape: ci("black", "sm") }, { pos: "TL", shape: star("red", "sm") }] },
        { type: "quadrant", gridLines: true, tokens: [{ pos: "BR", shape: ci("black", "sm") }, { pos: "BL", shape: star("red", "sm") }] },
        { type: "quadrant", gridLines: true, tokens: [{ pos: "BL", shape: ci("black", "sm") }, { pos: "BR", shape: star("red", "sm") }] },
        Q,
      ],
    },
    visualOptions: true,
    optionCaption: "none",
    optionMap: {
      "Hitam Kiri-Atas, Bintang Kanan-Atas": {
        type: "quadrant",
        gridLines: true,
        tokens: [{ pos: "TL", shape: ci("black", "sm") }, { pos: "TR", shape: star("red", "sm") }],
      },
      "Hitam Kiri-Atas, Bintang Kiri-Bawah": {
        type: "quadrant",
        gridLines: true,
        tokens: [{ pos: "TL", shape: ci("black", "sm") }, { pos: "BL", shape: star("red", "sm") }],
      },
      "Hitam Kanan-Atas, Bintang Kiri-Atas": {
        type: "quadrant",
        gridLines: true,
        tokens: [{ pos: "TR", shape: ci("black", "sm") }, { pos: "TL", shape: star("red", "sm") }],
      },
      "Hitam Kiri-Atas, Bintang Kanan-Bawah": {
        type: "quadrant",
        gridLines: true,
        tokens: [{ pos: "TL", shape: ci("black", "sm") }, { pos: "BR", shape: star("red", "sm") }],
      },
      "Hitam Kiri-Bawah, Bintang Kanan-Atas": {
        type: "quadrant",
        gridLines: true,
        tokens: [{ pos: "BL", shape: ci("black", "sm") }, { pos: "TR", shape: star("red", "sm") }],
      },
    },
  },
  {
    match: "[figural-hots-03]",
    cleanPrompt:
      "Perhatikan matriks figural 3x3 berlapis (rotasi arah segitiga sekaligus distribusi warna Latin square) berikut. Gambar yang paling tepat mengisi tanda tanya (?) adalah...",
    diagram: {
      type: "matrix",
      rows: [
        [cell(tri(0, "white")), cell(tri(90, "gray")), cell(tri(180, "black"))],
        [cell(tri(90, "black")), cell(tri(180, "white")), cell(tri(270, "gray"))],
        [cell(tri(180, "gray")), cell(tri(270, "black")), Q],
      ],
    },
    visualOptions: true,
    optionCaption: "none",
    optionMap: {
      "Segitiga Putih ke Atas": cell(tri(0, "white")),
      "Segitiga Hitam ke Atas": cell(tri(0, "black")),
      "Segitiga Abu-abu ke Atas": cell(tri(0, "gray")),
      "Segitiga Putih ke Kanan": cell(tri(90, "white")),
      "Segitiga Putih ke Bawah": cell(tri(180, "white")),
    },
  },
  {
    match: "[figural-hots-04]",
    cleanPrompt:
      "Perhatikan matriks sisi bingkai 3x3 berikut. Aturan operasi antar Kolom 1 dan Kolom 2 untuk menghasilkan Kolom 3 bersifat konsisten di setiap baris (amati sisi bingkai yang tidak muncul pada kedua kolom awal). Gambar pengisi tanda tanya (?) adalah...",
    diagram: {
      type: "matrix",
      op: "&",
      rows: [
        [{ type: "edges", sides: ["T", "L"] }, { type: "edges", sides: ["T", "B"] }, { type: "edges", sides: ["R"] }],
        [{ type: "edges", sides: ["L"] }, { type: "edges", sides: ["B"] }, { type: "edges", sides: ["T", "R"] }],
        [{ type: "edges", sides: ["T", "R"] }, { type: "edges", sides: ["R"] }, Q],
      ],
    },
    visualOptions: true,
    optionCaption: "none",
    optionMap: {
      "Sisi Bawah dan Kiri": { type: "edges", sides: ["B", "L"] },
      "Sisi Atas dan Kanan": { type: "edges", sides: ["T", "R"] },
      "Sisi Kanan Saja": { type: "edges", sides: ["R"] },
      "Sisi Atas Saja": { type: "edges", sides: ["T"] },
      "Sisi Bawah dan Kanan": { type: "edges", sides: ["B", "R"] },
    },
  },
  {
    match: "[tabel-hots-01]",
    cleanPrompt:
      "Perhatikan matriks pola bilangan 3x3 berikut. Tentukan bilangan yang tepat menggantikan tanda tanya (?)...",
    diagram: {
      type: "dataTable",
      title: "Matriks Pola Bilangan Kuadrat-Kurang 3x3",
      headers: ["Baris", "Kolom 1", "Kolom 2", "Kolom 3"],
      rows: [
        ["Baris 1", "5", "4", "17"],
        ["Baris 2", "7", "9", "31"],
        ["Baris 3", "9", "13", "?"],
      ],
    },
  },
  {
    match: "[tabel-hots-02]",
    cleanPrompt:
      "Perhatikan tabel pola bilangan antar-baris pada tiap kolom berikut. Nilai yang tepat menggantikan tanda tanya (?) adalah...",
    diagram: {
      type: "dataTable",
      title: "Matriks Pola Operasi Kolom 3x3",
      headers: ["Baris", "Kolom 1", "Kolom 2", "Kolom 3"],
      rows: [
        ["Baris 1", "3", "4", "5"],
        ["Baris 2", "5", "6", "7"],
        ["Baris 3", "19", "34", "?"],
      ],
    },
  },
  {
    match: "[tabel-hots-03]",
    cleanPrompt:
      "Perhatikan matriks pola 3x4 dengan tanda tanya berada di Kolom 2 (C2) berikut. Nilai yang tepat mengisi tanda tanya (?) adalah...",
    diagram: {
      type: "dataTable",
      title: "Matriks Pola Bilangan 3x4",
      headers: ["Baris", "C1", "C2", "C3", "C4"],
      rows: [
        ["Baris 1", "3", "6", "4", "34"],
        ["Baris 2", "5", "4", "5", "45"],
        ["Baris 3", "7", "?", "6", "92"],
      ],
    },
  },
  {
    match: "[tabel-hots-04]",
    cleanPrompt:
      "Perhatikan tabel realisasi penerimaan layanan empat dinas daerah (dalam miliar rupiah) tahun 2025 dan 2026 berikut, lalu evaluasi keempat pernyataan ini:\n(1) Pertumbuhan persentase tertinggi dicapai oleh Dinas C.\n(2) Kenaikan nominal (dalam miliar rupiah) terbesar dicapai oleh Dinas B.\n(3) Pertumbuhan total gabungan keempat dinas sama persis dengan pertumbuhan persentase Dinas B.\n(4) Kontribusi Dinas D terhadap total realisasi 2026 melampaui 38%.\n\nKombinasi pernyataan yang BENAR adalah...",
    diagram: {
      type: "dataTable",
      title: "Realisasi Penerimaan Layanan Dinas (Miliar Rupiah)",
      headers: ["Dinas", "2025 (Rp M)", "2026 (Rp M)"],
      rows: [
        ["Dinas A", "80", "100"],
        ["Dinas B", "120", "144"],
        ["Dinas C", "50", "65"],
        ["Dinas D", "150", "171"],
      ],
    },
  },
  {
    match: "[tabel-hots-05]",
    cleanPrompt:
      "Dinas Komunikasi dan Informatika akan memilih TEPAT 3 paket proyek dari tabel berikut dengan 4 kendala ketat: (a) Total anggaran <= Rp120 juta, (b) Total durasi <= 18 hari kerja, (c) Paket K1 dan K2 TIDAK boleh dipilih bersamaan, dan (d) Wajib memuat minimal 1 paket kategori Keamanan (K4 atau K5).\n\nKombinasi 3 paket valid dengan total Skor Dampak TERTINGGI adalah...",
    diagram: {
      type: "dataTable",
      title: "Usulan Paket Proyek SPBE 2026",
      headers: ["Paket", "Kategori", "Anggaran", "Durasi", "Dampak"],
      rows: [
        ["K1", "Layanan", "Rp50 jt", "7 hari", "62"],
        ["K2", "Layanan", "Rp45 jt", "6 hari", "58"],
        ["K3", "Data", "Rp35 jt", "5 hari", "46"],
        ["K4", "Keamanan", "Rp40 jt", "7 hari", "55"],
        ["K5", "Keamanan", "Rp30 jt", "5 hari", "42"],
      ],
      footnote: "Kendala: tepat 3 paket • <= Rp120 jt • <= 18 hari • K1 & K2 eksklusif • min. 1 Keamanan",
    },
  },
  {
    match: "[tabel-hots-06]",
    cleanPrompt:
      "Tabel berikut menyajikan hasil akhir empat pelamar CPNS dengan rumus resmi PermenPANRB: Nilai Akhir = (SKD / 550) x 40 + (SKB / 100) x 60. Evaluasi keempat pernyataan:\n(1) Nilai akhir tertinggi diraih oleh Ilham.\n(2) Selisih nilai akhir Gilang dan Hana adalah 0,2 poin.\n(3) Meskipun skor SKD Hana paling rendah, nilai akhirnya melampaui nilai akhir Farah.\n(4) Peserta dengan skor SKD tertinggi otomatis menempati peringkat pertama.\n\nKombinasi pernyataan yang BENAR adalah...",
    diagram: {
      type: "dataTable",
      title: "Integrasi Nilai SKD (40% dari 550) & SKB (60% dari 100)",
      headers: ["Pelamar", "Skor SKD (/550)", "Skor SKB (/100)"],
      rows: [
        ["Farah", "440", "80"],
        ["Gilang", "495", "75"],
        ["Hana", "385", "88"],
        ["Ilham", "440", "82"],
      ],
    },
  },
  {
    match: "[tabel-hots-07]",
    cleanPrompt:
      "Tim logistik bencana harus mengangkut minimal 26 ton bantuan menggunakan maksimal 3 unit armada berbeda (tiap tipe tersedia 1 unit). Aturan tambahan: Truk A dan Truk B TIDAK boleh dipakai bersamaan, dan setiap unit yang dipakai dikenakan biaya tol serta sopir tambahan Rp0,5 juta per unit.\n\nKombinasi armada valid dengan TOTAL BIAYA PALING RENDAH adalah...",
    diagram: {
      type: "dataTable",
      title: "Daftar Sewa Armada Logistik (+Rp0,5 jt/unit tol & sopir)",
      headers: ["Armada", "Kapasitas", "Sewa Dasar"],
      rows: [
        ["Truk A", "14 ton", "Rp6,2 jt"],
        ["Truk B", "12 ton", "Rp4,8 jt"],
        ["Truk C", "10 ton", "Rp4,4 jt"],
        ["Truk D", "8 ton", "Rp3,3 jt"],
        ["Truk E", "6 ton", "Rp2,6 jt"],
      ],
      footnote: "Target >= 26 ton • Maks. 3 unit • Truk A & B eksklusif • +Rp0,5 jt/unit",
    },
  },
];
