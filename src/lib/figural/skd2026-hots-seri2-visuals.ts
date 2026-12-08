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
const sq = (fill: ShapeFill = "white", size?: "xs" | "sm" | "md" | "lg") => sh("square", fill, 0, size);
const tri = (rot = 0, fill: ShapeFill = "black", size?: "xs" | "sm" | "md" | "lg") => sh("tri", fill, rot, size);
const pent = (fill: ShapeFill = "white", size?: "xs" | "sm" | "md" | "lg") => sh("pent", fill, 0, size);
const hex = (fill: ShapeFill = "white", size?: "xs" | "sm" | "md" | "lg") => sh("hex", fill, 0, size);
const arr = (rot = 0, fill: ShapeFill = "black", size?: "xs" | "sm" | "md" | "lg") => sh("arrow", fill, rot, size);
const star = (fill: ShapeFill = "red", size?: "xs" | "sm" | "md" | "lg") => sh("star", fill, 0, size);

export const SKD2026_HOTS_SERI2_VISUALS: QuestionVisualEntry[] = [
  {
    match: "[figural-s2-01]",
    cleanPrompt:
      "Perhatikan analogi transformasi tiga atribut sekaligus (jumlah sisi bangun luar, pembalikan warna luar-dalam, dan rotasi panah dalam) berikut. Terapkan aturan yang persis sama pada Gambar 3 untuk menentukan gambar pengisi tanda tanya (?)...",
    diagram: {
      type: "analogy",
      a: { type: "nested", outer: sq("white"), inner: arr(0, "black") },
      b: { type: "nested", outer: tri(0, "black"), inner: arr(90, "white") },
      c: { type: "nested", outer: hex("black"), inner: arr(135, "white") },
    },
    visualOptions: true,
    optionCaption: "none",
    optionMap: {
      "Segilima Putih luar, Panah Hitam Kiri-Bawah": {
        type: "nested",
        outer: pent("white"),
        inner: arr(225, "black"),
      },
      "Segilima Hitam luar, Panah Putih Kiri-Bawah": {
        type: "nested",
        outer: pent("black"),
        inner: arr(225, "white"),
      },
      "Segilima Putih luar, Panah Hitam Kanan-Atas": {
        type: "nested",
        outer: pent("white"),
        inner: arr(45, "black"),
      },
      "Segienam Putih luar, Panah Hitam Kiri-Bawah": {
        type: "nested",
        outer: hex("white"),
        inner: arr(225, "black"),
      },
      "Persegi Putih luar, Panah Hitam Kiri-Bawah": {
        type: "nested",
        outer: sq("white"),
        inner: arr(225, "black"),
      },
    },
  },
  {
    match: "[figural-s2-02]",
    cleanPrompt:
      "Perhatikan deret 4 kotak kuadran berikut. Lingkaran Hitam dan Bintang Merah bergerak dengan kecepatan dan arah berlawanan secara konsisten. Tentukan posisi keduanya pada kotak kelima (?)...",
    diagram: {
      type: "sequence",
      items: [
        {
          type: "quadrant",
          gridLines: true,
          tokens: [
            { pos: "TL", shape: ci("black", "sm") },
            { pos: "BL", shape: star("red", "sm") },
          ],
        },
        {
          type: "quadrant",
          gridLines: true,
          tokens: [
            { pos: "TR", shape: ci("black", "sm") },
            { pos: "BR", shape: star("red", "sm") },
          ],
        },
        {
          type: "quadrant",
          gridLines: true,
          tokens: [
            { pos: "BR", shape: ci("black", "sm") },
            { pos: "TL", shape: star("red", "sm") },
          ],
        },
        {
          type: "quadrant",
          gridLines: true,
          tokens: [
            { pos: "BL", shape: ci("black", "sm") },
            { pos: "TR", shape: star("red", "sm") },
          ],
        },
        Q,
      ],
    },
    visualOptions: true,
    optionCaption: "none",
    optionMap: {
      "Lingkaran Kiri-Atas, Bintang Kanan-Atas": {
        type: "quadrant",
        gridLines: true,
        tokens: [
          { pos: "TL", shape: ci("black", "sm") },
          { pos: "TR", shape: star("red", "sm") },
        ],
      },
      "Lingkaran Kiri-Atas, Bintang Kiri-Bawah": {
        type: "quadrant",
        gridLines: true,
        tokens: [
          { pos: "TL", shape: ci("black", "sm") },
          { pos: "BL", shape: star("red", "sm") },
        ],
      },
      "Lingkaran Kiri-Atas, Bintang Kanan-Bawah": {
        type: "quadrant",
        gridLines: true,
        tokens: [
          { pos: "TL", shape: ci("black", "sm") },
          { pos: "BR", shape: star("red", "sm") },
        ],
      },
      "Lingkaran Kanan-Atas, Bintang Kiri-Atas": {
        type: "quadrant",
        gridLines: true,
        tokens: [
          { pos: "TR", shape: ci("black", "sm") },
          { pos: "TL", shape: star("red", "sm") },
        ],
      },
      "Lingkaran Kanan-Bawah, Bintang Kanan-Atas": {
        type: "quadrant",
        gridLines: true,
        tokens: [
          { pos: "BR", shape: ci("black", "sm") },
          { pos: "TR", shape: star("red", "sm") },
        ],
      },
    },
  },
  {
    match: "[figural-s2-03]",
    cleanPrompt:
      "Perhatikan matriks figural 3x3 berlapis berikut (kombinasi aturan Latin square bangun luar, distribusi warna panah dalam, dan rotasi sudut bertingkat). Gambar paling tepat mengisi tanda tanya (?) adalah...",
    diagram: {
      type: "matrix",
      rows: [
        [
          { type: "nested", outer: ci("white"), inner: arr(0, "black") },
          { type: "nested", outer: sq("white"), inner: arr(45, "red") },
          { type: "nested", outer: hex("white"), inner: arr(90, "blue") },
        ],
        [
          { type: "nested", outer: sq("white"), inner: arr(90, "blue") },
          { type: "nested", outer: hex("white"), inner: arr(135, "black") },
          { type: "nested", outer: ci("white"), inner: arr(180, "red") },
        ],
        [
          { type: "nested", outer: hex("white"), inner: arr(180, "red") },
          { type: "nested", outer: ci("white"), inner: arr(225, "blue") },
          Q,
        ],
      ],
    },
    visualOptions: true,
    optionCaption: "none",
    optionMap: {
      "Persegi Luar, Panah Hitam ke Kiri": {
        type: "nested",
        outer: sq("white"),
        inner: arr(270, "black"),
      },
      "Persegi Luar, Panah Merah ke Kiri": {
        type: "nested",
        outer: sq("white"),
        inner: arr(270, "red"),
      },
      "Persegi Luar, Panah Hitam ke Kanan": {
        type: "nested",
        outer: sq("white"),
        inner: arr(90, "black"),
      },
      "Segienam Luar, Panah Hitam ke Kiri": {
        type: "nested",
        outer: hex("white"),
        inner: arr(270, "black"),
      },
      "Persegi Luar, Panah Biru ke Kiri-Bawah": {
        type: "nested",
        outer: sq("white"),
        inner: arr(225, "blue"),
      },
    },
  },
  {
    match: "[figural-s2-04]",
    cleanPrompt:
      "Perhatikan matriks operasi segmen garis 3x3 berikut. Operasi antara Kolom 1 dan Kolom 2 membentuk Kolom 3 dengan aturan konsisten di setiap baris. Gambar pengisi tanda tanya (?) adalah...",
    diagram: {
      type: "matrix",
      op: "&",
      rows: [
        [
          { type: "diags", segs: ["/", "-"] },
          { type: "diags", segs: ["\\", "-"] },
          { type: "diags", segs: ["/", "\\"] },
        ],
        [
          { type: "diags", segs: ["/", "\\", "|"] },
          { type: "diags", segs: ["/", "-"] },
          { type: "diags", segs: ["\\", "-", "|"] },
        ],
        [
          { type: "diags", segs: ["\\", "|", "-"] },
          { type: "diags", segs: ["/", "\\", "-"] },
          Q,
        ],
      ],
    },
    visualOptions: true,
    optionCaption: "none",
    optionMap: {
      "Diagonal Miring Kanan (/) dan Garis Tegak (|)": {
        type: "diags",
        segs: ["/", "|"],
      },
      "Diagonal Silang (/ dan \\) dan Garis Tegak (|)": {
        type: "diags",
        segs: ["/", "\\", "|"],
      },
      "Diagonal Miring Kiri (\\) dan Garis Datar (-)": {
        type: "diags",
        segs: ["\\", "-"],
      },
      "Diagonal Miring Kanan (/) dan Garis Datar (-)": {
        type: "diags",
        segs: ["/", "-"],
      },
      "Garis Tegak (|) dan Garis Datar (-)": {
        type: "diags",
        segs: ["|", "-"],
      },
    },
  },
  {
    match: "[figural-s2-05]",
    cleanPrompt:
      "Perhatikan matriks strip 4-petak berikut. Petak pada Kolom 3 merupakan hasil operasi logika warna tiap posisi antara Kolom 1 dan Kolom 2 dengan aturan seragam pada seluruh baris. Pola strip pengisi tanda tanya (?) adalah...",
    diagram: {
      type: "matrix",
      op: "&",
      rows: [
        [
          { type: "strip", cells: ["B", "W", "B", "W"] },
          { type: "strip", cells: ["B", "B", "W", "W"] },
          { type: "strip", cells: ["B", "W", "W", "B"] },
        ],
        [
          { type: "strip", cells: ["W", "W", "B", "B"] },
          { type: "strip", cells: ["B", "W", "W", "B"] },
          { type: "strip", cells: ["W", "B", "W", "B"] },
        ],
        [
          { type: "strip", cells: ["W", "B", "B", "W"] },
          { type: "strip", cells: ["W", "W", "B", "B"] },
          Q,
        ],
      ],
    },
    visualOptions: true,
    optionCaption: "none",
    optionMap: {
      "Strip Hitam-Putih-Hitam-Putih": { type: "strip", cells: ["B", "W", "B", "W"] },
      "Strip Putih-Hitam-Putih-Hitam": { type: "strip", cells: ["W", "B", "W", "B"] },
      "Strip Hitam-Putih-Putih-Hitam": { type: "strip", cells: ["B", "W", "W", "B"] },
      "Strip Putih-Putih-Hitam-Hitam": { type: "strip", cells: ["W", "W", "B", "B"] },
      "Strip Hitam-Hitam-Putih-Putih": { type: "strip", cells: ["B", "B", "W", "W"] },
    },
  },
  {
    match: "[tabel-s2-01]",
    cleanPrompt:
      "Perhatikan matriks pola bilangan kuadrat-kurang 3x3 berikut. Tentukan bilangan yang tepat menggantikan tanda tanya (?)...",
    diagram: {
      type: "dataTable",
      title: "Matriks Pola Bilangan Kuadrat 3x3",
      headers: ["Baris", "Kolom 1", "Kolom 2", "Kolom 3"],
      rows: [
        ["Baris 1", "6", "7", "22"],
        ["Baris 2", "8", "11", "42"],
        ["Baris 3", "11", "19", "?"],
      ],
    },
  },
  {
    match: "[tabel-s2-02]",
    cleanPrompt:
      "Perhatikan matriks bilangan 3x4 dengan tanda tanya pada Kolom 2 (C2) berikut. Nilai yang tepat mengisi tanda tanya (?) adalah...",
    diagram: {
      type: "dataTable",
      title: "Matriks Operasi Silang 3x4",
      headers: ["Baris", "C1", "C2", "C3", "C4"],
      rows: [
        ["Baris 1", "4", "5", "3", "29"],
        ["Baris 2", "6", "7", "4", "58"],
        ["Baris 3", "7", "?", "5", "109"],
      ],
    },
  },
  {
    match: "[tabel-s2-03]",
    cleanPrompt:
      "Perhatikan tabel realisasi penyerapan anggaran dan capaian indeks layanan digital empat biro kementerian (dalam miliar rupiah) tahun 2025 dan 2026 berikut, lalu evaluasi keempat pernyataan ini:\n(1) Kenaikan persentase tertinggi terjadi pada Biro Sumber Daya Manusia.\n(2) Penambahan nominal terbesar (dalam miliar rupiah) dicapai oleh Biro Keuangan.\n(3) Persentase pertumbuhan total gabungan keempat biro sama persis dengan pertumbuhan Biro Hukum.\n(4) Pangsa Biro Umum pada tahun 2026 tetap berada di bawah 26% dari total anggaran empat biro.\n\nKombinasi pernyataan yang BENAR adalah...",
    diagram: {
      type: "dataTable",
      title: "Realisasi Anggaran Program Digitalisasi Biro (Rp Miliar)",
      headers: ["Unit Biro", "2025 (Rp M)", "2026 (Rp M)"],
      rows: [
        ["Biro Perencanaan", "60", "75"],
        ["Biro Keuangan", "125", "150"],
        ["Biro SDM", "40", "52"],
        ["Biro Hukum", "100", "122"],
        ["Biro Umum", "115", "129"],
      ],
    },
  },
  {
    match: "[tabel-s2-04]",
    cleanPrompt:
      "Tim transformasi digital memilih TEPAT 3 modul layanan SPBE dari tabel di bawah dengan 4 kendala ketat: (a) Total biaya <= Rp150 juta, (b) Total durasi implementasi <= 20 hari kerja, (c) Modul M1 dan M2 TIDAK dapat dipilih bersamaan, dan (d) Wajib memuat minimal 1 modul keamanan (M4 atau M5).\n\nKombinasi 3 modul valid dengan TOTAL SKOR DAMPAK TERTINGGI adalah...",
    diagram: {
      type: "dataTable",
      title: "Portofolio Kandidat Modul Layanan SPBE 2026",
      headers: ["Modul", "Kategori", "Biaya", "Durasi", "Dampak"],
      rows: [
        ["M1", "Portal", "Rp65 jt", "8 hari", "74"],
        ["M2", "Portal", "Rp55 jt", "7 hari", "68"],
        ["M3", "Data", "Rp40 jt", "6 hari", "54"],
        ["M4", "Keamanan", "Rp50 jt", "7 hari", "63"],
        ["M5", "Keamanan", "Rp35 jt", "5 hari", "49"],
      ],
      footnote: "Kendala: tepat 3 modul • <= Rp150 jt • <= 20 hari • M1 & M2 eksklusif • min. 1 Keamanan",
    },
  },
  {
    match: "[tabel-s2-05]",
    cleanPrompt:
      "Berdasarkan Keputusan Menteri PANRB Nomor 674 Tahun 2026, Nilai Akhir CPNS = (SKD / 550) x 40 + (SKB / 100) x 60. Perhatikan tabel nilai empat pelamar berikut lalu evaluasi keempat pernyataan:\n(1) Nilai akhir tertinggi diraih oleh Nadia.\n(2) Peringkat pertama hingga ketiga seluruhnya melampaui ambang batas kumulatif integrasi 78,0 poin.\n(3) Selisih nilai akhir Raka dan Dimas tepat sebesar 1,2 poin.\n(4) Kenaikan skor SKB sebesar 5 poin memberikan tambahan nilai akhir yang sama besar dengan kenaikan skor SKD sebesar 41,25 poin.\n\nKombinasi pernyataan yang BENAR adalah...",
    diagram: {
      type: "dataTable",
      title: "Evaluasi Nilai Integrasi SKD (40%) & SKB (60%) CPNS 2026",
      headers: ["Pelamar", "SKD (/550)", "SKB (/100)"],
      rows: [
        ["Dimas", "440", "78"],
        ["Nadia", "418", "84"],
        ["Raka", "495", "72"],
        ["Tiara", "396", "85"],
      ],
    },
  },
  {
    match: "[tabel-s2-06]",
    cleanPrompt:
      "Grafik batang berikut membandingkan rasio jumlah pelamar (dalam ribuan orang) dan kuota formasi (dalam ratusan kursi) pada empat instansi pusat tahun 2026. Evaluasi keempat pernyataan berikut:\n(1) Rasio keketatan pelamar terhadap kuota paling ketat terjadi di Instansi Q.\n(2) Total seluruh pelamar pada keempat instansi lebih dari 140.000 orang.\n(3) Jika 25% pelamar di Instansi S gagal administrasi (TMS), rasio sisa pelamar terhadap kuota di Instansi S tetap lebih ketat daripada Instansi R.\n(4) Rata-rata kuota keempat instansi melebihi 850 kursi.\n\nKombinasi pernyataan yang BENAR adalah...",
    diagram: {
      type: "barChart",
      title: "Pelamar (Ribu Org) vs Kuota (Ratus Kursi) 2026",
      categories: ["Instansi P", "Instansi Q", "Instansi R", "Instansi S"],
      series: [
        { name: "Pelamar (rb)", color: "#117560", values: [36, 48, 28, 30] },
        { name: "Kuota (rts)", color: "#DC2626", values: [12, 8, 7, 6] },
      ],
      yMax: 55,
    },
  },
  {
    match: "[tabel-s2-07]",
    cleanPrompt:
      "Sebuah unit arsip nasional harus menyediakan kapasitas penyimpanan minimal 48 TB menggunakan maksimal 3 paket vendor berbeda (masing-masing tersedia 1 unit). Aturan ketat: Vendor V1 dan Vendor V2 TIDAK boleh dikontrak bersamaan karena konflik kompatibilitas perangkat, serta setiap vendor yang dipilih dikenakan biaya integrasi awal Rp2 juta/vendor.\n\nKombinasi vendor valid dengan TOTAL BIAYA PALING RENDAH adalah...",
    diagram: {
      type: "dataTable",
      title: "Penawaran Paket Penyimpanan Arsip Digital (+Rp2 jt integrasi/vendor)",
      headers: ["Vendor", "Kapasitas", "Biaya Paket"],
      rows: [
        ["Vendor V1", "26 TB", "Rp23 jt"],
        ["Vendor V2", "22 TB", "Rp18 jt"],
        ["Vendor V3", "18 TB", "Rp15 jt"],
        ["Vendor V4", "16 TB", "Rp13 jt"],
        ["Vendor V5", "12 TB", "Rp10 jt"],
      ],
      footnote: "Target >= 48 TB • Maks. 3 vendor • V1 & V2 eksklusif • +Rp2 jt/vendor integrasi",
    },
  },
];
