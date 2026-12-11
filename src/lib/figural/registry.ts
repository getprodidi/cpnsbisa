import { CellSpec, QuestionVisualEntry, QuadrantPos, ShapeFill, ShapeKind, ShapeSpec } from "./types";
import {
  detectCompareTableVisual,
  detectSeriesTilesVisual,
  TIU_DATA_AND_NUMERIC_VISUALS,
} from "./data-visuals";
import { SKD2026_VISUALS } from "./skd2026-visuals";
import { SKD2026_HOTS_VISUALS } from "./skd2026-hots-visuals";
import { SKD2026_HOTS_SERI2_VISUALS } from "./skd2026-hots-seri2-visuals";
import { SKD2026_HOTS_SERI3_VISUALS } from "./skd2026-hots-seri3-visuals";

// Compact helper constructors for crystal-clear visual definitions
const sh = (kind: ShapeKind, fill: ShapeFill = "black", rot?: number, size?: "xs" | "sm" | "md" | "lg", text?: string): ShapeSpec => ({
  kind,
  fill,
  rot,
  size,
  text,
});
const cell = (shape: ShapeSpec): CellSpec => ({ type: "shape", shape });
const Q: CellSpec = { type: "qmark" };

// Arrow helper (0=Up, 45=NE, 90=Right, 135=SE, 180=Down, 225=SW, 270=Left, 315=NW)
const arr = (rot: number, fill: ShapeFill = "black", size?: "xs" | "sm" | "md" | "lg"): ShapeSpec => sh("arrow", fill, rot, size);
const tri = (rot = 0, fill: ShapeFill = "black", size?: "xs" | "sm" | "md" | "lg"): ShapeSpec => sh("tri", fill, rot, size);
const sq = (fill: ShapeFill = "black", size?: "xs" | "sm" | "md" | "lg"): ShapeSpec => sh("square", fill, 0, size);
const ci = (fill: ShapeFill = "black", size?: "xs" | "sm" | "md" | "lg"): ShapeSpec => sh("circle", fill, 0, size);
const dm = (fill: ShapeFill = "black", size?: "xs" | "sm" | "md" | "lg"): ShapeSpec => sh("diamond", fill, 0, size);
const st = (fill: ShapeFill = "black", size?: "xs" | "sm" | "md" | "lg"): ShapeSpec => sh("star", fill, 0, size);
const ltr = (t: string): ShapeSpec => sh("letter", "black", 0, "md", t);

const SYMBOL_MAP: Record<string, ShapeSpec> = {
  "●": ci("black"),
  "○": ci("white"),
  "■": sq("black"),
  "□": sq("white"),
  "▲": tri(0, "black"),
  "△": tri(0, "white"),
  "▼": tri(180, "black"),
  "▽": tri(180, "white"),
  "▶": tri(90, "black"),
  "▷": tri(90, "white"),
  "◀": tri(270, "black"),
  "◁": tri(270, "white"),
  "◆": dm("black"),
  "◇": dm("white"),
  "★": st("black"),
  "↑": arr(0),
  "↗": arr(45),
  "→": arr(90),
  "↘": arr(135),
  "↓": arr(180),
  "↙": arr(225),
  "←": arr(270),
  "↖": arr(315),
};

const QUAD_TEXT_MAP: Record<string, QuadrantPos> = {
  "kiri-atas": "TL",
  "kanan-atas": "TR",
  "kanan-bawah": "BR",
  "kiri-bawah": "BL",
  "tengah-atas": "TC",
  "tengah-bawah": "BC",
  "kiri-tengah": "LC",
  "kanan-tengah": "RC",
  "tengah persegi": "C",
  "tengah kotak": "C",
};

const POLY_OPTION_MAP: Record<string, ShapeSpec> = {
  segitiga: sh("tri", "white"),
  persegi: sh("square", "white"),
  segiempat: sh("square", "white"),
  "persegi panjang": sh("rect", "white"),
  "belah ketupat": sh("rhombus", "white"),
  trapesium: sh("trapezoid", "white"),
  "trapesium sama kaki": sh("trapezoid", "white"),
  "layang-layang": sh("kite", "white"),
  "jajar genjang": sh("parallelogram", "white"),
  lingkaran: sh("circle", "white"),
  segilima: sh("pent", "white"),
  segienam: sh("hex", "white"),
  segitujuh: sh("hept", "white"),
  segidelapan: sh("oct", "white"),
  segisepuluh: sh("dec", "white"),
  kubus: sh("cube3d", "white"),
  balok: sh("cuboid3d", "white"),
  tabung: sh("cylinder", "white"),
  kerucut: sh("cone", "white"),
  "kerucut tegak": sh("cone", "white"),
  bola: sh("sphere", "white"),
  prisma: sh("prism3", "white"),
  "prisma segitiga": sh("prism3", "white"),
  limas: sh("pyramid4", "white"),
  "limas segiempat": sh("pyramid4", "white"),
  "limas segitiga": sh("pyramid3", "white"),
};

/**
 * Complete registry covering all 110 TIU Figural questions across CPNSbisa!
 * Matched deterministically by unique lowercase phrase in question.content.
 */
export const FIGURAL_REGISTRY: QuestionVisualEntry[] = [
  // ================ A. 10 FIGURAL IN mini-drill-tiu-beragam-100 ================
  {
    match: "pola rotasi panah searah jarum jam sebesar 90 derajat setiap langkah",
    cleanPrompt: "Perhatikan pola rotasi panah searah jarum jam sebesar 90 derajat setiap langkah berikut. Simbol berikutnya yang tepat adalah...",
    diagram: { type: "sequence", items: [cell(tri(0)), cell(tri(90)), cell(tri(180)), cell(tri(270)), Q] },
    visualOptions: true,
    optionCaption: "none",
  },
  {
    match: "bangun luar berisi bangun yang sama tetapi berlawanan warna",
    diagram: { type: "none" },
    visualOptions: true,
    optionCaption: "none",
    optionMap: {
      "■ dan □": { type: "nested", outer: sq("black"), inner: sq("white") },
      "● dan ○": { type: "nested", outer: ci("black"), inner: ci("white") },
      "▲ dan △": { type: "nested", outer: tri(0, "black"), inner: tri(0, "white") },
      "■ dan ○": { type: "nested", outer: sq("black"), inner: ci("white") },
      "◆ dan ◇": { type: "nested", outer: dm("black"), inner: dm("white") },
    },
  },
  {
    match: "perhatikan matriks simbol 3x3 berikut (setiap baris memuat tepat satu ●",
    cleanPrompt: "Perhatikan matriks simbol 3×3 berikut (setiap baris dan kolom memuat tepat satu lingkaran, satu persegi, dan satu segitiga). Simbol yang tepat mengisi tanda tanya (?) adalah...",
    diagram: {
      type: "matrix",
      rows: [
        [cell(ci()), cell(sq()), cell(tri())],
        [cell(sq()), cell(tri()), cell(ci())],
        [cell(tri()), cell(ci()), Q],
      ],
    },
    visualOptions: true,
    optionCaption: "none",
  },
  {
    match: "perhatikan analogi bangun datar berdasarkan jumlah sisinya",
    cleanPrompt: "Perhatikan analogi bangun datar berdasarkan jumlah sisinya berikut. Bangun yang tepat mengisi tanda tanya (?) adalah...",
    diagram: {
      type: "analogy",
      a: cell(sh("tri", "white")),
      b: cell(sh("square", "white")),
      c: cell(sh("pent", "white")),
    },
    visualOptions: true,
    optionCaption: "always",
  },
  {
    match: "perhatikan barisan pola simbol berikut:\n[ ● ] ->",
    cleanPrompt: "Perhatikan barisan pola lingkaran berikut. Pola kelima yang tepat mengisi tanda tanya (?) adalah...",
    diagram: {
      type: "sequence",
      items: [
        { type: "binCircles", cells: ["B"] },
        { type: "binCircles", cells: ["B", "W"] },
        { type: "binCircles", cells: ["B", "W", "B"] },
        { type: "binCircles", cells: ["B", "W", "B", "W"] },
        Q,
      ],
    },
    visualOptions: true,
    optionCaption: "none",
  },
  {
    match: "sebuah jaring-jaring kubus berbentuk huruf 't' memiliki 4 persegi",
    diagram: {
      type: "cubeNet",
      cells: [
        { c: 0, r: 0, label: "5" },
        { c: 1, r: 0, label: "1", highlight: true },
        { c: 2, r: 0, label: "6" },
        { c: 1, r: 1, label: "2" },
        { c: 1, r: 2, label: "3" },
        { c: 1, r: 3, label: "4" },
      ],
    },
  },
  {
    match: "jika susunan simbol [ ◀  ■  ●  ▶ ] dicerminkan terhadap cermin datar vertikal",
    cleanPrompt: "Jika susunan simbol di sebelah kiri dicerminkan terhadap garis cermin vertikal (biru), hasil bayangan yang tepat adalah...",
    diagram: { type: "mirror", axis: "vertical", items: [tri(270), sq(), ci(), tri(90)] },
    visualOptions: true,
    optionCaption: "none",
  },
  {
    match: "sebuah titik hitam berada di sudut kiri-atas sebuah persegi. titik tersebut berpindah 1 sudut searah jarum jam",
    cleanPrompt: "Sebuah titik hitam berpindah 1 sudut searah jarum jam pada setiap langkah. Di sudut manakah titik tersebut berada pada Langkah ke-6?",
    diagram: {
      type: "sequence",
      labels: ["Langkah 1", "Langkah 2", "Langkah 3", "Langkah 6?"],
      items: [
        { type: "quadrant", gridLines: true, tokens: [{ pos: "TL", shape: ci() }] },
        { type: "quadrant", gridLines: true, tokens: [{ pos: "TR", shape: ci() }] },
        { type: "quadrant", gridLines: true, tokens: [{ pos: "BR", shape: ci() }] },
        Q,
      ],
    },
    visualOptions: true,
    optionCaption: "always",
  },
  {
    match: "di antara lima huruf kapital berikut: a, h, m, t, dan f",
    diagram: { type: "none" },
    visualOptions: true,
    optionCaption: "none",
  },
  {
    match: "sebuah kubus besar berukuran 3 x 3 x 3 tersusun dari 27 kubus satuan kecil, lalu seluruh permukaan luarnya dicat biru",
    diagram: { type: "cube3dGrid", nx: 3, ny: 3, nz: 3, paintColor: "#5EEAD4" },
  },

  // ================ B. 30 ORIGINAL IN mini-drill-tiu-figural-30 (#1 - #30) ================
  {
    match: "deret arah panah berikut yang diputar 90 derajat searah jarum jam di setiap langkah",
    cleanPrompt: "Perhatikan deret panah yang diputar 90° searah jarum jam di setiap langkah berikut. Arah panah pada langkah ke-7 adalah...",
    diagram: {
      type: "sequence",
      labels: ["1", "2", "3", "4", "Ke-7?"],
      items: [cell(arr(0)), cell(arr(90)), cell(arr(180)), cell(arr(270)), Q],
    },
    visualOptions: true,
    optionCaption: "none",
  },
  {
    match: "jarum kompas mula-mula menunjuk ke arah utara (↑). jarum tersebut diputar 45 derajat berlawanan",
    diagram: { type: "compass", startDeg: 0, rotDeg: 45, dir: "CCW", steps: 3 },
    visualOptions: true,
    optionCaption: "always",
  },
  {
    match: "dalam sebuah persegi 4 sudut, titik ● bergerak 1 sudut searah jarum jam",
    cleanPrompt: "Pada persegi 4 sudut, titik ● bergerak 1 sudut searah jarum jam tiap langkah, sedangkan ▲ bergerak 1 sudut berlawanan jarum jam tiap langkah. Pada Langkah ke-2, posisi kedua titik adalah...",
    diagram: {
      type: "sequence",
      labels: ["Awal (0)", "Langkah 1", "Langkah 2?"],
      items: [
        { type: "quadrant", gridLines: true, tokens: [{ pos: "TL", shape: ci() }, { pos: "BR", shape: tri() }] },
        { type: "quadrant", gridLines: true, tokens: [{ pos: "TR", shape: ci() }, { pos: "TR", shape: tri(0, "blue") }] },
        Q,
      ],
    },
    visualOptions: true,
    optionCaption: "always",
    optionMap: {
      "● di Kanan-Bawah dan ▲ di Kiri-Atas": { type: "quadrant", gridLines: true, tokens: [{ pos: "BR", shape: ci() }, { pos: "TL", shape: tri() }] },
      "● di Kiri-Bawah dan ▲ di Kanan-Atas": { type: "quadrant", gridLines: true, tokens: [{ pos: "BL", shape: ci() }, { pos: "TR", shape: tri() }] },
      "● dan ▲ bertemu di Kanan-Atas": { type: "quadrant", gridLines: true, tokens: [{ pos: "TR", shape: ci() }, { pos: "TR", shape: tri(0, "blue", "xs") }] },
      "● di Kiri-Atas dan ▲ di Kanan-Bawah": { type: "quadrant", gridLines: true, tokens: [{ pos: "TL", shape: ci() }, { pos: "BR", shape: tri() }] },
      "● di Kanan-Atas dan ▲ di Kiri-Bawah": { type: "quadrant", gridLines: true, tokens: [{ pos: "TR", shape: ci() }, { pos: "BL", shape: tri() }] },
    },
  },
  {
    match: "sebuah segitiga sama sisi menunjuk ke atas (▲). jika segitiga tersebut diputar 180 derajat",
    diagram: { type: "singleBox", content: cell(tri(0)), rotHint: { deg: 180, dir: "CW" } },
    visualOptions: true,
    optionCaption: "none",
  },
  {
    match: "huruf kapital 'l' diputar 270 derajat searah jarum jam",
    diagram: { type: "singleBox", content: cell(ltr("L")), rotHint: { deg: 270, dir: "CW" } },
  },
  {
    match: "pada papan 3x3 (baris 1 sampai 3 dari atas, kolom a sampai c dari kiri), pion berada di petak b2",
    diagram: {
      type: "grid",
      cols: 3,
      rows: 3,
      colLabels: ["A", "B", "C"],
      rowLabels: ["1", "2", "3"],
      cells: [{ c: 1, r: 1, highlight: true, content: cell(ci("blue", "sm")) }],
    },
  },
  {
    match: "jika susunan simbol [ ▲  →  ○  ■ ] dicerminkan terhadap cermin datar vertikal",
    cleanPrompt: "Jika susunan simbol di sebelah kiri dicerminkan terhadap garis cermin vertikal (biru), urutan bayangan yang tepat adalah...",
    diagram: { type: "mirror", axis: "vertical", items: [tri(), arr(90), ci("white"), sq()] },
    visualOptions: true,
    optionCaption: "none",
  },
  {
    match: "susunan simbol [ ▲  ↗  ●  ↓ ] dicerminkan terhadap cermin datar horizontal",
    cleanPrompt: "Susunan simbol di atas dicerminkan terhadap cermin datar horizontal (seperti permukaan air) di bawahnya. Hasil bayangan yang tepat adalah...",
    diagram: { type: "mirror", axis: "horizontal", items: [tri(), arr(45), ci(), arr(180)] },
    visualOptions: true,
    optionCaption: "none",
  },
  {
    match: "selembar kertas persegi dilipat tepat dua kali: pertama dilipat vertikal dari kanan ke kiri",
    diagram: { type: "paperFold", folds: ["V", "H"], punch: "center" },
  },
  {
    match: "guntingan kecil berbentuk seperempat lingkaran dibuat tepat pada sudut yang merupakan titik pusat lipatan",
    diagram: { type: "paperFold", folds: ["V", "H"], punch: "corner" },
  },
  {
    match: "berapakah jumlah sumbu simetri lipat pada sebuah bangun segienam beraturan",
    diagram: { type: "singleBox", content: cell(sh("hex", "white")), caption: "Segienam Beraturan" },
  },
  {
    match: "manakah kelompok huruf kapital berikut yang seluruhnya memiliki baik sumbu simetri vertikal maupun sumbu simetri horizontal",
    diagram: { type: "none" },
    visualOptions: true,
    optionCaption: "none",
    optionMap: {
      "A, H, M, O": { type: "row", items: [ltr("A"), ltr("H"), ltr("M"), ltr("O")] },
      "B, C, D, E": { type: "row", items: [ltr("B"), ltr("C"), ltr("D"), ltr("E")] },
      "H, I, O, X": { type: "row", items: [ltr("H"), ltr("I"), ltr("O"), ltr("X")] },
      "N, O, S, Z": { type: "row", items: [ltr("N"), ltr("O"), ltr("S"), ltr("Z")] },
      "H, T, U, V": { type: "row", items: [ltr("H"), ltr("T"), ltr("U"), ltr("V")] },
    },
  },
  {
    match: "kubus besar berukuran 3 x 3 x 3 tersusun dari 27 kubus satuan kecil. seluruh permukaan luar kubus besar dicat merah",
    diagram: { type: "cube3dGrid", nx: 3, ny: 3, nz: 3, paintColor: "#F87171" },
  },
  {
    match: "kubus besar berukuran 4 x 4 x 4 tersusun dari 64 kubus satuan kecil dan seluruh permukaan luarnya dicat hijau",
    diagram: { type: "cube3dGrid", nx: 4, ny: 4, nz: 4, paintColor: "#4ADE80" },
  },
  {
    match: "dadu standar diletakkan di meja dengan sisi 6 di atas dan sisi 2 menghadap ke depan",
    diagram: { type: "dice", top: 6, front: 2, rolls: ["FRONT"] },
    visualOptions: true,
    optionCaption: "always",
    optionMap: {
      "1": { type: "diceFace", value: 1 },
      "2": { type: "diceFace", value: 2 },
      "3": { type: "diceFace", value: 3 },
      "4": { type: "diceFace", value: 4 },
      "5": { type: "diceFace", value: 5 },
    },
  },
  {
    match: "perhatikan jaring-jaring kubus model tangga berikut",
    cleanPrompt: "Perhatikan jaring-jaring kubus model tangga berikut. Jika dilipat menjadi kubus tertutup, sisi B akan berhadapan tepat dengan sisi...",
    diagram: {
      type: "cubeNet",
      cells: [
        { c: 0, r: 0, label: "A" },
        { c: 1, r: 0, label: "B", highlight: true },
        { c: 1, r: 1, label: "C" },
        { c: 2, r: 1, label: "D" },
        { c: 2, r: 2, label: "E" },
        { c: 3, r: 2, label: "F" },
      ],
    },
  },
  {
    match: "prisma tegak beralas segilima (prisma segilima)",
    diagram: { type: "singleBox", content: cell(sh("prism5", "white")), caption: "Prisma Segilima" },
  },
  {
    match: "menara kubus disusun dalam 3 tingkat seperti piramida tangga",
    diagram: { type: "pyramidSteps", levels: 3 },
  },
  {
    match: "perhatikan matriks jumlah titik pada setiap sel berikut",
    cleanPrompt: "Perhatikan matriks jumlah titik pada setiap sel berikut (Kolom 3 adalah hasil penjumlahan titik Kolom 1 dan Kolom 2). Banyak titik yang tepat mengisi tanda tanya (?) adalah...",
    diagram: {
      type: "matrix",
      op: "+",
      rows: [
        [{ type: "dots", count: 1 }, { type: "dots", count: 2 }, { type: "dots", count: 3 }],
        [{ type: "dots", count: 2 }, { type: "dots", count: 3 }, { type: "dots", count: 5 }],
        [{ type: "dots", count: 3 }, Q, { type: "dots", count: 7 }],
      ],
    },
    visualOptions: true,
    optionCaption: "always",
    optionMap: {
      "2 titik (• •)": { type: "dots", count: 2 },
      "3 titik (• • •)": { type: "dots", count: 3 },
      "4 titik (• • • •)": { type: "dots", count: 4 },
      "5 titik (• • • • •)": { type: "dots", count: 5 },
      "6 titik (• • • • • •)": { type: "dots", count: 6 },
    },
  },
  {
    match: "setiap baris memuat 3 bentuk (●, ■, ▲) dan 3 ukuran (kecil, sedang, besar)",
    cleanPrompt: "Perhatikan matriks 3×3 berikut. Setiap baris memuat 3 bentuk dan 3 ukuran (Kecil, Sedang, Besar) masing-masing tepat satu kali. Gambar yang tepat untuk kotak (?) adalah...",
    diagram: {
      type: "matrix",
      rows: [
        [cell(ci("black", "sm")), cell(sq("black", "md")), cell(tri(0, "black", "lg"))],
        [cell(sq("black", "lg")), cell(tri(0, "black", "sm")), cell(ci("black", "md"))],
        [cell(tri(0, "black", "md")), cell(ci("black", "lg")), Q],
      ],
    },
    visualOptions: true,
    optionCaption: "always",
    optionMap: {
      "■-Kecil": cell(sq("black", "sm")),
      "■-Sedang": cell(sq("black", "md")),
      "●-Kecil": cell(ci("black", "sm")),
      "▲-Besar": cell(tri(0, "black", "lg")),
      "■-Besar": cell(sq("black", "lg")),
    },
  },
  {
    match: "kotak 1: (★ 1, ○ 4)",
    cleanPrompt: "Perhatikan urutan kotak berisi bintang dan lingkaran berikut. Isi Kotak 4 yang melanjutkan pola tersebut adalah...",
    diagram: {
      type: "sequence",
      labels: ["Kotak 1", "Kotak 2", "Kotak 3", "Kotak 4?"],
      items: [
        { type: "counts", items: [{ shape: st(), count: 1 }, { shape: ci("white"), count: 4 }] },
        { type: "counts", items: [{ shape: st(), count: 2 }, { shape: ci("white"), count: 3 }] },
        { type: "counts", items: [{ shape: st(), count: 3 }, { shape: ci("white"), count: 2 }] },
        Q,
      ],
    },
    visualOptions: true,
    optionCaption: "always",
    optionMap: {
      "(★ 4, ○ 2)": { type: "counts", items: [{ shape: st(), count: 4 }, { shape: ci("white"), count: 2 }] },
      "(★ 4, ○ 1)": { type: "counts", items: [{ shape: st(), count: 4 }, { shape: ci("white"), count: 1 }] },
      "(★ 3, ○ 1)": { type: "counts", items: [{ shape: st(), count: 3 }, { shape: ci("white"), count: 1 }] },
      "(★ 5, ○ 1)": { type: "counts", items: [{ shape: st(), count: 5 }, { shape: ci("white"), count: 1 }] },
      "(★ 4, ○ 0)": { type: "counts", items: [{ shape: st(), count: 4 }] },
    },
  },
  {
    match: "pergeseran blok hitam (■) dalam deret 5 petak",
    cleanPrompt: "Perhatikan pergeseran blok hitam dalam deret 5 petak berikut (memantul balik di ujung). Pola pada Langkah 5 adalah...",
    diagram: {
      type: "sequence",
      labels: ["L1", "L2", "L3", "L4", "L5?"],
      items: [
        { type: "strip", cells: ["B", "W", "W", "W", "W"] },
        { type: "strip", cells: ["W", "W", "B", "W", "W"] },
        { type: "strip", cells: ["W", "W", "W", "W", "B"] },
        { type: "strip", cells: ["W", "W", "B", "W", "W"] },
        Q,
      ],
    },
    visualOptions: true,
    optionCaption: "none",
  },
  {
    match: "simbol yang muncul di kedua kotak (kolom 1 dan kolom 2) akan dihapus di kolom 3",
    cleanPrompt: "Pada matriks simbol berikut, simbol yang MUNCUL DI KEDUA kotak (Kolom 1 & 2) akan DIHAPUS di Kolom 3, sedangkan simbol unik dipertahankan. Hasil yang tepat untuk (?) adalah...",
    diagram: {
      type: "matrix",
      op: "&",
      rows: [
        [{ type: "set", items: [ci(), sq()] }, { type: "set", items: [sq(), tri()] }, { type: "set", items: [ci(), tri()] }],
        [{ type: "set", items: [tri(), dm(), ci("white")] }, { type: "set", items: [dm(), ci("white"), sq()] }, Q],
      ],
    },
    visualOptions: true,
    optionCaption: "none",
  },
  {
    match: "segitiga (hitam) -> persegi (putih) -> segilima (hitam)",
    cleanPrompt: "Perhatikan deret bangun datar berikut. Bangun kelima yang tepat mengisi tanda tanya (?) adalah...",
    diagram: {
      type: "sequence",
      items: [
        cell(sh("tri", "black")),
        cell(sh("square", "white")),
        cell(sh("pent", "black")),
        cell(sh("hex", "white")),
        Q,
      ],
    },
    visualOptions: true,
    optionCaption: "always",
    optionMap: {
      "Segitujuh (Putih)": cell(sh("hept", "white")),
      "Segitujuh (Hitam)": cell(sh("hept", "black")),
      "Segidelapan (Hitam)": cell(sh("oct", "black")),
      "Segidelapan (Putih)": cell(sh("oct", "white")),
      "Lingkaran (Hitam)": cell(sh("circle", "black")),
    },
  },
  {
    match: "dari lima bangun berikut, empat di antaranya memiliki kesamaan sifat geometris dasar",
    diagram: { type: "none" },
    visualOptions: true,
    optionCaption: "always",
  },
  {
    match: "manakah satu bangun ruang berikut yang berbeda dari keempat bangun ruang lainnya",
    diagram: { type: "none" },
    visualOptions: true,
    optionCaption: "always",
  },
  {
    match: "persegi : kubus = lingkaran :",
    cleanPrompt: "Perhatikan analogi bangun 2D ke 3D berikut. Bangun ruang yang tepat mengisi tanda tanya (?) adalah...",
    diagram: {
      type: "analogy",
      a: cell(sh("square", "white")),
      b: cell(sh("cube3d", "white")),
      c: cell(sh("circle", "white")),
    },
    visualOptions: true,
    optionCaption: "always",
  },
  {
    match: "[ ● ] berubah menjadi [ ○ ○ ]",
    cleanPrompt: "Perhatikan analogi transformasi simbol berikut. Dengan aturan transformasi yang sama, gambar yang tepat mengisi tanda tanya (?) adalah...",
    diagram: {
      type: "analogy",
      a: cell(ci("black")),
      b: { type: "row", items: [ci("white"), ci("white")] },
      c: cell(tri(0, "black")),
    },
    visualOptions: true,
    optionCaption: "none",
  },
  {
    match: "empat pasangan memiliki arah yang saling berlawanan (membentuk sudut 180 derajat)",
    diagram: { type: "none" },
    visualOptions: true,
    optionCaption: "none",
  },
  {
    match: "manakah bangun datar berikut yang memiliki jumlah diagonal tepat sama dengan jumlah sisinya",
    diagram: { type: "none" },
    visualOptions: true,
    optionCaption: "always",
  },

  // ================ C. 70 NEW IN drill-tiu-figural-extra-70 (#31 - #100) ================
  // --- Module 1: Rotasi & Sudut Jam (31-40) ---
  {
    match: "sebuah panah mula-mula menunjuk ke arah timur (→). jika panah diputar 135 derajat searah",
    diagram: { type: "compass", startDeg: 90, rotDeg: 135, dir: "CW" },
    visualOptions: true,
    optionCaption: "always",
  },
  {
    match: "huruf kapital 'f' diletakkan tegak menghadap ke kanan",
    diagram: { type: "singleBox", content: cell(ltr("F")), rotHint: { deg: 90, dir: "CCW" } },
  },
  {
    match: "simbol ● berpindah 1 sudut searah jarum jam tiap langkah, sedangkan simbol ■ berpindah 2 sudut",
    cleanPrompt: "Pada keempat sudut persegi, ● berpindah 1 sudut searah jarum jam tiap langkah dan ■ berpindah 2 sudut searah jarum jam tiap langkah. Pada Langkah ke-3, posisi ● dan ■ adalah...",
    diagram: {
      type: "sequence",
      labels: ["Awal (0)", "Langkah 1", "Langkah 3?"],
      items: [
        { type: "quadrant", gridLines: true, tokens: [{ pos: "TL", shape: ci() }, { pos: "TR", shape: sq() }] },
        { type: "quadrant", gridLines: true, tokens: [{ pos: "TR", shape: ci() }, { pos: "BL", shape: sq() }] },
        Q,
      ],
    },
    visualOptions: true,
    optionCaption: "always",
    optionMap: {
      "● di Kiri-Bawah dan ■ di Kanan-Atas": { type: "quadrant", gridLines: true, tokens: [{ pos: "BL", shape: ci() }, { pos: "TR", shape: sq() }] },
      "● di Kanan-Bawah dan ■ di Kiri-Bawah": { type: "quadrant", gridLines: true, tokens: [{ pos: "BR", shape: ci() }, { pos: "BL", shape: sq() }] },
      "● di Kiri-Atas dan ■ di Kanan-Bawah": { type: "quadrant", gridLines: true, tokens: [{ pos: "TL", shape: ci() }, { pos: "BR", shape: sq() }] },
      "● dan ■ bertemu di Kiri-Bawah": { type: "quadrant", gridLines: true, tokens: [{ pos: "BL", shape: ci() }, { pos: "BL", shape: sq("blue", "xs") }] },
      "● dan ■ bertemu di Kanan-Atas": { type: "quadrant", gridLines: true, tokens: [{ pos: "TR", shape: ci() }, { pos: "TR", shape: sq("blue", "xs") }] },
    },
  },
  {
    match: "perhatikan isi grid 2x2 berikut:\n[ ● | ▲ ]",
    cleanPrompt: "Perhatikan isi grid 2×2 berikut. Jika seluruh grid diputar 90° SEARAH jarum jam satu kali, simbol yang kini menempati pojok Kiri-Atas adalah...",
    diagram: {
      type: "grid",
      cols: 2,
      rows: 2,
      rotHint: "CW",
      cells: [
        { c: 0, r: 0, content: cell(ci()) },
        { c: 1, r: 0, content: cell(tri()) },
        { c: 0, r: 1, content: cell(sq()) },
        { c: 1, r: 1, content: cell(st()) },
      ],
    },
  },
  {
    match: "pada jam dinding analog tepat pukul 03.30",
    diagram: { type: "clock", hour: 3, minute: 30, showAngle: true },
  },
  {
    match: "kedua jarum jam analog tepat pada pukul 02.30",
    diagram: { type: "clock", hour: 2, minute: 30, showAngle: true },
  },
  {
    match: "bintang segilima beraturan ditandai satu ujungnya dengan titik merah",
    diagram: {
      type: "singleBox",
      content: { type: "quadrant", tokens: [{ pos: "C", shape: st("white", "lg") }, { pos: "TC", shape: ci("red", "xs") }] },
      rotHint: { deg: 72, dir: "CW" },
    },
  },
  {
    match: "pada peta grid 4x4 (kolom a sampai d dari kiri ke kanan",
    diagram: {
      type: "grid",
      cols: 4,
      rows: 4,
      colLabels: ["A", "B", "C", "D"],
      rowLabels: ["1", "2", "3", "4"],
      cells: [{ c: 0, r: 3, highlight: true, content: cell(arr(0, "blue", "sm")) }],
    },
  },
  {
    match: "langkah 1 diputar +45 derajat, langkah 2 diputar +90 derajat, dan langkah 3 diputar +135 derajat",
    diagram: { type: "compass", startDeg: 0, rotDeg: 270, dir: "CW" },
    visualOptions: true,
    optionCaption: "always",
  },
  {
    match: "titik p mulai di utara dan bergerak 1 arah searah jarum jam tiap detik",
    diagram: {
      type: "compass",
      tokens: [
        { deg: 0, label: "P", color: "#117560", dir: "CW" },
        { deg: 180, label: "Q", color: "#DC2626", dir: "CCW" },
      ],
    },
  },

  // --- Module 2: Pencerminan, Jam Cermin, Lipatan & Simetri (41-50) ---
  {
    match: "pada cermin, jarum jam tampak menunjukkan pukul 03.20",
    diagram: { type: "clock", hour: 3, minute: 20, mirrored: true },
  },
  {
    match: "bayangan sebuah jam analog tanpa angka pada cermin datar menunjukkan pukul 09.45",
    diagram: { type: "clock", hour: 9, minute: 45, mirrored: true },
  },
  {
    match: "panah tersebut pertama dicerminkan terhadap cermin vertikal, lalu hasilnya dicerminkan lagi terhadap cermin horizontal",
    diagram: { type: "mirrorTwice", startDeg: 45 },
    visualOptions: true,
    optionCaption: "always",
  },
  {
    match: "baris atas : [ ↑ | ↗ ]",
    cleanPrompt: "Perhatikan kotak 2×2 di atas cermin datar HORIZONTAL (garis biru) berikut. Susunan Baris Atas yang baru pada bayangan adalah...",
    diagram: {
      type: "mirror",
      axis: "horizontal",
      grid2x2: [
        [cell(arr(0)), cell(arr(45))],
        [cell(ci()), cell(arr(270))],
      ],
    },
    visualOptions: true,
    optionCaption: "none",
  },
  {
    match: "di antara lima kata huruf kapital berikut, manakah kata yang apabila dicerminkan terhadap cermin vertikal",
    diagram: { type: "none" },
    visualOptions: true,
    optionCaption: "none",
    optionMap: {
      "B O B": { type: "row", items: [ltr("B"), ltr("O"), ltr("B")] },
      "N O N": { type: "row", items: [ltr("N"), ltr("O"), ltr("N")] },
      "D A D": { type: "row", items: [ltr("D"), ltr("A"), ltr("D")] },
      "S O S": { type: "row", items: [ltr("S"), ltr("O"), ltr("S")] },
      "M O M": { type: "row", items: [ltr("M"), ltr("O"), ltr("M")] },
    },
  },
  {
    match: "selembar kertas persegi dilipat tepat 3 kali secara penuh",
    diagram: { type: "paperFold", folds: ["V", "H", "V"], punch: "center" },
  },
  {
    match: "kemudian dibuat 2 lubang bundar terpisah di bagian dalam persegi kecil tersebut",
    diagram: { type: "paperFold", folds: ["V", "H"], punch: "center2" },
  },
  {
    match: "selembar kertas persegi dilipat tepat satu kali sepanjang garis diagonal",
    diagram: { type: "paperFold", folds: ["D"], punch: "diagEdge" },
  },
  {
    match: "manakah bangun datar segiempat berikut yang tidak memiliki sumbu simetri lipat sama sekali",
    diagram: { type: "none" },
    visualOptions: true,
    optionCaption: "always",
  },
  {
    match: "manakah kelompok huruf kapital berikut yang seluruhnya tetap tampak persis sama jika diputar 180 derajat",
    diagram: { type: "none" },
    visualOptions: true,
    optionCaption: "none",
    optionMap: {
      "A, H, M, T": { type: "row", items: [ltr("A"), ltr("H"), ltr("M"), ltr("T")] },
      "H, I, K, U": { type: "row", items: [ltr("H"), ltr("I"), ltr("K"), ltr("U")] },
      "B, C, D, E": { type: "row", items: [ltr("B"), ltr("C"), ltr("D"), ltr("E")] },
      "M, O, V, W": { type: "row", items: [ltr("M"), ltr("O"), ltr("V"), ltr("W")] },
      "H, N, S, Z": { type: "row", items: [ltr("H"), ltr("N"), ltr("S"), ltr("Z")] },
    },
  },

  // --- Module 3: Jaring-Jaring Kubus, Dadu & 3D (51-60) ---
  {
    match: "perhatikan jaring-jaring kubus pola 1-4-1 berikut",
    cleanPrompt: "Perhatikan jaring-jaring kubus pola 1-4-1 berikut. Jika dilipat menjadi kubus, sisi nomor 2 akan berhadapan tepat dengan sisi nomor...",
    diagram: {
      type: "cubeNet",
      cells: [
        { c: 1, r: 0, label: "1" },
        { c: 0, r: 1, label: "2", highlight: true },
        { c: 1, r: 1, label: "3" },
        { c: 2, r: 1, label: "4" },
        { c: 3, r: 1, label: "5" },
        { c: 2, r: 2, label: "6" },
      ],
    },
  },
  {
    match: "perhatikan jaring-jaring kubus pola 1-3-2 berikut",
    cleanPrompt: "Perhatikan jaring-jaring kubus pola 1-3-2 berikut. Jika dilipat menjadi kubus tertutup, sisi R akan berhadapan dengan sisi...",
    diagram: {
      type: "cubeNet",
      cells: [
        { c: 0, r: 0, label: "P" },
        { c: 0, r: 1, label: "Q" },
        { c: 1, r: 1, label: "R", highlight: true },
        { c: 2, r: 1, label: "S" },
        { c: 2, r: 2, label: "T" },
        { c: 3, r: 2, label: "U" },
      ],
    },
  },
  {
    match: "manakah konfigurasi 6 persegi berikut yang tidak dapat dilipat menjadi sebuah kubus",
    diagram: { type: "none" },
    visualOptions: true,
    optionCaption: "always",
    optionMap: {
      "4 persegi berderet lurus dengan 1 sayap di atas dan 1 sayap di bawah": {
        type: "miniNet",
        cells: [{ c: 1, r: 0 }, { c: 0, r: 1 }, { c: 1, r: 1 }, { c: 2, r: 1 }, { c: 3, r: 1 }, { c: 2, r: 2 }],
      },
      "4 persegi berderet lurus dengan 2 sayap sama-sama di sisi atas": {
        type: "miniNet",
        cells: [{ c: 1, r: 0 }, { c: 2, r: 0 }, { c: 0, r: 1 }, { c: 1, r: 1 }, { c: 2, r: 1 }, { c: 3, r: 1 }],
      },
      "Pola tangga 2-2-2 yang saling menyambung satu kotak": {
        type: "miniNet",
        cells: [{ c: 0, r: 0 }, { c: 1, r: 0 }, { c: 1, r: 1 }, { c: 2, r: 1 }, { c: 2, r: 2 }, { c: 3, r: 2 }],
      },
      "Pola 3-3 dengan dua baris 3 kotak yang bergeser 2 posisi": {
        type: "miniNet",
        cells: [{ c: 0, r: 0 }, { c: 1, r: 0 }, { c: 2, r: 0 }, { c: 2, r: 1 }, { c: 3, r: 1 }, { c: 4, r: 1 }],
      },
      "Pola huruf 'T' dengan 4 kotak vertikal dan 2 sayap kiri-kanan di atas": {
        type: "miniNet",
        cells: [{ c: 0, r: 0 }, { c: 1, r: 0 }, { c: 2, r: 0 }, { c: 1, r: 1 }, { c: 1, r: 2 }, { c: 1, r: 3 }],
      },
    },
  },
  {
    match: "diletakkan dengan sisi 1 di atas, sisi 2 di depan, dan sisi 3 di kanan",
    diagram: { type: "dice", top: 1, front: 2, right: 3, rolls: ["RIGHT", "FRONT"] },
    visualOptions: true,
    optionCaption: "always",
    optionMap: {
      "2": { type: "diceFace", value: 2 },
      "3": { type: "diceFace", value: 3 },
      "4": { type: "diceFace", value: 4 },
      "5": { type: "diceFace", value: 5 },
      "6": { type: "diceFace", value: 6 },
    },
  },
  {
    match: "tiga buah dadu standar (jumlah sisi berhadapan selalu 7) ditumpuk vertikal",
    diagram: { type: "dice", top: 2, front: 1, stackCount: 3 },
  },
  {
    match: "sebuah kubus memiliki 3 pasang sisi yang saling berhadapan: ● berhadapan dengan ★",
    cleanPrompt: "Sebuah kubus memiliki 3 pasang sisi yang saling berhadapan seperti gambar di bawah. Manakah tampilan kubus 3 sisi yang TIDAK MUNGKIN terlihat bersamaan?",
    diagram: {
      type: "pairs",
      pairs: [
        [ci(), st()],
        [sq(), ci("white")],
        [tri(), dm()],
      ],
    },
    visualOptions: true,
    optionCaption: "none",
    optionMap: {
      "●, ■, dan ▲": { type: "cubeFaces", faces: [ci(), sq(), tri()] },
      "★, ○, dan ◆": { type: "cubeFaces", faces: [st(), ci("white"), dm()] },
      "●, ○, dan ◆": { type: "cubeFaces", faces: [ci(), ci("white"), dm()] },
      "■, ○, dan ▲": { type: "cubeFaces", faces: [sq(), ci("white"), tri()] },
      "★, ■, dan ◆": { type: "cubeFaces", faces: [st(), sq(), dm()] },
    },
  },
  {
    match: "apabila dilihat dari depan tampak berbentuk segitiga sama kaki, dilihat dari samping juga tampak berbentuk segitiga",
    diagram: {
      type: "ortho3d",
      front: sh("tri", "white"),
      side: sh("tri", "white"),
      top: sh("circle", "white"),
    },
    visualOptions: true,
    optionCaption: "always",
  },
  {
    match: "sebuah limas segiempat beraturan berdiri tegak di atas lantai datar. jika dilihat lurus dari atas",
    diagram: { type: "singleBox", content: cell(sh("pyramid4", "white")), caption: "Limas Segiempat (Lihat dari Atas)" },
    visualOptions: true,
    optionCaption: "always",
    optionMap: {
      "Persegi dengan dua garis diagonal yang berpotongan di tengah": cell(sh("squareDiag", "white")),
      "Segitiga sama kaki dengan satu garis tinggi di tengah": cell(sh("tri", "white")),
      "Lingkaran dengan empat jari-jari saling tegak lurus": cell(sh("circleCross", "white")),
      "Persegi polos tanpa garis di dalamnya": cell(sh("square", "white")),
      "Segienam beraturan dengan titik pusat": cell(sh("hex", "white")),
    },
  },
  {
    match: "bangun ruang limas beralas segienam (limas segienam)",
    diagram: { type: "singleBox", content: cell(sh("pyramid6", "white")), caption: "Limas Segienam" },
  },
  {
    match: "polihedron cembung) diketahui memiliki 8 sisi dan 12 rusuk (seperti oktahedron",
    diagram: { type: "singleBox", content: cell(sh("octahedron", "white")), caption: "Oktahedron (8 Sisi, 12 Rusuk)" },
  },

  // --- Module 4: Kubus Satuan Dicat, Piramida & Hitung Bangun (61-70) ---
  {
    match: "kubus besar berukuran 4 x 4 x 4 tersusun dari 64 kubus satuan kecil. seluruh permukaan luarnya dicat kuning",
    diagram: { type: "cube3dGrid", nx: 4, ny: 4, nz: 4, paintColor: "#FACC15" },
  },
  {
    match: "kubus besar berukuran 4 x 4 x 4 yang seluruh permukaan luarnya dicat biru",
    diagram: { type: "cube3dGrid", nx: 4, ny: 4, nz: 4, paintColor: "#5EEAD4" },
  },
  {
    match: "kubus besar berukuran 5 x 5 x 5 terdiri atas 125 kubus satuan kecil dan seluruh permukaan luarnya dicat merah",
    diagram: { type: "cube3dGrid", nx: 5, ny: 5, nz: 5, paintColor: "#F87171" },
  },
  {
    match: "kubus besar berukuran 5 x 5 x 5 seluruh permukaan luarnya dicat putih",
    diagram: { type: "cube3dGrid", nx: 5, ny: 5, nz: 5, paintColor: "#C3D2C8" },
  },
  {
    match: "balok besar berukuran 3 x 4 x 5 tersusun dari 60 kubus satuan kecil",
    diagram: { type: "cube3dGrid", nx: 4, ny: 3, nz: 5, paintColor: "#4ADE80" },
  },
  {
    match: "balok berukuran 2 x 3 x 4 tersusun dari 24 kubus satuan kecil",
    diagram: { type: "cube3dGrid", nx: 3, ny: 2, nz: 4, paintColor: "#FB923C" },
  },
  {
    match: "piramida kubus disusun dalam 4 tingkat persegi",
    diagram: { type: "pyramidSteps", levels: 4 },
  },
  {
    match: "sebuah segitiga besar ditarik 3 garis lurus dari titik puncak atas menuju sisi alasnya",
    diagram: { type: "triSplit", parts: 4 },
  },
  {
    match: "jumlah seluruh bangun persegi (termasuk ukuran 1x1, 2x2, dan 3x3) yang terdapat pada sebuah papan grid berukuran 3 x 3",
    diagram: { type: "grid", cols: 3, rows: 3 },
  },
  {
    match: "jumlah seluruh bangun persegi dari semua ukuran yang terdapat pada papan kotak berukuran 4 x 4",
    diagram: { type: "grid", cols: 4, rows: 4 },
  },

  // --- Module 5: Matriks 3x3 Visual & Operasi Logika (71-80) ---
  {
    match: "setiap baris dan kolom memuat 3 bentuk (●, ■, ▲) serta 3 warna (hitam, putih, abu)",
    cleanPrompt: "Pada matriks 3×3 berikut, setiap baris dan kolom memuat 3 bentuk dan 3 warna (Hitam, Putih, Abu) masing-masing tepat satu kali. Isian yang tepat untuk kotak (?) adalah...",
    diagram: {
      type: "matrix",
      rows: [
        [cell(ci("black")), cell(sq("white")), cell(tri(0, "gray"))],
        [cell(tri(0, "white")), cell(ci("gray")), cell(sq("black"))],
        [cell(sq("gray")), Q, cell(ci("white"))],
      ],
    },
    visualOptions: true,
    optionCaption: "always",
    optionMap: {
      "▲-Hitam": cell(tri(0, "black")),
      "▲-Putih": cell(tri(0, "white")),
      "▲-Abu": cell(tri(0, "gray")),
      "■-Hitam": cell(sq("black")),
      "●-Hitam": cell(ci("black")),
    },
  },
  {
    match: "perhatikan matriks jumlah bintang per sel berikut",
    cleanPrompt: "Perhatikan matriks jumlah bintang per sel berikut (Kolom 3 adalah selisih mutlak Kolom 1 dan Kolom 2). Isi yang tepat pada kotak (?) adalah...",
    diagram: {
      type: "matrix",
      op: "-",
      rows: [
        [{ type: "stars", count: 5 }, { type: "stars", count: 2 }, { type: "stars", count: 3 }],
        [{ type: "stars", count: 6 }, { type: "stars", count: 4 }, { type: "stars", count: 2 }],
        [{ type: "stars", count: 7 }, { type: "stars", count: 3 }, Q],
      ],
    },
    visualOptions: true,
    optionCaption: "always",
    optionMap: {
      "★★ (2 bintang)": { type: "stars", count: 2 },
      "★★★ (3 bintang)": { type: "stars", count: 3 },
      "★★★★ (4 bintang)": { type: "stars", count: 4 },
      "★★★★★ (5 bintang)": { type: "stars", count: 5 },
      "★★★★★★ (6 bintang)": { type: "stars", count: 6 },
    },
  },
  {
    match: "kolom 3 hanya mempertahankan simbol yang muncul di kedua kotak (kolom 1 dan kolom 2)",
    cleanPrompt: "Pada matriks simbol berikut, Kolom 3 HANYA mempertahankan simbol yang muncul di KEDUA kotak (irisan Kolom 1 & 2). Isi yang tepat untuk kotak (?) adalah...",
    diagram: {
      type: "matrix",
      op: "&",
      rows: [
        [{ type: "set", items: [ci(), sq(), tri()] }, { type: "set", items: [sq(), tri(), dm()] }, { type: "set", items: [sq(), tri()] }],
        [{ type: "set", items: [st(), ci("white"), sq(), tri(0, "white")] }, { type: "set", items: [ci(), sq(), tri(0, "white"), st()] }, Q],
      ],
    },
    visualOptions: true,
    optionCaption: "none",
  },
  {
    match: "kolom 3 adalah gabungan semua sisi (atas, bawah, kiri, kanan)",
    cleanPrompt: "Pada matriks segmen garis berikut, Kolom 3 adalah GABUNGAN semua sisi dari Kolom 1 dan Kolom 2. Gambar yang tepat untuk kotak (?) adalah...",
    diagram: {
      type: "matrix",
      op: "+",
      rows: [
        [{ type: "edges", sides: ["T", "L"] }, { type: "edges", sides: ["B", "R"] }, { type: "edges", sides: ["T", "B", "L", "R"] }],
        [{ type: "edges", sides: ["T", "R"] }, { type: "edges", sides: ["R", "B"] }, Q],
      ],
    },
    visualOptions: true,
    optionCaption: "none",
    optionMap: {
      "(Kanan saja)": { type: "edges", sides: ["R"] },
      "(Atas, Bawah)": { type: "edges", sides: ["T", "B"] },
      "(Atas, Bawah, Kiri, Kanan)": { type: "edges", sides: ["T", "B", "L", "R"] },
      "(Atas, Kiri, Bawah)": { type: "edges", sides: ["T", "L", "B"] },
      "(Atas, Kanan, Bawah)": { type: "edges", sides: ["T", "R", "B"] },
    },
  },
  {
    match: "perhatikan matriks arah panah 3x3 berikut",
    cleanPrompt: "Perhatikan matriks arah panah 3×3 berikut. Arah panah yang tepat mengisi tanda tanya (?) adalah...",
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
  },
  {
    match: "total jumlah sisi ketiga poligon pada setiap baris selalu tetap yaitu 12 sisi",
    cleanPrompt: "Pada matriks bangun datar berikut, total jumlah sisi ketiga poligon pada setiap baris selalu 12 sisi. Bangun yang tepat mengisi (?) adalah...",
    diagram: {
      type: "matrix",
      rows: [
        [cell(sh("tri", "white")), cell(sh("square", "white")), cell(sh("pent", "white"))],
        [cell(sh("square", "white")), cell(sh("square", "white")), cell(sh("square", "white"))],
        [cell(sh("tri", "white")), cell(sh("tri", "white")), Q],
      ],
    },
    visualOptions: true,
    optionCaption: "always",
  },
  {
    match: "perhatikan matriks pergeseran petak hitam (■) pada baris 3 petak berikut",
    cleanPrompt: "Perhatikan matriks pergeseran petak hitam pada baris 3 petak berikut. Pola yang tepat mengisi kotak (?) adalah...",
    diagram: {
      type: "matrix",
      op: "arrow",
      rows: [
        [{ type: "strip", cells: ["B", "W", "W"] }, { type: "strip", cells: ["W", "B", "W"] }, { type: "strip", cells: ["W", "W", "B"] }],
        [{ type: "strip", cells: ["W", "B", "W"] }, { type: "strip", cells: ["W", "W", "B"] }, { type: "strip", cells: ["B", "W", "W"] }],
        [{ type: "strip", cells: ["W", "W", "B"] }, { type: "strip", cells: ["B", "W", "W"] }, Q],
      ],
    },
    visualOptions: true,
    optionCaption: "none",
  },
  {
    match: "baris 1:  ● (kecil)  ->  ○ (sedang)  ->  ● (besar)",
    cleanPrompt: "Perhatikan perubahan warna dan ukuran pada setiap baris matriks berikut. Gambar yang tepat mengisi kotak (?) adalah...",
    diagram: {
      type: "matrix",
      op: "arrow",
      rows: [
        [cell(ci("black", "sm")), cell(ci("white", "md")), cell(ci("black", "lg"))],
        [cell(sq("black", "sm")), cell(sq("white", "md")), cell(sq("black", "lg"))],
        [cell(tri(0, "white", "sm")), cell(tri(0, "black", "md")), Q],
      ],
    },
    visualOptions: true,
    optionCaption: "always",
    optionMap: {
      "▲ (Besar)": cell(tri(0, "black", "lg")),
      "△ (Besar)": cell(tri(0, "white", "lg")),
      "△ (Kecil)": cell(tri(0, "white", "sm")),
      "▲ (Kecil)": cell(tri(0, "black", "sm")),
      "▽ (Besar)": cell(tri(180, "white", "lg")),
    },
  },
  {
    match: "aturan baris adalah xor (garis yang sama di kolom 1 dan kolom 2 saling meniadakan)",
    cleanPrompt: "Pada matriks garis berikut, aturan baris adalah XOR (garis yang sama di Kolom 1 dan Kolom 2 saling meniadakan). Gambar garis yang tersisa di kotak (?) adalah...",
    diagram: {
      type: "matrix",
      op: "&",
      rows: [
        [{ type: "diags", segs: ["\\", "-"] }, { type: "diags", segs: ["/", "-"] }, { type: "diags", segs: ["\\", "/"] }],
        [{ type: "diags", segs: ["|", "-", "/"] }, { type: "diags", segs: ["|", "\\"] }, Q],
      ],
    },
    visualOptions: true,
    optionCaption: "none",
    optionMap: {
      "[ | ]": { type: "diags", segs: ["|"] },
      "[ - , / , \\ ]": { type: "diags", segs: ["-", "/", "\\"] },
      "[ | , - , / , \\ ]": { type: "diags", segs: ["|", "-", "/", "\\"] },
      "[ / , \\ ]": { type: "diags", segs: ["/", "\\"] },
      "[ | , - ]": { type: "diags", segs: ["|", "-"] },
    },
  },
  {
    match: "pindah ke kanan memutar titik 90 derajat searah jarum jam; turun ke bawah memutar 90 derajat berlawanan",
    cleanPrompt: "Setiap sel berisi satu titik pada 4 kuadran. Pindah ke kanan memutar titik 90° searah jarum jam; turun ke bawah memutar 90° berlawanan jarum jam. Posisi titik pada kotak (?) adalah...",
    diagram: {
      type: "matrix",
      rows: [
        [
          { type: "quadrant", gridLines: true, tokens: [{ pos: "TL", shape: ci() }] },
          { type: "quadrant", gridLines: true, tokens: [{ pos: "TR", shape: ci() }] },
          { type: "quadrant", gridLines: true, tokens: [{ pos: "BR", shape: ci() }] },
        ],
        [
          { type: "quadrant", gridLines: true, tokens: [{ pos: "BL", shape: ci() }] },
          { type: "quadrant", gridLines: true, tokens: [{ pos: "TL", shape: ci() }] },
          { type: "quadrant", gridLines: true, tokens: [{ pos: "TR", shape: ci() }] },
        ],
        [
          { type: "quadrant", gridLines: true, tokens: [{ pos: "BR", shape: ci() }] },
          { type: "quadrant", gridLines: true, tokens: [{ pos: "BL", shape: ci() }] },
          Q,
        ],
      ],
    },
    visualOptions: true,
    optionCaption: "always",
  },

  // --- Module 6: Serial Pola Visual & Deret Simbol (81-90) ---
  {
    match: "perhatikan deret jumlah ruas garis lurus di dalam setiap kotak berikut",
    cleanPrompt: "Perhatikan deret jumlah ruas garis lurus di dalam setiap kotak berikut. Banyak ruas garis pada Kotak 6 adalah...",
    diagram: {
      type: "sequence",
      labels: ["1", "2", "3", "4", "5", "6?"],
      items: [
        { type: "lines", count: 1 },
        { type: "lines", count: 1 },
        { type: "lines", count: 2 },
        { type: "lines", count: 3 },
        { type: "lines", count: 5 },
        Q,
      ],
    },
  },
  {
    match: "perhatikan deret kotak yang terdiri atas dua pola berselang",
    cleanPrompt: "Perhatikan deret kotak dengan dua pola berselang (kotak ganjil dan kotak genap terpisah) berikut. Isi yang tepat untuk Kotak 7 adalah...",
    diagram: {
      type: "sequence",
      labels: ["1", "2", "3", "4", "5", "6", "7?"],
      items: [
        cell(arr(0)),
        { type: "dots", count: 1 },
        cell(arr(90)),
        { type: "dots", count: 2 },
        cell(arr(180)),
        { type: "dots", count: 3 },
        Q,
      ],
    },
    visualOptions: true,
    optionCaption: "none",
    optionMap: {
      "[ ↑ ]": cell(arr(0)),
      "[ ← ]": cell(arr(270)),
      "[ → ]": cell(arr(90)),
      "[ • • • • ]": { type: "dots", count: 4 },
      "[ ↓ ]": cell(arr(180)),
    },
  },
  {
    match: "pola 1: ■(●)  ->  pola 2: ●(▲)",
    cleanPrompt: "Perhatikan pola bangun luar dan bangun dalam berikut (urutan siklus bangun: Persegi → Lingkaran → Segitiga → Belah Ketupat → Bintang). Gambar yang tepat untuk Pola 5 adalah...",
    diagram: {
      type: "sequence",
      labels: ["Pola 1", "Pola 2", "Pola 3", "Pola 4", "Pola 5?"],
      items: [
        { type: "nested", outer: sq("white"), inner: ci("black") },
        { type: "nested", outer: ci("white"), inner: tri(0, "black") },
        { type: "nested", outer: tri(0, "white"), inner: dm("black") },
        { type: "nested", outer: dm("white"), inner: st("black") },
        Q,
      ],
    },
    visualOptions: true,
    optionCaption: "none",
    optionMap: {
      "★(■)": { type: "nested", outer: st("white"), inner: sq("black") },
      "★(◆)": { type: "nested", outer: st("white"), inner: dm("black") },
      "■(★)": { type: "nested", outer: sq("white"), inner: st("black") },
      "★(●)": { type: "nested", outer: st("white"), inner: ci("black") },
      "◆(■)": { type: "nested", outer: dm("white"), inner: sq("black") },
    },
  },
  {
    match: "pada grid 3x3, satu petak hitam menelusuri 8 petak tepi searah jarum jam",
    cleanPrompt: "Pada grid 3×3, satu petak hitam menelusuri 8 petak TEPI searah jarum jam (tidak masuk tengah). Di petak manakah posisinya pada Langkah ke-11?",
    diagram: {
      type: "sequence",
      labels: ["L1", "L2", "L3", "L4", "L11?"],
      items: [
        { type: "grid3x3Cell", pos: [0, 0] },
        { type: "grid3x3Cell", pos: [1, 0] },
        { type: "grid3x3Cell", pos: [2, 0] },
        { type: "grid3x3Cell", pos: [2, 1] },
        Q,
      ],
    },
    visualOptions: true,
    optionCaption: "always",
    optionMap: {
      "Kiri-Atas": { type: "grid3x3Cell", pos: [0, 0] },
      "Tengah-Atas": { type: "grid3x3Cell", pos: [1, 0] },
      "Kiri-Bawah": { type: "grid3x3Cell", pos: [0, 2] },
      "Kanan-Bawah": { type: "grid3x3Cell", pos: [2, 2] },
      "Kanan-Atas": { type: "grid3x3Cell", pos: [2, 0] },
    },
  },
  {
    match: "perhatikan deret 4 lingkaran hitam-putih berikut (setiap langkah, seluruh lingkaran digeser 1 posisi",
    cleanPrompt: "Perhatikan deret 4 lingkaran berikut (setiap langkah digeser 1 posisi ke kanan melingkar lalu warnanya dibalik Hitam ↔ Putih). Susunan yang tepat pada Langkah 3 adalah...",
    diagram: {
      type: "sequence",
      labels: ["Langkah 1", "Langkah 2", "Langkah 3?"],
      items: [
        { type: "binCircles", cells: ["B", "W", "W", "W"] },
        { type: "binCircles", cells: ["B", "W", "B", "B"] },
        Q,
      ],
    },
    visualOptions: true,
    optionCaption: "none",
  },
  {
    match: "1: segitiga + panah ↑",
    cleanPrompt: "Perhatikan barisan bangun datar dan arah panah berikut. Gambar yang tepat untuk urutan ke-5 adalah...",
    diagram: {
      type: "sequence",
      labels: ["1", "2", "3", "4", "5?"],
      items: [
        { type: "nested", outer: sh("tri", "white"), inner: arr(0) },
        { type: "nested", outer: sh("square", "white"), inner: arr(90) },
        { type: "nested", outer: sh("pent", "white"), inner: arr(180) },
        { type: "nested", outer: sh("hex", "white"), inner: arr(270) },
        Q,
      ],
    },
    visualOptions: true,
    optionCaption: "always",
    optionMap: {
      "Segitujuh + Panah →": { type: "nested", outer: sh("hept", "white"), inner: arr(90) },
      "Segitujuh + Panah ↑": { type: "nested", outer: sh("hept", "white"), inner: arr(0) },
      "Segidelapan + Panah ↑": { type: "nested", outer: sh("oct", "white"), inner: arr(0) },
      "Segitujuh + Panah ↓": { type: "nested", outer: sh("hept", "white"), inner: arr(180) },
      "Segienam + Panah ↑": { type: "nested", outer: sh("hex", "white"), inner: arr(0) },
    },
  },
  {
    match: "pada deret 6 petak (nomor 1 sampai 6 dari kiri ke kanan), simbol ● mulai di petak 1",
    diagram: {
      type: "sequence",
      labels: ["Awal (0)", "Langkah 1", "Langkah 2?"],
      items: [
        { type: "strip", cells: ["dot", "W", "W", "W", "W", "tri"] },
        { type: "strip", cells: ["W", "dot", "W", "W", "tri", "W"] },
        Q,
      ],
    },
  },
  {
    match: "kotak 1: (★ 9, ▲ 1)",
    cleanPrompt: "Perhatikan pola jumlah bintang dan segitiga pada setiap kotak berikut. Isi yang tepat untuk Kotak 5 adalah...",
    diagram: {
      type: "sequence",
      labels: ["K1", "K2", "K3", "K4", "K5?"],
      items: [
        { type: "counts", items: [{ shape: st(), count: 9 }, { shape: tri(), count: 1 }] },
        { type: "counts", items: [{ shape: st(), count: 7 }, { shape: tri(), count: 2 }] },
        { type: "counts", items: [{ shape: st(), count: 5 }, { shape: tri(), count: 4 }] },
        { type: "counts", items: [{ shape: st(), count: 3 }, { shape: tri(), count: 7 }] },
        Q,
      ],
    },
  },
  {
    match: "sebuah panah mulai menunjuk ke tenggara (↘) pada langkah 0",
    diagram: {
      type: "sequence",
      labels: ["Awal", "L1 (H)", "L2 (V)", "L3 (H)?"],
      items: [cell(arr(135)), cell(arr(45)), cell(arr(315)), Q],
    },
    visualOptions: true,
    optionCaption: "always",
  },
  {
    match: "perhatikan pola susunan titik berbentuk segitiga berikut",
    cleanPrompt: "Perhatikan pola susunan titik berbentuk segitiga berikut. Banyak titik pada Pola 6 adalah...",
    diagram: {
      type: "sequence",
      labels: ["1", "3", "6", "10", "15", "Pola 6?"],
      items: [
        { type: "dots", count: 1, layout: "tri" },
        { type: "dots", count: 3, layout: "tri" },
        { type: "dots", count: 6, layout: "tri" },
        { type: "dots", count: 10, layout: "tri" },
        { type: "dots", count: 15, layout: "tri" },
        Q,
      ],
    },
  },

  // --- Module 7: Analogi Figural & Odd One Out (91-100) ---
  {
    match: "segiempat : 2 diagonal = segienam :",
    cleanPrompt: "Perhatikan analogi hubungan bangun datar dan jumlah diagonalnya berikut. Berapakah jumlah diagonal pada segienam?",
    diagram: {
      type: "analogy",
      a: cell(sh("squareDiag", "white")),
      b: cell(ltr("2")),
      c: cell(sh("hex", "white")),
    },
  },
  {
    match: "[ ▲ ] berubah menjadi [ ▷ ]",
    cleanPrompt: "Perhatikan analogi transformasi gambar berikut. Dengan aturan transformasi yang tepat sama, gambar pengganti tanda tanya (?) adalah...",
    diagram: {
      type: "analogy",
      a: cell(tri(0, "black")),
      b: cell(tri(90, "white")),
      c: cell(tri(180, "black")),
    },
    visualOptions: true,
    optionCaption: "none",
  },
  {
    match: "persegi dibelah sepanjang 1 diagonal : 2 segitiga siku-siku sama kaki",
    cleanPrompt: "Perhatikan analogi pemotongan simetris bangun datar berikut. Hasil pembelahan lingkaran sepanjang 1 diameter adalah...",
    diagram: {
      type: "analogy",
      a: { type: "splitCut", base: "square" },
      b: { type: "row", items: [tri(0, "white"), tri(180, "white")] },
      c: { type: "splitCut", base: "circle" },
    },
  },
  {
    match: "■(○) : ○(■) = ▲(◇) :",
    cleanPrompt: "Perhatikan analogi pertukaran bangun luar-dalam berikut. Gambar yang tepat mengisi tanda tanya (?) adalah...",
    diagram: {
      type: "analogy",
      a: { type: "nested", outer: sq("black"), inner: ci("white") },
      b: { type: "nested", outer: ci("white"), inner: sq("black") },
      c: { type: "nested", outer: tri(0, "black"), inner: dm("white") },
    },
    visualOptions: true,
    optionCaption: "none",
    optionMap: {
      "◆(△)": { type: "nested", outer: dm("black"), inner: tri(0, "white") },
      "◇(▲)": { type: "nested", outer: dm("white"), inner: tri(0, "black") },
      "◇(△)": { type: "nested", outer: dm("white"), inner: tri(0, "white") },
      "▲(◆)": { type: "nested", outer: tri(0, "black"), inner: dm("black") },
      "▼(◇)": { type: "nested", outer: tri(180, "black"), inner: dm("white") },
    },
  },
  {
    match: "segitiga : limas segitiga = persegi :",
    cleanPrompt: "Perhatikan analogi bangun datar ke bangun ruang berikut. Bangun ruang yang tepat mengisi tanda tanya (?) adalah...",
    diagram: {
      type: "analogy",
      a: cell(sh("tri", "white")),
      b: cell(sh("pyramid3", "white")),
      c: cell(sh("square", "white")),
    },
    visualOptions: true,
    optionCaption: "always",
  },
  {
    match: "dari lima poligon beraturan berikut, empat di antaranya memiliki kesamaan sifat paritas jumlah sisi",
    diagram: { type: "none" },
    visualOptions: true,
    optionCaption: "always",
  },
  {
    match: "dari lima huruf kapital berikut: c, d, e, k, dan w",
    diagram: { type: "none" },
    visualOptions: true,
    optionCaption: "none",
  },
  {
    match: "empat pasangan membentuk sudut siku-siku (90 derajat)",
    diagram: { type: "none" },
    visualOptions: true,
    optionCaption: "none",
  },
  {
    match: "dari lima kelompok 3 simbol berikut, empat kelompok memiliki rasio jumlah simbol hitam : putih",
    diagram: { type: "none" },
    visualOptions: true,
    optionCaption: "none",
  },
  {
    match: "dari lima bangun segiempat berikut, empat bangun selalu memiliki dua pasang sisi berhadapan yang sejajar",
    diagram: { type: "none" },
    visualOptions: true,
    optionCaption: "always",
  },
];

export function resolveQuestionVisual(content: string): QuestionVisualEntry | null {
  const lower = content.toLowerCase();
  for (const entry of SKD2026_VISUALS) {
    if (lower.includes(entry.match)) {
      return entry;
    }
  }
  for (const entry of SKD2026_HOTS_VISUALS) {
    if (lower.includes(entry.match)) {
      return entry;
    }
  }
  for (const entry of SKD2026_HOTS_SERI2_VISUALS) {
    if (lower.includes(entry.match)) {
      return entry;
    }
  }
  for (const entry of SKD2026_HOTS_SERI3_VISUALS) {
    if (lower.includes(entry.match)) {
      return entry;
    }
  }
  for (const entry of FIGURAL_REGISTRY) {
    if (lower.includes(entry.match)) {
      return entry;
    }
  }
  for (const entry of TIU_DATA_AND_NUMERIC_VISUALS) {
    if (lower.includes(entry.match)) {
      return entry;
    }
  }
  return detectSeriesTilesVisual(content) ?? detectCompareTableVisual(content);
}

/**
 * Resolves an option text into a crisp CAT BKN CellSpec SVG box when applicable.
 */
export function resolveOptionCell(optionContent: string, entry: QuestionVisualEntry | null): CellSpec | null {
  if (!entry || !entry.visualOptions) return null;

  const trimmed = optionContent.trim();
  if (entry.optionMap && entry.optionMap[trimmed]) {
    return entry.optionMap[trimmed];
  }

  // 1. Single letter A-Z
  if (/^[A-Z]$/.test(trimmed)) {
    return cell(ltr(trimmed));
  }

  // 2. Strip of black/white squares e.g. "[ ■ □ □ □ □ ]"
  const stripMatch = trimmed.match(/^\[?\s*([■□](?:\s+[■□]){2,5})\s*\]?$/);
  if (stripMatch) {
    const tokens = stripMatch[1].split(/\s+/).map((ch) => (ch === "■" ? "B" : "W")) as ("B" | "W")[];
    return { type: "strip", cells: tokens };
  }

  // 3. Row of black/white circles e.g. "[ ○  ○  ●  ○ ]" or "● ○ ● ○ ●"
  const binCircleMatch = trimmed.match(/^\[?\s*([●○](?:\s+[●○]){2,5})\s*\]?$/);
  if (binCircleMatch) {
    const tokens = binCircleMatch[1].split(/\s+/).map((ch) => (ch === "●" ? "B" : "W")) as ("B" | "W")[];
    return { type: "binCircles", cells: tokens };
  }

  // 4. Set of symbols "{ ▲, ■ }"
  if (trimmed.startsWith("{") && trimmed.endsWith("}")) {
    const syms = trimmed
      .slice(1, -1)
      .split(",")
      .map((s) => SYMBOL_MAP[s.trim()])
      .filter(Boolean);
    if (syms.length > 0) return { type: "set", items: syms };
  }

  // 5. Row of symbols in brackets or pipe-separated "[ ● | ← ]" or "[ ■  ○  ←  ▲ ]" or "[ △ △ ]"
  const bracketMatch = trimmed.match(/^\[\s*(.+?)\s*\]$/);
  if (bracketMatch) {
    const parts = bracketMatch[1].split(/[\s|]+/).filter(Boolean);
    const syms = parts.map((p) => SYMBOL_MAP[p]).filter(Boolean);
    if (syms.length === parts.length && syms.length > 0) {
      return syms.length === 1 ? cell(syms[0]) : { type: "row", items: syms };
    }
  }

  // 6. Pair of symbols separated by "dan" e.g. "↑ dan ↓"
  const pairMatch = trimmed.match(/^(\S+)\s+dan\s+(\S+)$/i);
  if (pairMatch && SYMBOL_MAP[pairMatch[1]] && SYMBOL_MAP[pairMatch[2]]) {
    return { type: "row", items: [SYMBOL_MAP[pairMatch[1]], SYMBOL_MAP[pairMatch[2]]] };
  }

  // 7. Single symbol with optional parenthetical description e.g. "▲ (Menghadap Atas)" or "Barat Daya (↙)" or "↑"
  if (SYMBOL_MAP[trimmed]) {
    return cell(SYMBOL_MAP[trimmed]);
  }
  const leadingSym = trimmed.match(/^(\S)\s+\(.+\)$/);
  if (leadingSym && SYMBOL_MAP[leadingSym[1]]) {
    return cell(SYMBOL_MAP[leadingSym[1]]);
  }
  const trailingSym = trimmed.match(/\(([^\s()]+)\)\s*$/);
  if (trailingSym && SYMBOL_MAP[trailingSym[1]]) {
    return cell(SYMBOL_MAP[trailingSym[1]]);
  }

  // 8. Quadrant text position ("Kiri-Atas", "Kanan-Bawah", etc.)
  const quadKey = trimmed.toLowerCase();
  if (QUAD_TEXT_MAP[quadKey]) {
    return { type: "quadrant", gridLines: true, tokens: [{ pos: QUAD_TEXT_MAP[quadKey], shape: ci() }] };
  }

  // 9. Named 2D / 3D shapes ("Segienam / Heksagon (6 sisi)", "Persegi panjang", "Tabung", etc.)
  const baseName = trimmed
    .toLowerCase()
    .replace(/\s*\(.*?\)\s*/g, "")
    .replace(/\s*\/.*$/, "")
    .replace(/\s+beraturan$/, "")
    .trim();
  if (POLY_OPTION_MAP[baseName]) {
    return cell(POLY_OPTION_MAP[baseName]);
  }

  return null;
}

export function canRenderVisualOptions(
  questionContent: string,
  options: Array<{ content: string }>
): { entry: QuestionVisualEntry; cells: CellSpec[]; showCaption: boolean } | null {
  const entry = resolveQuestionVisual(questionContent);
  if (!entry || !entry.visualOptions || options.length === 0) return null;
  const cells: CellSpec[] = [];
  for (const o of options) {
    const c = resolveOptionCell(o.content, entry);
    if (!c) return null;
    cells.push(c);
  }
  const showCaption = entry.optionCaption === "always";
  return { entry, cells, showCaption };
}
