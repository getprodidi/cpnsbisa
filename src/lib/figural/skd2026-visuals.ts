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
const sq = (fill: ShapeFill = "black", size?: "xs" | "sm" | "md" | "lg") => sh("square", fill, 0, size);
const tri = (rot = 0, fill: ShapeFill = "black", size?: "xs" | "sm" | "md" | "lg") => sh("tri", fill, rot, size);
const dm = (fill: ShapeFill = "black", size?: "xs" | "sm" | "md" | "lg") => sh("diamond", fill, 0, size);
const pent = (fill: ShapeFill = "black", size?: "xs" | "sm" | "md" | "lg") => sh("pent", fill, 0, size);
const arr = (rot = 0, fill: ShapeFill = "black", size?: "xs" | "sm" | "md" | "lg") => sh("arrow", fill, rot, size);
const star = (fill: ShapeFill = "red", size?: "xs" | "sm" | "md" | "lg") => sh("star", fill, 0, size);

/**
 * 47 Crisp Vector SVG & Data Table Visuals for Kurikulum SKD CPNS 2026 (KepmenPANRB 674/2026):
 * - 12 Penalaran Matriks 3x3 (Mini Drill TIU 2026) + 5 visual SVG options each
 * - 4 Figural Tryout Akbar 2026 (Analogi, Serial, 2 Penalaran Matriks 3x3) + 5 visual SVG options each
 * - 15 Matriks Deret & Pola Bilangan Tabel (12 Mini Drill + 3 Tryout Akbar)
 * - 16 Tabel Pernyataan Kombinasi & Optimal (12 Mini Drill + 4 Tryout Akbar)
 */
export const SKD2026_VISUALS: QuestionVisualEntry[] = [
  // ============================================================================
  // A. 12 PENALARAN MATRIKS 3x3 (MINI DRILL TIU KISI-KISI 2026)
  // ============================================================================
  {
    match: "[matriks-2026-01]",
    cleanPrompt:
      "Perhatikan matriks figural 3x3 berikut. Setiap baris dan kolom memuat tepat satu Lingkaran Hitam, satu Persegi Hitam, dan satu Segitiga Hitam. Gambar yang tepat mengisi tanda tanya (?) adalah...",
    diagram: {
      type: "matrix",
      rows: [
        [cell(sq()), cell(tri()), cell(ci())],
        [cell(tri()), cell(ci()), cell(sq())],
        [cell(ci()), cell(sq()), Q],
      ],
    },
    visualOptions: true,
    optionCaption: "none",
    optionMap: {
      "Lingkaran Hitam": cell(ci("black")),
      "Segitiga Hitam": cell(tri(0, "black")),
      "Persegi Hitam": cell(sq("black")),
      "Segitiga Putih": cell(tri(0, "white")),
      "Belah Ketupat Hitam": cell(dm("black")),
    },
  },
  {
    match: "[matriks-2026-02]",
    cleanPrompt:
      "Perhatikan matriks figural 3x3 berpola warna belah ketupat berikut. Gambar yang tepat melengkapi kotak tanda tanya (?) adalah...",
    diagram: {
      type: "matrix",
      rows: [
        [cell(dm("white")), cell(dm("gray")), cell(dm("black"))],
        [cell(dm("black")), cell(dm("white")), cell(dm("gray"))],
        [cell(dm("gray")), cell(dm("black")), Q],
      ],
    },
    visualOptions: true,
    optionCaption: "none",
    optionMap: {
      "Belah Ketupat Hitam": cell(dm("black")),
      "Belah Ketupat Abu-abu": cell(dm("gray")),
      "Persegi Putih": cell(sq("white")),
      "Belah Ketupat Putih": cell(dm("white")),
      "Lingkaran Putih": cell(ci("white")),
    },
  },
  {
    match: "[matriks-2026-03]",
    cleanPrompt:
      "Perhatikan matriks penjumlahan titik 3x3 berikut (Kolom 1 + Kolom 2 = Kolom 3). Gambar yang tepat menggantikan tanda tanya (?) adalah...",
    diagram: {
      type: "matrix",
      op: "+",
      rows: [
        [{ type: "dots", count: 1 }, { type: "dots", count: 2 }, { type: "dots", count: 3 }],
        [{ type: "dots", count: 2 }, { type: "dots", count: 2 }, { type: "dots", count: 4 }],
        [{ type: "dots", count: 1 }, { type: "dots", count: 4 }, Q],
      ],
    },
    visualOptions: true,
    optionCaption: "none",
    optionMap: {
      "5 Titik": { type: "dots", count: 5 },
      "3 Titik": { type: "dots", count: 3 },
      "4 Titik": { type: "dots", count: 4 },
      "6 Titik": { type: "dots", count: 6 },
      "2 Titik": { type: "dots", count: 2 },
    },
  },
  {
    match: "[matriks-2026-04]",
    cleanPrompt:
      "Perhatikan matriks 3x3 dengan dua atribut (bentuk dan warna) berikut. Gambar yang tepat melengkapi sel tanda tanya (?) adalah...",
    diagram: {
      type: "matrix",
      rows: [
        [cell(sq("white")), cell(tri(0, "black")), cell(ci("gray"))],
        [cell(tri(0, "gray")), cell(ci("white")), cell(sq("black"))],
        [cell(ci("black")), cell(sq("gray")), Q],
      ],
    },
    visualOptions: true,
    optionCaption: "none",
    optionMap: {
      "Segitiga Hitam": cell(tri(0, "black")),
      "Segitiga Abu-abu": cell(tri(0, "gray")),
      "Segitiga Putih": cell(tri(0, "white")),
      "Persegi Putih": cell(sq("white")),
      "Lingkaran Putih": cell(ci("white")),
    },
  },
  {
    match: "[matriks-2026-05]",
    cleanPrompt:
      "Perhatikan matriks rotasi panah 3x3 berikut. Tentukan arah panah yang paling tepat mengisi tanda tanya (?)...",
    diagram: {
      type: "matrix",
      rows: [
        [cell(arr(0)), cell(arr(90)), cell(arr(180))],
        [cell(arr(90)), cell(arr(180)), cell(arr(270))],
        [cell(arr(180)), cell(arr(270)), Q],
      ],
    },
    visualOptions: true,
    optionCaption: "none",
    optionMap: {
      "Panah Kanan": cell(arr(90)),
      "Panah Bawah": cell(arr(180)),
      "Panah Kiri": cell(arr(270)),
      "Panah Kanan-Atas": cell(arr(45)),
      "Panah Atas": cell(arr(0)),
    },
  },
  {
    match: "[matriks-2026-06]",
    cleanPrompt:
      "Perhatikan matriks garis vertikal 3x3 berikut. Amati hubungan antarkolom dari atas ke bawah, lalu tentukan isi tanda tanya (?)...",
    diagram: {
      type: "matrix",
      rows: [
        [{ type: "lines", count: 1 }, { type: "lines", count: 2 }, { type: "lines", count: 2 }],
        [{ type: "lines", count: 2 }, { type: "lines", count: 3 }, { type: "lines", count: 2 }],
        [{ type: "lines", count: 3 }, { type: "lines", count: 5 }, Q],
      ],
    },
    visualOptions: true,
    optionCaption: "none",
    optionMap: {
      "3 Garis": { type: "lines", count: 3 },
      "4 Garis": { type: "lines", count: 4 },
      "5 Garis": { type: "lines", count: 5 },
      "2 Garis": { type: "lines", count: 2 },
      "6 Garis": { type: "lines", count: 6 },
    },
  },
  {
    match: "[matriks-2026-07]",
    cleanPrompt:
      "Perhatikan matriks superposisi sisi kotak 3x3 berikut (Kolom 1 digabung dengan Kolom 2 menghasilkan Kolom 3). Gambar yang tepat mengisi tanda tanya (?) adalah...",
    diagram: {
      type: "matrix",
      op: "+",
      rows: [
        [{ type: "edges", sides: ["T"] }, { type: "edges", sides: ["B"] }, { type: "edges", sides: ["T", "B"] }],
        [{ type: "edges", sides: ["T", "L"] }, { type: "edges", sides: ["R"] }, { type: "edges", sides: ["T", "L", "R"] }],
        [{ type: "edges", sides: ["B", "L"] }, { type: "edges", sides: ["T", "R"] }, Q],
      ],
    },
    visualOptions: true,
    optionCaption: "none",
    optionMap: {
      "Sisi Atas dan Bawah": { type: "edges", sides: ["T", "B"] },
      "Sisi Kiri dan Kanan": { type: "edges", sides: ["L", "R"] },
      "Sisi Atas, Bawah, dan Kiri": { type: "edges", sides: ["T", "B", "L"] },
      "Empat Sisi Lengkap (Persegi Penuh)": { type: "edges", sides: ["T", "B", "L", "R"] },
      "Sisi Atas, Kiri, dan Kanan": { type: "edges", sides: ["T", "L", "R"] },
    },
  },
  {
    match: "[matriks-2026-08]",
    cleanPrompt:
      "Perhatikan matriks superposisi XOR garis 3x3 berikut: jika garis yang sama muncul di Kolom 1 dan Kolom 2, garis tersebut SALING MENGHILANGKAN di Kolom 3; garis yang berbeda tetap dipertahankan. Gambar pengisi (?) adalah...",
    diagram: {
      type: "matrix",
      op: "&",
      rows: [
        [{ type: "diags", segs: ["/", "-"] }, { type: "diags", segs: ["-", "|"] }, { type: "diags", segs: ["/", "|"] }],
        [{ type: "diags", segs: ["\\", "|"] }, { type: "diags", segs: ["/", "|"] }, { type: "diags", segs: ["/", "\\"] }],
        [{ type: "diags", segs: ["/", "\\", "-"] }, { type: "diags", segs: ["\\", "|"] }, Q],
      ],
    },
    visualOptions: true,
    optionCaption: "none",
    optionMap: {
      "Garis /, -, dan |": { type: "diags", segs: ["/", "-", "|"] },
      "Garis \\ saja": { type: "diags", segs: ["\\"] },
      "Garis /, \\, dan |": { type: "diags", segs: ["/", "\\", "|"] },
      "Garis - dan | saja": { type: "diags", segs: ["-", "|"] },
      "Keempat Garis (/, \\, -, |)": { type: "diags", segs: ["/", "\\", "-", "|"] },
    },
  },
  {
    match: "[matriks-2026-09]",
    cleanPrompt:
      "Perhatikan matriks 3x3 bangun bersarang (luar dan dalam) berikut. Amati aturan terpisah untuk bangun luar dan bangun dalam, lalu pilih gambar yang mengisi tanda tanya (?)...",
    diagram: {
      type: "matrix",
      rows: [
        [
          { type: "nested", outer: ci("gray"), inner: tri(0, "white") },
          { type: "nested", outer: ci("gray"), inner: ci("white") },
          { type: "nested", outer: ci("gray"), inner: sq("white") },
        ],
        [
          { type: "nested", outer: sq("gray"), inner: tri(0, "white") },
          { type: "nested", outer: sq("gray"), inner: ci("white") },
          { type: "nested", outer: sq("gray"), inner: sq("white") },
        ],
        [
          { type: "nested", outer: tri(0, "gray"), inner: tri(0, "white") },
          { type: "nested", outer: tri(0, "gray"), inner: ci("white") },
          Q,
        ],
      ],
    },
    visualOptions: true,
    optionCaption: "none",
    optionMap: {
      "Segitiga berisi Lingkaran": { type: "nested", outer: tri(0, "gray"), inner: ci("white") },
      "Persegi berisi Segitiga": { type: "nested", outer: sq("gray"), inner: tri(0, "white") },
      "Segitiga berisi Persegi": { type: "nested", outer: tri(0, "gray"), inner: sq("white") },
      "Segitiga berisi Segitiga": { type: "nested", outer: tri(0, "gray"), inner: tri(0, "white") },
      "Lingkaran berisi Persegi": { type: "nested", outer: ci("gray"), inner: sq("white") },
    },
  },
  {
    match: "[matriks-2026-10]",
    cleanPrompt:
      "Perhatikan matriks kuadran 3x3 yang memuat dua elemen bergerak berlawanan arah (Lingkaran Hitam dan Segitiga Hijau-Teal). Tentukan konfigurasi kotak yang tepat mengisi tanda tanya (?)...",
    diagram: {
      type: "matrix",
      rows: [
        [
          { type: "quadrant", gridLines: true, tokens: [{ pos: "TL", shape: ci("black", "sm") }, { pos: "TR", shape: tri(0, "blue", "sm") }] },
          { type: "quadrant", gridLines: true, tokens: [{ pos: "TR", shape: ci("black", "sm") }, { pos: "TL", shape: tri(0, "blue", "sm") }] },
          { type: "quadrant", gridLines: true, tokens: [{ pos: "BR", shape: ci("black", "sm") }, { pos: "BL", shape: tri(0, "blue", "sm") }] },
        ],
        [
          { type: "quadrant", gridLines: true, tokens: [{ pos: "TR", shape: ci("black", "sm") }, { pos: "TL", shape: tri(0, "blue", "sm") }] },
          { type: "quadrant", gridLines: true, tokens: [{ pos: "BR", shape: ci("black", "sm") }, { pos: "BL", shape: tri(0, "blue", "sm") }] },
          { type: "quadrant", gridLines: true, tokens: [{ pos: "BL", shape: ci("black", "sm") }, { pos: "BR", shape: tri(0, "blue", "sm") }] },
        ],
        [
          { type: "quadrant", gridLines: true, tokens: [{ pos: "BR", shape: ci("black", "sm") }, { pos: "BL", shape: tri(0, "blue", "sm") }] },
          { type: "quadrant", gridLines: true, tokens: [{ pos: "BL", shape: ci("black", "sm") }, { pos: "BR", shape: tri(0, "blue", "sm") }] },
          Q,
        ],
      ],
    },
    visualOptions: true,
    optionCaption: "none",
    optionMap: {
      "Hitam di Kiri-Atas, Biru di Kiri-Bawah": {
        type: "quadrant",
        gridLines: true,
        tokens: [{ pos: "TL", shape: ci("black", "sm") }, { pos: "BL", shape: tri(0, "blue", "sm") }],
      },
      "Hitam di Kanan-Atas, Biru di Kiri-Atas": {
        type: "quadrant",
        gridLines: true,
        tokens: [{ pos: "TR", shape: ci("black", "sm") }, { pos: "TL", shape: tri(0, "blue", "sm") }],
      },
      "Hitam di Kanan-Bawah, Biru di Kanan-Atas": {
        type: "quadrant",
        gridLines: true,
        tokens: [{ pos: "BR", shape: ci("black", "sm") }, { pos: "TR", shape: tri(0, "blue", "sm") }],
      },
      "Hitam di Kiri-Bawah, Biru di Kanan-Bawah": {
        type: "quadrant",
        gridLines: true,
        tokens: [{ pos: "BL", shape: ci("black", "sm") }, { pos: "BR", shape: tri(0, "blue", "sm") }],
      },
      "Hitam di Kiri-Atas, Biru di Kanan-Atas": {
        type: "quadrant",
        gridLines: true,
        tokens: [{ pos: "TL", shape: ci("black", "sm") }, { pos: "TR", shape: tri(0, "blue", "sm") }],
      },
    },
  },
  {
    match: "[matriks-2026-11]",
    cleanPrompt:
      "Perhatikan matriks 3x3 pita empat lingkaran hitam-putih berikut. Setiap baris mengikuti aturan operasi logika warna antara Kolom 1 dan Kolom 2 untuk menghasilkan Kolom 3. Pita yang tepat mengisi tanda tanya (?) adalah...",
    diagram: {
      type: "matrix",
      op: "&",
      rows: [
        [
          { type: "binCircles", cells: ["B", "W", "B", "W"] },
          { type: "binCircles", cells: ["B", "B", "W", "W"] },
          { type: "binCircles", cells: ["W", "B", "B", "W"] },
        ],
        [
          { type: "binCircles", cells: ["W", "B", "B", "W"] },
          { type: "binCircles", cells: ["B", "B", "W", "B"] },
          { type: "binCircles", cells: ["B", "W", "B", "B"] },
        ],
        [
          { type: "binCircles", cells: ["B", "B", "W", "B"] },
          { type: "binCircles", cells: ["W", "B", "B", "B"] },
          Q,
        ],
      ],
    },
    visualOptions: true,
    optionCaption: "none",
    optionMap: {
      "Putih - Hitam - Putih - Hitam": { type: "binCircles", cells: ["W", "B", "W", "B"] },
      "Hitam - Putih - Hitam - Putih": { type: "binCircles", cells: ["B", "W", "B", "W"] },
      "Hitam - Hitam - Putih - Putih": { type: "binCircles", cells: ["B", "B", "W", "W"] },
      "Putih - Hitam - Hitam - Putih": { type: "binCircles", cells: ["W", "B", "B", "W"] },
      "Hitam - Putih - Putih - Hitam": { type: "binCircles", cells: ["B", "W", "W", "B"] },
    },
  },
  {
    match: "[matriks-2026-12]",
    cleanPrompt:
      "Perhatikan matriks 3x3 tiga-atribut berikut (bentuk bingkai luar, warna panah dalam, dan sudut rotasi panah). Gambar yang paling tepat menggantikan tanda tanya (?) adalah...",
    diagram: {
      type: "matrix",
      rows: [
        [
          { type: "nested", outer: ci("white"), inner: arr(0, "black") },
          { type: "nested", outer: sq("white"), inner: arr(45, "blue") },
          { type: "nested", outer: pent("white"), inner: arr(90, "red") },
        ],
        [
          { type: "nested", outer: sq("white"), inner: arr(90, "red") },
          { type: "nested", outer: pent("white"), inner: arr(135, "black") },
          { type: "nested", outer: ci("white"), inner: arr(180, "blue") },
        ],
        [
          { type: "nested", outer: pent("white"), inner: arr(180, "blue") },
          { type: "nested", outer: ci("white"), inner: arr(225, "red") },
          Q,
        ],
      ],
    },
    visualOptions: true,
    optionCaption: "none",
    optionMap: {
      "Persegi berisi Panah Hitam ke Atas": { type: "nested", outer: sq("white"), inner: arr(0, "black") },
      "Persegi berisi Panah Merah ke Kiri": { type: "nested", outer: sq("white"), inner: arr(270, "red") },
      "Segilima berisi Panah Hitam ke Kiri": { type: "nested", outer: pent("white"), inner: arr(270, "black") },
      "Persegi berisi Panah Hitam ke Kiri": { type: "nested", outer: sq("white"), inner: arr(270, "black") },
      "Persegi berisi Panah Hijau ke Kiri-Atas": { type: "nested", outer: sq("white"), inner: arr(315, "blue") },
    },
  },

  // ============================================================================
  // B. 4 FIGURAL TRYOUT AKBAR 2026 (ANALOGI, SERIAL, 2 MATRIKS 3x3)
  // ============================================================================
  {
    match: "[figural-akbar-01]",
    cleanPrompt:
      "Perhatikan analogi perubahan gambar berikut (Gambar 1 berubah menjadi Gambar 2, terapkan aturan yang sama pada Gambar 3). Gambar yang tepat mengisi tanda tanya (?) adalah...",
    diagram: {
      type: "analogy",
      a: cell(tri(0, "white")),
      b: cell(tri(180, "black")),
      c: cell(arr(90, "white")),
    },
    visualOptions: true,
    optionCaption: "none",
    optionMap: {
      "Panah Putih ke Kiri": cell(arr(270, "white")),
      "Panah Hitam ke Kanan": cell(arr(90, "black")),
      "Panah Hitam ke Kiri": cell(arr(270, "black")),
      "Panah Hitam ke Atas": cell(arr(0, "black")),
      "Panah Hitam ke Bawah": cell(arr(180, "black")),
    },
  },
  {
    match: "[figural-akbar-02]",
    cleanPrompt:
      "Perhatikan deret empat gambar kuadran berikut yang memuat Lingkaran Hitam dan Bintang Merah. Tentukan gambar kelima yang tepat mengisi tanda tanya (?)...",
    diagram: {
      type: "sequence",
      items: [
        { type: "quadrant", gridLines: true, tokens: [{ pos: "TL", shape: ci("black", "sm") }, { pos: "BR", shape: star("red", "sm") }] },
        { type: "quadrant", gridLines: true, tokens: [{ pos: "TR", shape: ci("black", "sm") }, { pos: "TL", shape: star("red", "sm") }] },
        { type: "quadrant", gridLines: true, tokens: [{ pos: "BR", shape: ci("black", "sm") }, { pos: "BR", shape: star("red", "sm") }] },
        { type: "quadrant", gridLines: true, tokens: [{ pos: "BL", shape: ci("black", "sm") }, { pos: "TL", shape: star("red", "sm") }] },
        Q,
      ],
    },
    visualOptions: true,
    optionCaption: "none",
    optionMap: {
      "Hitam Kanan-Atas, Bintang Kanan-Bawah": {
        type: "quadrant",
        gridLines: true,
        tokens: [{ pos: "TR", shape: ci("black", "sm") }, { pos: "BR", shape: star("red", "sm") }],
      },
      "Hitam Kiri-Atas, Bintang Kiri-Atas": {
        type: "quadrant",
        gridLines: true,
        tokens: [{ pos: "TL", shape: ci("black", "sm") }, { pos: "TL", shape: star("red", "sm") }],
      },
      "Hitam Kiri-Bawah, Bintang Kanan-Bawah": {
        type: "quadrant",
        gridLines: true,
        tokens: [{ pos: "BL", shape: ci("black", "sm") }, { pos: "BR", shape: star("red", "sm") }],
      },
      "Hitam Kiri-Atas, Bintang Kanan-Atas": {
        type: "quadrant",
        gridLines: true,
        tokens: [{ pos: "TL", shape: ci("black", "sm") }, { pos: "TR", shape: star("red", "sm") }],
      },
      "Hitam Kiri-Atas, Bintang Kanan-Bawah": {
        type: "quadrant",
        gridLines: true,
        tokens: [{ pos: "TL", shape: ci("black", "sm") }, { pos: "BR", shape: star("red", "sm") }],
      },
    },
  },
  {
    match: "[figural-akbar-03]",
    cleanPrompt:
      "Perhatikan matriks pengurangan titik 3x3 berikut (Kolom 1 dikurangi Kolom 2 menghasilkan Kolom 3). Gambar pengisi tanda tanya (?) adalah...",
    diagram: {
      type: "matrix",
      op: "-",
      rows: [
        [{ type: "dots", count: 6 }, { type: "dots", count: 2 }, { type: "dots", count: 4 }],
        [{ type: "dots", count: 5 }, { type: "dots", count: 3 }, { type: "dots", count: 2 }],
        [{ type: "dots", count: 6 }, { type: "dots", count: 1 }, Q],
      ],
    },
    visualOptions: true,
    optionCaption: "none",
    optionMap: {
      "5 Titik": { type: "dots", count: 5 },
      "4 Titik": { type: "dots", count: 4 },
      "3 Titik": { type: "dots", count: 3 },
      "6 Titik": { type: "dots", count: 6 },
      "2 Titik": { type: "dots", count: 2 },
    },
  },
  {
    match: "[figural-akbar-04]",
    cleanPrompt:
      "Perhatikan matriks superposisi XOR sisi bingkai 3x3 berikut: sisi yang muncul pada Kolom 1 dan Kolom 2 sekaligus akan HILANG di Kolom 3, sedangkan sisi yang hanya muncul di salah satunya tetap dipertahankan. Gambar pengisi (?) adalah...",
    diagram: {
      type: "matrix",
      op: "&",
      rows: [
        [{ type: "edges", sides: ["T", "L"] }, { type: "edges", sides: ["T", "R"] }, { type: "edges", sides: ["L", "R"] }],
        [{ type: "edges", sides: ["T", "B", "L"] }, { type: "edges", sides: ["B", "R"] }, { type: "edges", sides: ["T", "L", "R"] }],
        [{ type: "edges", sides: ["T", "B", "R"] }, { type: "edges", sides: ["T", "L", "R"] }, Q],
      ],
    },
    visualOptions: true,
    optionCaption: "none",
    optionMap: {
      "Sisi Atas dan Kanan": { type: "edges", sides: ["T", "R"] },
      "Sisi Atas dan Bawah": { type: "edges", sides: ["T", "B"] },
      "Sisi Kiri dan Kanan": { type: "edges", sides: ["L", "R"] },
      "Sisi Bawah dan Kiri": { type: "edges", sides: ["B", "L"] },
      "Empat Sisi Lengkap": { type: "edges", sides: ["T", "B", "L", "R"] },
    },
  },

  // ============================================================================
  // C. 12 MATRIKS DERET & POLA BILANGAN TABEL (MINI DRILL TIU 2026)
  // ============================================================================
  {
    match: "[tabel-deret-2026-01]",
    cleanPrompt: "Perhatikan matriks bilangan 3x3 berikut. Bilangan yang tepat menggantikan tanda tanya (?) adalah...",
    diagram: {
      type: "dataTable",
      title: "Matriks Bilangan 3x3",
      headers: ["Baris", "Kolom 1", "Kolom 2", "Kolom 3"],
      rows: [
        ["Baris 1", "7", "9", "16"],
        ["Baris 2", "12", "15", "27"],
        ["Baris 3", "18", "14", "?"],
      ],
    },
  },
  {
    match: "[tabel-deret-2026-02]",
    cleanPrompt: "Perhatikan tabel pola bilangan berikut. Nilai yang tepat mengisi tanda tanya (?) adalah...",
    diagram: {
      type: "dataTable",
      title: "Tabel Pola Bilangan 3x3",
      headers: ["Baris", "Kolom 1", "Kolom 2", "Kolom 3"],
      rows: [
        ["Baris 1", "4", "6", "7"],
        ["Baris 2", "5", "8", "9"],
        ["Baris 3", "20", "48", "?"],
      ],
    },
  },
  {
    match: "[tabel-deret-2026-03]",
    cleanPrompt: "Perhatikan matriks pola bilangan berikut. Bilangan pengisi tanda tanya (?) adalah...",
    diagram: {
      type: "dataTable",
      title: "Matriks Pola Bilangan",
      headers: ["Baris", "Kolom 1", "Kolom 2", "Kolom 3"],
      rows: [
        ["Baris 1", "3", "5", "13"],
        ["Baris 2", "6", "4", "14"],
        ["Baris 3", "9", "7", "?"],
      ],
    },
  },
  {
    match: "[tabel-deret-2026-04]",
    cleanPrompt: "Perhatikan pola bilangan pada tabel berikut. Bilangan yang menggantikan tanda tanya (?) adalah...",
    diagram: {
      type: "dataTable",
      title: "Pola Bilangan Tabel 3x3",
      headers: ["Baris", "Kolom 1", "Kolom 2", "Kolom 3"],
      rows: [
        ["Baris 1", "3", "4", "15"],
        ["Baris 2", "5", "6", "35"],
        ["Baris 3", "7", "5", "?"],
      ],
    },
  },
  {
    match: "[tabel-deret-2026-05]",
    cleanPrompt: "Perhatikan tabel pola bilangan berikut. Angka yang tepat untuk menggantikan (?) adalah...",
    diagram: {
      type: "dataTable",
      title: "Pola Bilangan Vertikal",
      headers: ["Baris", "Kolom 1", "Kolom 2", "Kolom 3"],
      rows: [
        ["Baris 1", "4", "7", "9"],
        ["Baris 2", "6", "5", "8"],
        ["Baris 3", "20", "24", "?"],
      ],
    },
  },
  {
    match: "[tabel-deret-2026-06]",
    cleanPrompt: "Perhatikan matriks deret bertingkat 3x4 berikut. Nilai pengisi (?) adalah...",
    diagram: {
      type: "dataTable",
      title: "Matriks Deret Bertingkat 3x4",
      headers: ["Baris", "C1", "C2", "C3", "C4"],
      rows: [
        ["Baris 1", "3", "6", "11", "18"],
        ["Baris 2", "4", "8", "14", "22"],
        ["Baris 3", "5", "10", "17", "?"],
      ],
    },
  },
  {
    match: "[tabel-deret-2026-07]",
    cleanPrompt: "Perhatikan tabel pola kuadrat berikut. Nilai yang tepat menggantikan (?) adalah...",
    diagram: {
      type: "dataTable",
      title: "Tabel Pola Bilangan Kuadrat",
      headers: ["Baris", "Kolom 1", "Kolom 2", "Kolom 3"],
      rows: [
        ["Baris 1", "5", "7", "18"],
        ["Baris 2", "6", "11", "25"],
        ["Baris 3", "8", "19", "?"],
      ],
    },
  },
  {
    match: "[tabel-deret-2026-08]",
    cleanPrompt:
      "Perhatikan matriks deret geometri berikut dengan tanda tanya di kolom tengah. Bilangan positif yang tepat mengisi (?) adalah...",
    diagram: {
      type: "dataTable",
      title: "Matriks Deret Geometri 3x3",
      headers: ["Baris", "Kolom 1", "Kolom 2", "Kolom 3"],
      rows: [
        ["Baris 1", "4", "6", "9"],
        ["Baris 2", "4", "8", "16"],
        ["Baris 3", "5", "?", "20"],
      ],
    },
  },
  {
    match: "[tabel-deret-2026-09]",
    cleanPrompt: "Perhatikan tabel pola bilangan 4 baris berikut. Nilai yang tepat mengisi (?) adalah...",
    diagram: {
      type: "dataTable",
      title: "Pola Bilangan Tabel 4x3",
      headers: ["Baris", "Kolom 1", "Kolom 2", "Kolom 3"],
      rows: [
        ["Baris 1", "5", "6", "8"],
        ["Baris 2", "4", "7", "9"],
        ["Baris 3", "3", "4", "5"],
        ["Baris 4", "11", "17", "?"],
      ],
    },
  },
  {
    match: "[tabel-deret-2026-10]",
    cleanPrompt: "Perhatikan matriks pola operasi ganda berikut. Bilangan yang tepat menggantikan (?) adalah...",
    diagram: {
      type: "dataTable",
      title: "Matriks Pola Operasi Ganda",
      headers: ["Baris", "Kolom 1", "Kolom 2", "Kolom 3"],
      rows: [
        ["Baris 1", "2", "5", "17"],
        ["Baris 2", "4", "3", "19"],
        ["Baris 3", "6", "7", "?"],
      ],
    },
  },
  {
    match: "[tabel-deret-2026-11]",
    cleanPrompt: "Perhatikan tabel 3x4 dengan tanda tanya di Kolom 2 berikut. Nilai yang tepat mengisi (?) adalah...",
    diagram: {
      type: "dataTable",
      title: "Tabel Pola 4 Kolom",
      headers: ["Baris", "C1", "C2", "C3", "C4"],
      rows: [
        ["Baris 1", "3", "4", "5", "32"],
        ["Baris 2", "6", "3", "4", "30"],
        ["Baris 3", "5", "?", "7", "72"],
      ],
    },
  },
  {
    match: "[tabel-deret-2026-12]",
    cleanPrompt: "Perhatikan matriks deret kuadrat dua-arah berikut. Bilangan yang tepat menggantikan (?) adalah...",
    diagram: {
      type: "dataTable",
      title: "Matriks Deret Kuadrat 3x3",
      headers: ["Baris", "Kolom 1", "Kolom 2", "Kolom 3"],
      rows: [
        ["Baris 1", "2", "6", "15"],
        ["Baris 2", "5", "14", "30"],
        ["Baris 3", "10", "26", "?"],
      ],
    },
  },

  // ============================================================================
  // D. 12 TABEL PERNYATAAN KOMBINASI & OPTIMAL (MINI DRILL TIU 2026)
  // ============================================================================
  {
    match: "[tabel-cerita-2026-01]",
    cleanPrompt:
      "Perhatikan tabel kinerja harian empat loket arsip digital berikut, lalu evaluasi keempat pernyataan di bawahnya:\n(1) Total berkas yang diselesaikan keempat loket adalah 265 berkas.\n(2) Produktivitas per petugas tertinggi dicapai oleh Loket D.\n(3) Produktivitas per petugas Loket A sama dengan Loket C.\n(4) Rata-rata berkas per loket melebihi 70 berkas.\n\nKombinasi pernyataan yang BENAR adalah...",
    diagram: {
      type: "dataTable",
      title: "Kinerja Harian Loket Arsip Digital",
      headers: ["Loket", "Jumlah Petugas", "Berkas Selesai"],
      rows: [
        ["Loket A", "2", "40"],
        ["Loket B", "3", "75"],
        ["Loket C", "3", "60"],
        ["Loket D", "4", "90"],
      ],
    },
  },
  {
    match: "[tabel-cerita-2026-02]",
    cleanPrompt:
      "Panitia diklat memiliki anggaran maksimal Rp500.000 untuk memilih TEPAT 2 paket perlengkapan dari tabel berikut agar total kapasitas peserta yang terlayani MAKSIMAL.\n\nKombinasi 2 paket paling optimal adalah...",
    diagram: {
      type: "dataTable",
      title: "Pilihan Paket Perlengkapan Diklat",
      headers: ["Paket", "Biaya", "Kapasitas"],
      rows: [
        ["Paket P", "Rp200.000", "30 peserta"],
        ["Paket Q", "Rp300.000", "48 peserta"],
        ["Paket R", "Rp250.000", "42 peserta"],
        ["Paket S", "Rp350.000", "60 peserta"],
      ],
      footnote: "Batas anggaran: maks. Rp500.000 • Wajib pilih tepat 2 paket",
    },
  },
  {
    match: "[tabel-cerita-2026-03]",
    cleanPrompt:
      "Berdasarkan tabel kunjungan Perpustakaan Daerah selama empat hari berikut, evaluasi pernyataan di bawah ini:\n(1) Persentase pengunjung pelajar tertinggi terjadi pada hari Rabu dan Kamis.\n(2) Total seluruh pengunjung selama empat hari adalah 500 orang.\n(3) Setiap hari, pengunjung kategori umum selalu lebih banyak daripada pelajar.\n(4) Selisih total pengunjung hari Selasa dan Rabu adalah 40 orang.\n\nKombinasi pernyataan yang BENAR adalah...",
    diagram: {
      type: "dataTable",
      title: "Kunjungan Harian Perpustakaan Daerah",
      headers: ["Hari", "Total", "Pelajar", "Umum"],
      rows: [
        ["Senin", "120", "30", "90"],
        ["Selasa", "150", "60", "90"],
        ["Rabu", "100", "50", "50"],
        ["Kamis", "130", "65", "65"],
      ],
    },
  },
  {
    match: "[tabel-cerita-2026-04]",
    cleanPrompt:
      "Tim inspektorat memiliki batas waktu maksimal 10 jam kerja untuk memilih TEPAT 3 kegiatan pemeriksaan dari tabel berikut guna memperoleh total poin temuan TERTINGGI.\n\nKombinasi 3 kegiatan paling optimal adalah...",
    diagram: {
      type: "dataTable",
      title: "Daftar Kegiatan Pemeriksaan Inspektorat",
      headers: ["Kegiatan", "Durasi", "Poin Temuan"],
      rows: [
        ["K1", "4 jam", "36 poin"],
        ["K2", "3 jam", "28 poin"],
        ["K3", "5 jam", "44 poin"],
        ["K4", "2 jam", "17 poin"],
        ["K5", "4 jam", "33 poin"],
      ],
      footnote: "Batas durasi total: maks. 10 jam • Pilih tepat 3 kegiatan",
    },
  },
  {
    match: "[tabel-cerita-2026-05]",
    cleanPrompt:
      "Panitia pengadaan server menetapkan 4 syarat wajib tender: Harga <= Rp90 juta, Garansi >= 3 tahun, Uptime >= 99,5%, dan Waktu kirim <= 10 hari. Berdasarkan tabel 4 vendor berikut, evaluasi pernyataan ini:\n(1) Hanya Vendor A dan Vendor D yang lolos seluruh syarat tender.\n(2) Di antara vendor yang lolos tender, Vendor D memiliki waktu kirim tercepat.\n(3) Selisih harga antara Vendor B dan Vendor C adalah Rp23 juta.\n(4) Vendor C memenuhi minimal tiga dari empat syarat tender.\n\nKombinasi pernyataan yang BENAR adalah...",
    diagram: {
      type: "dataTable",
      title: "Evaluasi Penawaran Vendor Server",
      headers: ["Vendor", "Harga", "Garansi", "Uptime", "Kirim"],
      rows: [
        ["Vendor A", "Rp80 jt", "3 thn", "99,5%", "10 hari"],
        ["Vendor B", "Rp95 jt", "5 thn", "99,9%", "7 hari"],
        ["Vendor C", "Rp72 jt", "2 thn", "99,2%", "14 hari"],
        ["Vendor D", "Rp88 jt", "4 thn", "99,8%", "6 hari"],
      ],
    },
  },
  {
    match: "[tabel-cerita-2026-06]",
    cleanPrompt:
      "BPBD harus menyewa kombinasi armada angkut dari tabel berikut untuk mengirim minimal 25 ton logistik bencana dalam sekali angkut (tiap armada hanya tersedia 1 unit) dengan TOTAL BIAYA PALING RENDAH.\n\nKombinasi armada paling hemat adalah...",
    diagram: {
      type: "dataTable",
      title: "Kapasitas & Tarif Armada Logistik BPBD",
      headers: ["Armada", "Kapasitas", "Biaya Sewa"],
      rows: [
        ["Armada 1", "10 ton", "Rp4,5 juta"],
        ["Armada 2", "12 ton", "Rp5,2 juta"],
        ["Armada 3", "15 ton", "Rp6,4 juta"],
        ["Armada 4", "8 ton", "Rp3,6 juta"],
      ],
      footnote: "Target beban wajib angkut: minimal 25 ton",
    },
  },
  {
    match: "[tabel-cerita-2026-07]",
    cleanPrompt:
      "Perhatikan tabel Pagu dan Realisasi Anggaran empat bidang (dalam miliar rupiah) berikut, lalu uji keempat pernyataan ini:\n(1) Persentase serapan keseluruhan keempat bidang tepat 85%.\n(2) Sisa anggaran terbesar dalam rupiah terjadi pada Bidang Kesehatan.\n(3) Tepat dua bidang memiliki persentase serapan di atas persentase serapan keseluruhan.\n(4) Total sisa anggaran keempat bidang sama persis dengan pagu Bidang Digital.\n\nKombinasi pernyataan yang BENAR adalah...",
    diagram: {
      type: "dataTable",
      title: "Pagu & Realisasi Anggaran (Miliar Rupiah)",
      headers: ["Bidang", "Pagu (Rp M)", "Realisasi (Rp M)"],
      rows: [
        ["Pendidikan", "40", "36"],
        ["Kesehatan", "50", "42"],
        ["Infrastruktur", "80", "64"],
        ["Digital", "30", "28"],
      ],
    },
  },
  {
    match: "[tabel-cerita-2026-08]",
    cleanPrompt:
      "Sebuah unit kerja memiliki anggaran maksimal Rp12 juta untuk memilih paket modul pelatihan dari tabel berikut. Syarat wajib: harus memuat MINIMAL 1 modul kategori Teknis DAN MINIMAL 1 modul kategori Manajerial. Kombinasi modul yang menghasilkan total Indeks Kompetensi TERTINGGI adalah...",
    diagram: {
      type: "dataTable",
      title: "Katalog Modul Pelatihan Pegawai",
      headers: ["Modul", "Kategori", "Biaya", "Indeks"],
      rows: [
        ["M1", "Teknis", "Rp5 jt", "42"],
        ["M2", "Teknis", "Rp4 jt", "33"],
        ["M3", "Teknis", "Rp7 jt", "60"],
        ["M4", "Manajerial", "Rp3 jt", "26"],
        ["M5", "Manajerial", "Rp5 jt", "45"],
      ],
      footnote: "Batas anggaran: <= Rp12 jt • Wajib min. 1 Teknis & 1 Manajerial",
    },
  },
  {
    match: "[tabel-cerita-2026-09]",
    cleanPrompt:
      "Tabel berikut memuat skor SKD dan SKB (skala 0-100) lima pelamar CPNS dengan bobot integrasi resmi SKD 40% dan SKB 60%. Evaluasi pernyataan berikut:\n(1) Nilai akhir tertinggi diraih oleh Vina.\n(2) Nilai akhir Sinta sama persis dengan nilai akhir Wira.\n(3) Pelamar dengan skor SKD tertinggi menempati peringkat terakhir nilai akhir.\n(4) Selisih nilai akhir Raka dan Tono adalah 2,0 poin.\n\nKombinasi pernyataan yang BENAR adalah...",
    diagram: {
      type: "dataTable",
      title: "Skor Integrasi SKD (40%) & SKB (60%)",
      headers: ["Pelamar", "SKD (40%)", "SKB (60%)"],
      rows: [
        ["Raka", "80", "75"],
        ["Sinta", "75", "80"],
        ["Tono", "85", "70"],
        ["Vina", "70", "85"],
        ["Wira", "78", "78"],
      ],
    },
  },
  {
    match: "[tabel-cerita-2026-10]",
    cleanPrompt:
      "Pemerintah daerah akan memilih TEPAT 3 proyek dari tabel berikut dengan tiga kendala ketat: (a) Total biaya <= Rp100 juta, (b) Total durasi <= 8 minggu, dan (c) Proyek P1 dan P2 TIDAK boleh dipilih bersamaan karena memakai lokasi yang sama.\n\nKombinasi 3 proyek valid dengan total penerima manfaat TERBESAR adalah...",
    diagram: {
      type: "dataTable",
      title: "Daftar Usulan Proyek Daerah",
      headers: ["Proyek", "Biaya", "Durasi", "Manfaat"],
      rows: [
        ["P1", "Rp40 jt", "3 mgg", "520 warga"],
        ["P2", "Rp35 jt", "2 mgg", "470 warga"],
        ["P3", "Rp30 jt", "3 mgg", "410 warga"],
        ["P4", "Rp25 jt", "2 mgg", "340 warga"],
        ["P5", "Rp45 jt", "4 mgg", "560 warga"],
      ],
      footnote: "Kendala: pilih 3 proyek, <= Rp100 jt, <= 8 mgg, P1 & P2 tidak boleh bersama",
    },
  },
  {
    match: "[tabel-cerita-2026-11]",
    cleanPrompt:
      "Perhatikan tabel kinerja penyelesaian berkas empat unit layanan publik berikut, lalu evaluasi keempat pernyataan ini:\n(1) Persentase penyelesaian total (tepat waktu + terlambat terhadap target) tertinggi diraih Unit Delta.\n(2) Persentase berkas tepat waktu terhadap target pada Unit Alpha dan Unit Gamma adalah sama.\n(3) Jika dihitung hanya dari berkas yang telah selesai, Unit Beta mencatat rasio tepat waktu tertinggi (>93%).\n(4) Total berkas belum selesai di keempat unit kurang dari 8% dari total target seluruh unit.\n\nKombinasi pernyataan yang BENAR adalah...",
    diagram: {
      type: "dataTable",
      title: "Capaian Penyelesaian Berkas Layanan Publik",
      headers: ["Unit", "Target", "Tepat Waktu", "Terlambat", "Belum"],
      rows: [
        ["Alpha", "200", "160", "24", "16"],
        ["Beta", "150", "126", "9", "15"],
        ["Gamma", "250", "200", "30", "20"],
        ["Delta", "100", "82", "12", "6"],
      ],
    },
  },
  {
    match: "[tabel-cerita-2026-12]",
    cleanPrompt:
      "Panitia ujian harus menyewa kombinasi ruangan dari tabel berikut untuk menampung minimal 240 peserta (tiap ruangan tersedia 1 unit). Aturan tambahan: Ruang Aula dan Ruang Seminar TIDAK boleh dipakai bersamaan, dan setiap ruangan yang disewa dikenakan biaya kebersihan tambahan Rp200.000 per ruangan.\n\nKombinasi ruangan valid dengan TOTAL BIAYA PALING RENDAH adalah...",
    diagram: {
      type: "dataTable",
      title: "Daftar Sewa Ruangan Ujian (Tambahan Rp200rb/ruang)",
      headers: ["Ruangan", "Kapasitas", "Sewa Dasar"],
      rows: [
        ["Aula", "150 org", "Rp4.000.000"],
        ["Seminar", "120 org", "Rp3.100.000"],
        ["Kelas A", "90 org", "Rp2.200.000"],
        ["Kelas B", "80 org", "Rp1.900.000"],
        ["Kelas C", "70 org", "Rp1.700.000"],
      ],
      footnote: "Target >= 240 org • Aula & Seminar eksklusif • +Rp200rb/ruang",
    },
  },

  // ============================================================================
  // E. 7 TABEL DATA TRYOUT AKBAR SKD 2026 (3 MATRIKS DERET + 4 TABEL PERNYATAAN)
  // ============================================================================
  {
    match: "[tabel-akbar-01]",
    cleanPrompt: "Perhatikan matriks pola bilangan 3x3 berikut. Bilangan yang tepat menggantikan tanda tanya (?) adalah...",
    diagram: {
      type: "dataTable",
      title: "Matriks Pola Bilangan 3x3",
      headers: ["Baris", "Kolom 1", "Kolom 2", "Kolom 3"],
      rows: [
        ["Baris 1", "2", "5", "21"],
        ["Baris 2", "4", "6", "30"],
        ["Baris 3", "7", "4", "?"],
      ],
    },
  },
  {
    match: "[tabel-akbar-02]",
    cleanPrompt: "Perhatikan tabel pola bilangan berikut. Nilai pengisi tanda tanya (?) adalah...",
    diagram: {
      type: "dataTable",
      title: "Tabel Pola Bilangan Kuadrat Kolom",
      headers: ["Baris", "Kolom 1", "Kolom 2", "Kolom 3"],
      rows: [
        ["Baris 1", "3", "5", "7"],
        ["Baris 2", "8", "11", "14"],
        ["Baris 3", "17", "36", "?"],
      ],
    },
  },
  {
    match: "[tabel-akbar-03]",
    cleanPrompt: "Perhatikan matriks pola 3x4 dengan tanda tanya di Kolom 3 berikut. Nilai yang tepat mengisi (?) adalah...",
    diagram: {
      type: "dataTable",
      title: "Matriks Pola Bilangan 3x4",
      headers: ["Baris", "C1", "C2", "C3", "C4"],
      rows: [
        ["Baris 1", "4", "7", "3", "19"],
        ["Baris 2", "6", "5", "4", "29"],
        ["Baris 3", "8", "9", "?", "49"],
      ],
    },
  },
  {
    match: "[tabel-akbar-04]",
    cleanPrompt:
      "Perhatikan tabel hasil SKD empat peserta berikut (Ambang batas umum: TWK 65, TIU 80, TKP 166; tie-breaker BKN: Lulus PG -> Total -> TKP -> TIU -> TWK). Evaluasi keempat pernyataan:\n(1) Tepat tiga peserta lulus seluruh nilai ambang batas SKD.\n(2) Berdasarkan aturan pemeringkatan BKN, peringkat pertama diraih oleh Ciko.\n(3) Peserta dengan skor TKP tertinggi menempati peringkat pertama.\n(4) Rata-rata skor TIU keempat peserta melebihi 105.\n\nKombinasi pernyataan yang BENAR adalah...",
    diagram: {
      type: "dataTable",
      title: "Hasil Simulasi SKD CPNS 2026 (PG: 65 / 80 / 166)",
      headers: ["Peserta", "TWK", "TIU", "TKP"],
      rows: [
        ["Adi", "85", "110", "185"],
        ["Bela", "95", "75", "195"],
        ["Ciko", "70", "120", "190"],
        ["Dina", "90", "105", "175"],
      ],
    },
  },
  {
    match: "[tabel-akbar-05]",
    cleanPrompt:
      "Panitia seminar nasional harus mengundang TEPAT 2 narasumber dari tabel berikut dengan batas total durasi <= 6 jam DAN batas total honorarium <= Rp7,0 juta agar total Indeks Kepuasan MAKSIMAL.\n\nKombinasi 2 narasumber paling optimal adalah...",
    diagram: {
      type: "dataTable",
      title: "Daftar Kandidat Narasumber Seminar Nasional",
      headers: ["Narasumber", "Durasi", "Honor", "Indeks"],
      rows: [
        ["N1", "3 jam", "Rp3,5 jt", "86"],
        ["N2", "4 jam", "Rp4,0 jt", "94"],
        ["N3", "2 jam", "Rp2,5 jt", "74"],
        ["N4", "3 jam", "Rp3,8 jt", "90"],
        ["N5", "4 jam", "Rp3,2 jt", "84"],
      ],
      footnote: "Kendala: pilih tepat 2 narasumber • <= 6 jam • <= Rp7,0 jt",
    },
  },
  {
    match: "[tabel-akbar-06]",
    cleanPrompt:
      "Perhatikan tabel Omzet dan Biaya Operasional 4 unit usaha BUMDes (dalam juta rupiah) berikut (Laba = Omzet - Biaya; Margin = Laba / Omzet). Evaluasi keempat pernyataan:\n(1) Laba bersih dalam rupiah tertinggi diperoleh Unit Wisata.\n(2) Margin laba tertinggi dicapai oleh Unit Kuliner.\n(3) Margin laba Unit Wisata sama dengan margin laba Unit Jasa.\n(4) Total laba bersih keempat unit melampaui 30% dari total omzet gabungan.\n\nKombinasi pernyataan yang BENAR adalah...",
    diagram: {
      type: "dataTable",
      title: "Kinerja Keuangan Unit Usaha BUMDes (Juta Rupiah)",
      headers: ["Unit Usaha", "Omzet (Rp jt)", "Biaya (Rp jt)"],
      rows: [
        ["Tani", "120", "90"],
        ["Wisata", "150", "105"],
        ["Kuliner", "80", "52"],
        ["Jasa", "50", "35"],
      ],
    },
  },
  {
    match: "[tabel-akbar-07]",
    cleanPrompt:
      "Laboratorium lingkungan ingin membeli kombinasi perangkat dari tabel berikut dengan 3 syarat: (a) Total harga <= Rp20 juta, (b) Total daya listrik <= 1.500 watt, dan (c) Wajib memuat minimal 1 perangkat kategori Analisis (A1 atau A2).\n\nKombinasi valid dengan total Skor Uji TERTINGGI adalah...",
    diagram: {
      type: "dataTable",
      title: "Katalog Perangkat Laboratorium Lingkungan",
      headers: ["Alat", "Kategori", "Harga", "Daya", "Skor Uji"],
      rows: [
        ["A1", "Analisis", "Rp8 jt", "600 W", "52"],
        ["A2", "Analisis", "Rp11 jt", "700 W", "68"],
        ["A3", "Pendukung", "Rp6 jt", "400 W", "38"],
        ["A4", "Pendukung", "Rp5 jt", "500 W", "35"],
        ["A5", "Pendukung", "Rp7 jt", "300 W", "44"],
      ],
      footnote: "Batas: <= Rp20 jt, <= 1.500 W, minimal 1 alat Analisis",
    },
  },
];
