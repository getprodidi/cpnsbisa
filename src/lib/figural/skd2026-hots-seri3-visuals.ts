import { CellSpec, QuestionVisualEntry, ShapeFill, ShapeKind, ShapeSpec } from "./types";

const sh = (
  kind: ShapeKind,
  fill: ShapeFill = "black",
  rot?: number,
  size?: "xs" | "sm" | "md" | "lg"
): ShapeSpec => ({ kind, fill, rot, size });

const Q: CellSpec = { type: "qmark" };

const ci = (fill: ShapeFill = "black", size?: "xs" | "sm" | "md" | "lg") => sh("circle", fill, 0, size);
const sq = (fill: ShapeFill = "white", size?: "xs" | "sm" | "md" | "lg") => sh("square", fill, 0, size);
const tri = (rot = 0, fill: ShapeFill = "black", size?: "xs" | "sm" | "md" | "lg") => sh("tri", fill, rot, size);
const pent = (fill: ShapeFill = "white", size?: "xs" | "sm" | "md" | "lg") => sh("pent", fill, 0, size);
const hex = (fill: ShapeFill = "white", size?: "xs" | "sm" | "md" | "lg") => sh("hex", fill, 0, size);
const oct = (fill: ShapeFill = "white", size?: "xs" | "sm" | "md" | "lg") => sh("oct", fill, 0, size);
const arr = (rot = 0, fill: ShapeFill = "black", size?: "xs" | "sm" | "md" | "lg") => sh("arrow", fill, rot, size);
const star = (fill: ShapeFill = "red", size?: "xs" | "sm" | "md" | "lg") => sh("star", fill, 0, size);

export const SKD2026_HOTS_SERI3_VISUALS: QuestionVisualEntry[] = [
  {
    match: "[figural-s3-01]",
    cleanPrompt:
      "Amati perubahan serentak tiga sifat bangun bersarang (penambahan sisi poligon luar, pertukaran warna luar-dalam, dan perputaran panah) dari Gambar 1 menjadi Gambar 2 berikut. Bila pola yang identik diberlakukan pada Gambar 3, figur yang tepat menggantikan tanda tanya (?) adalah...",
    diagram: {
      type: "analogy",
      a: { type: "nested", outer: tri(0, "black"), inner: arr(45, "white") },
      b: { type: "nested", outer: pent("white"), inner: arr(315, "black") },
      c: { type: "nested", outer: sq("white"), inner: arr(180, "black") },
    },
    visualOptions: true,
    optionCaption: "none",
    optionMap: {
      "Segienam Putih luar, Panah Hitam ke Kanan": {
        type: "nested",
        outer: hex("white"),
        inner: arr(90, "black"),
      },
      "Segienam Hitam luar, Panah Putih ke Kiri": {
        type: "nested",
        outer: hex("black"),
        inner: arr(270, "white"),
      },
      "Segilima Hitam luar, Panah Putih ke Kanan": {
        type: "nested",
        outer: pent("black"),
        inner: arr(90, "white"),
      },
      "Segienam Hitam luar, Panah Putih ke Kanan": {
        type: "nested",
        outer: hex("black"),
        inner: arr(90, "white"),
      },
      "Segidelapan Hitam luar, Panah Putih ke Kanan": {
        type: "nested",
        outer: oct("black"),
        inner: arr(90, "white"),
      },
    },
  },
  {
    match: "[figural-s3-02]",
    cleanPrompt:
      "Perhatikan deret 4 kotak berlintasan 8 titik tepi (4 sudut dan 4 titik tengah sisi) berikut. Persegi Hitam dan Bintang Merah bergerak pada lintasan tepi dengan arah berlawanan dan kecepatan tetap berbeda. Tentukan posisi keduanya pada kotak kelima (?)...",
    diagram: {
      type: "sequence",
      items: [
        {
          type: "quadrant",
          tokens: [
            { pos: "TL", shape: sq("black", "sm") },
            { pos: "TR", shape: star("red", "sm") },
          ],
        },
        {
          type: "quadrant",
          tokens: [
            { pos: "TC", shape: sq("black", "sm") },
            { pos: "TL", shape: star("red", "sm") },
          ],
        },
        {
          type: "quadrant",
          tokens: [
            { pos: "TR", shape: sq("black", "sm") },
            { pos: "BL", shape: star("red", "sm") },
          ],
        },
        {
          type: "quadrant",
          tokens: [
            { pos: "RC", shape: sq("black", "sm") },
            { pos: "BR", shape: star("red", "sm") },
          ],
        },
        Q,
      ],
    },
    visualOptions: true,
    optionCaption: "none",
    optionMap: {
      "Persegi Kanan-Bawah, Bintang Kanan-Atas": {
        type: "quadrant",
        tokens: [
          { pos: "BR", shape: sq("black", "sm") },
          { pos: "TR", shape: star("red", "sm") },
        ],
      },
      "Persegi Kanan-Bawah, Bintang Kiri-Atas": {
        type: "quadrant",
        tokens: [
          { pos: "BR", shape: sq("black", "sm") },
          { pos: "TL", shape: star("red", "sm") },
        ],
      },
      "Persegi Kanan-Bawah, Bintang Kiri-Bawah": {
        type: "quadrant",
        tokens: [
          { pos: "BR", shape: sq("black", "sm") },
          { pos: "BL", shape: star("red", "sm") },
        ],
      },
      "Persegi Tengah-Bawah, Bintang Kanan-Atas": {
        type: "quadrant",
        tokens: [
          { pos: "BC", shape: sq("black", "sm") },
          { pos: "TR", shape: star("red", "sm") },
        ],
      },
      "Persegi Kanan-Atas, Bintang Kanan-Bawah": {
        type: "quadrant",
        tokens: [
          { pos: "TR", shape: sq("black", "sm") },
          { pos: "BR", shape: star("red", "sm") },
        ],
      },
    },
  },
  {
    match: "[figural-s3-03]",
    cleanPrompt:
      "Cermati kisi figural 3x3 tiga lapis berikut yang memadukan distribusi Latin square bangun luar, sebaran warna panah bagian dalam, dan pergeseran sudut bertahap antarkolom maupun antarbaris. Figur pengisi kotak kanan-bawah (?) yang konsisten dengan seluruh aturan tersebut adalah...",
    diagram: {
      type: "matrix",
      rows: [
        [
          { type: "nested", outer: pent("white"), inner: arr(45, "red") },
          { type: "nested", outer: ci("white"), inner: arr(135, "black") },
          { type: "nested", outer: sq("white"), inner: arr(225, "white") },
        ],
        [
          { type: "nested", outer: ci("white"), inner: arr(90, "white") },
          { type: "nested", outer: sq("white"), inner: arr(180, "red") },
          { type: "nested", outer: pent("white"), inner: arr(270, "black") },
        ],
        [
          { type: "nested", outer: sq("white"), inner: arr(135, "black") },
          { type: "nested", outer: pent("white"), inner: arr(225, "white") },
          Q,
        ],
      ],
    },
    visualOptions: true,
    optionCaption: "none",
    optionMap: {
      "Lingkaran Luar, Panah Hitam ke Kiri-Atas": {
        type: "nested",
        outer: ci("white"),
        inner: arr(315, "black"),
      },
      "Lingkaran Luar, Panah Merah ke Kanan-Atas": {
        type: "nested",
        outer: ci("white"),
        inner: arr(45, "red"),
      },
      "Segilima Luar, Panah Merah ke Kiri-Atas": {
        type: "nested",
        outer: pent("white"),
        inner: arr(315, "red"),
      },
      "Lingkaran Luar, Panah Putih ke Kiri-Atas": {
        type: "nested",
        outer: ci("white"),
        inner: arr(315, "white"),
      },
      "Lingkaran Luar, Panah Merah ke Kiri-Atas": {
        type: "nested",
        outer: ci("white"),
        inner: arr(315, "red"),
      },
    },
  },
  {
    match: "[figural-s3-04]",
    cleanPrompt:
      "Cermati kisi 3x3 kombinasi ruas garis berikut. Ruas garis di Kolom 3 diperoleh dari aturan interaksi logis antara ruas garis Kolom 1 dan Kolom 2 yang berlaku seragam pada ketiga baris. Susunan ruas garis untuk mengisi kotak tanda tanya (?) adalah...",
    diagram: {
      type: "matrix",
      op: "&",
      rows: [
        [
          { type: "diags", segs: ["/", "|"] },
          { type: "diags", segs: ["\\", "|"] },
          { type: "diags", segs: ["/", "\\"] },
        ],
        [
          { type: "diags", segs: ["/", "\\", "-"] },
          { type: "diags", segs: ["/", "|"] },
          { type: "diags", segs: ["\\", "-", "|"] },
        ],
        [
          { type: "diags", segs: ["/", "-", "|"] },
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
      "Diagonal Miring Kiri (\\) dan Garis Tegak (|)": {
        type: "diags",
        segs: ["\\", "|"],
      },
      "Diagonal Silang (/ dan \\) dan Garis Datar (-)": {
        type: "diags",
        segs: ["/", "\\", "-"],
      },
      "Diagonal Miring Kiri (\\) dan Garis Datar (-)": {
        type: "diags",
        segs: ["\\", "-"],
      },
      "Garis Tegak (|) dan Garis Datar (-)": {
        type: "diags",
        segs: ["|", "-"],
      },
    },
  },
  {
    match: "[figural-s3-05]",
    cleanPrompt:
      "Cermati kisi 3x3 pita empat petak hitam-putih berikut. Warna setiap petak pada Kolom 3 ditentukan lewat operasi logika biner terhadap posisi sepadan di Kolom 1 dan Kolom 2. Pita empat petak yang tepat mengisi kotak tanda tanya (?) adalah...",
    diagram: {
      type: "matrix",
      op: "&",
      rows: [
        [
          { type: "strip", cells: ["B", "B", "W", "W"] },
          { type: "strip", cells: ["B", "W", "B", "W"] },
          { type: "strip", cells: ["W", "B", "B", "W"] },
        ],
        [
          { type: "strip", cells: ["W", "B", "B", "W"] },
          { type: "strip", cells: ["B", "B", "W", "B"] },
          { type: "strip", cells: ["B", "W", "B", "B"] },
        ],
        [
          { type: "strip", cells: ["B", "W", "B", "B"] },
          { type: "strip", cells: ["W", "W", "B", "W"] },
          Q,
        ],
      ],
    },
    visualOptions: true,
    optionCaption: "none",
    optionMap: {
      "Strip Hitam-Putih-Putih-Hitam": { type: "strip", cells: ["B", "W", "W", "B"] },
      "Strip Putih-Hitam-Hitam-Putih": { type: "strip", cells: ["W", "B", "B", "W"] },
      "Strip Hitam-Putih-Hitam-Putih": { type: "strip", cells: ["B", "W", "B", "W"] },
      "Strip Putih-Putih-Hitam-Hitam": { type: "strip", cells: ["W", "W", "B", "B"] },
      "Strip Hitam-Hitam-Putih-Putih": { type: "strip", cells: ["B", "B", "W", "W"] },
    },
  },
  {
    match: "[tabel-s3-01]",
    cleanPrompt:
      "Amati susunan angka pada matriks selisih kuadrat empat baris berikut. Apabila tanda tanya (?) mewakili sebuah bilangan bulat positif di Kolom 2 Baris 4, angka yang memenuhi pola matriks tersebut adalah...",
    diagram: {
      type: "dataTable",
      title: "Matriks Pola Selisih Kuadrat 4x3",
      headers: ["Baris", "Kolom 1", "Kolom 2", "Kolom 3"],
      rows: [
        ["Baris 1", "4", "7", "33"],
        ["Baris 2", "6", "9", "45"],
        ["Baris 3", "5", "11", "96"],
        ["Baris 4", "8", "?", "105"],
      ],
    },
  },
  {
    match: "[tabel-s3-02]",
    cleanPrompt:
      "Amati pola hubungan kubik dan perkalian silang antar-kolom pada matriks 4x4 berikut. Angka yang seharusnya menempati posisi tanda tanya (?) pada Kolom 3 Baris 4 adalah...",
    diagram: {
      type: "dataTable",
      title: "Matriks Operasi Kubik-Silang 4x4",
      headers: ["Baris", "C1", "C2", "C3", "C4"],
      rows: [
        ["Baris 1", "3", "4", "5", "7"],
        ["Baris 2", "4", "6", "7", "22"],
        ["Baris 3", "5", "9", "8", "53"],
        ["Baris 4", "6", "11", "?", "117"],
      ],
    },
  },
  {
    match: "[tabel-s3-03]",
    cleanPrompt:
      "Perhatikan tabel realisasi anggaran pemeliharaan infrastruktur digital lima balai besar (dalam miliar rupiah) selama tiga tahun berturut-turut (2024 hingga 2026) berikut, lalu evaluasi keempat pernyataan ini:\n(1) Pertumbuhan persentase kumulatif tertinggi dari tahun 2024 ke tahun 2026 dicapai oleh Balai C.\n(2) Penambahan nominal terbesar dari tahun 2024 ke tahun 2026 terjadi pada Balai A.\n(3) Persentase pertumbuhan total gabungan kelima balai dari tahun 2024 ke tahun 2026 sama persis dengan pertumbuhan kumulatif Balai B dan Balai E.\n(4) Pangsa Balai D terhadap total anggaran gabungan menyusut lebih dari 3 poin persentase dari tahun 2024 ke tahun 2026.\n\nKombinasi pernyataan yang BENAR adalah...",
    diagram: {
      type: "dataTable",
      title: "Realisasi Anggaran Infrastruktur Digital Balai (Rp Miliar)",
      headers: ["Balai", "2024 (Rp M)", "2025 (Rp M)", "2026 (Rp M)"],
      rows: [
        ["Balai A", "80", "96", "120"],
        ["Balai B", "120", "138", "162"],
        ["Balai C", "50", "60", "78"],
        ["Balai D", "150", "165", "180"],
        ["Balai E", "100", "116", "135"],
      ],
    },
  },
  {
    match: "[tabel-s3-04]",
    cleanPrompt:
      "Dinas Kesehatan Provinsi memilih TEPAT 3 paket inovasi layanan primer dari tabel di bawah dengan 4 kendala ketat: (a) Total biaya <= Rp180 juta, (b) Total durasi implementasi <= 24 hari kerja, (c) Paket P1 dan P2 TIDAK boleh dipilih bersamaan, dan (d) Wajib memuat minimal 1 paket kategori Telemedis (P4 atau P5).\n\nKombinasi 3 paket valid dengan TOTAL SKOR MANFAAT TERTINGGI adalah...",
    diagram: {
      type: "dataTable",
      title: "Kandidat Paket Inovasi Layanan Primer 2026",
      headers: ["Paket", "Kategori", "Biaya", "Durasi", "Manfaat"],
      rows: [
        ["P1", "Rekam Medis", "Rp65 jt", "10 hari", "85"],
        ["P2", "Rekam Medis", "Rp60 jt", "8 hari", "79"],
        ["P3", "Logistik Obat", "Rp65 jt", "8 hari", "74"],
        ["P4", "Telemedis", "Rp65 jt", "8 hari", "78"],
        ["P5", "Telemedis", "Rp50 jt", "7 hari", "67"],
      ],
      footnote: "Kendala: tepat 3 paket • <= Rp180 jt • <= 24 hari • P1 & P2 eksklusif • min. 1 Telemedis",
    },
  },
  {
    match: "[tabel-s3-05]",
    cleanPrompt:
      "Berdasarkan Keputusan Menteri PANRB Nomor 674 Tahun 2026, Nilai Akhir CPNS = (SKD / 550) x 40 + (SKB / 100) x 60. Perhatikan tabel nilai empat pelamar berikut lalu evaluasi keempat pernyataan:\n(1) Pelamar dengan skor SKD paling rendah justru meraih nilai akhir integrasi tertinggi.\n(2) Selisih nilai akhir antara peringkat pertama dan peringkat kedua tepat sebesar 0,2 poin.\n(3) Agar nilai akhir Candra melampaui nilai akhir Dini, Candra memerlukan tambahan minimal 2 poin pada skor SKB (jika skor SKB berupa bilangan bulat).\n(4) Rata-rata nilai akhir keempat pelamar berada di bawah 80,0 poin.\n\nKombinasi pernyataan yang BENAR adalah...",
    diagram: {
      type: "dataTable",
      title: "Evaluasi Nilai Integrasi SKD (40%) & SKB (60%) CPNS 2026",
      headers: ["Pelamar", "SKD (/550)", "SKB (/100)"],
      rows: [
        ["Arga", "462", "76"],
        ["Bela", "429", "82"],
        ["Candra", "506", "72"],
        ["Dini", "407", "85"],
      ],
    },
  },
  {
    match: "[tabel-s3-06]",
    cleanPrompt:
      "Grafik batang berikut membandingkan jumlah pelamar (dalam satuan ribuan orang) dan kuota formasi (dalam satuan ratusan kursi) pada empat instansi pusat tahun 2026. Evaluasi keempat pernyataan berikut:\n(1) Meskipun Instansi Y mencatat jumlah pelamar terbanyak, rasio keketatan pelamar terhadap kuotanya justru paling longgar di antara keempat instansi.\n(2) Rasio keketatan gabungan seluruh empat instansi (total pelamar dibagi total kuota) tepat sama dengan rasio keketatan Instansi W dan Instansi Z.\n(3) Jika 20% pelamar Instansi X gagal administrasi (TMS), maka Instansi X tidak lagi menjadi instansi dengan rasio keketatan tertinggi.\n(4) Kuota formasi Instansi Y mencakup tepat 40% dari total kuota gabungan keempat instansi.\n\nKombinasi pernyataan yang BENAR adalah...",
    diagram: {
      type: "barChart",
      title: "Pelamar (Ribu Org) vs Kuota (Ratus Kursi) 2026",
      categories: ["Instansi W", "Instansi X", "Instansi Y", "Instansi Z"],
      series: [
        { name: "Pelamar (rb)", color: "#117560", values: [45, 36, 54, 25] },
        { name: "Kuota (rts)", color: "#DC2626", values: [9, 6, 12, 5] },
      ],
      yMax: 60,
    },
  },
  {
    match: "[tabel-s3-07]",
    cleanPrompt:
      "Unit pusat data kementerian harus menyediakan kapasitas pemrosesan jaringan minimal 64 Gbps menggunakan maksimal 3 paket vendor berbeda (masing-masing tersedia 1 unit). Aturan kontrak ketat: Vendor S1 dan Vendor S2 TIDAK boleh dikontrak bersamaan karena konflik protokol enkripsi, serta setiap vendor yang dipilih dikenakan biaya lisensi dan integrasi tetap Rp3 juta/vendor.\n\nKombinasi vendor valid dengan TOTAL BIAYA PALING RENDAH adalah...",
    diagram: {
      type: "dataTable",
      title: "Penawaran Paket Jaringan Pusat Data (+Rp3 jt lisensi & integrasi/vendor)",
      headers: ["Vendor", "Kapasitas", "Biaya Paket"],
      rows: [
        ["Vendor S1", "38 Gbps", "Rp34 jt"],
        ["Vendor S2", "34 Gbps", "Rp21 jt"],
        ["Vendor S3", "26 Gbps", "Rp22 jt"],
        ["Vendor S4", "22 Gbps", "Rp18 jt"],
        ["Vendor S5", "18 Gbps", "Rp15 jt"],
      ],
      footnote: "Target >= 64 Gbps • Maks. 3 vendor • S1 & S2 eksklusif • +Rp3 jt/vendor integrasi",
    },
  },
];
