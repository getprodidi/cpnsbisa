/**
 * Official rules and thresholds from:
 * Keputusan Menteri PANRB Nomor 674 Tahun 2026 (ditetapkan 20 November 2026)
 * tentang Mekanisme Seleksi Pengadaan PNS dan Nilai Ambang Batas SKD TA 2026
 * Source: https://data-jdih.menpan.go.id/dokumen/2026kepmenpanrb674.pdf
 */

export type KebutuhanCategory =
  | "umum"
  | "cumlaude"
  | "diaspora"
  | "disabilitas"
  | "papua"
  | "olahragawan";

export interface KebutuhanSpec {
  id: KebutuhanCategory;
  label: string;
  shortLabel: string;
  scope: "Pusat & Daerah" | "Instansi Pusat" | "Khusus Kemenpora";
  minTwk: number | null;
  minTiu: number | null;
  minTkp: number | null;
  minTotal: number | null;
  dynamicLowest?: boolean;
  note: string;
}

export const KEPMEN_674_PDF_URL =
  "https://data-jdih.menpan.go.id/dokumen/2026kepmenpanrb674.pdf";

export const KEBUTUHAN_SPECS: KebutuhanSpec[] = [
  {
    id: "umum",
    label: "Kebutuhan Umum",
    shortLabel: "Umum",
    scope: "Pusat & Daerah",
    minTwk: 65,
    minTiu: 80,
    minTkp: 166,
    minTotal: 311,
    note: "Wajib memenuhi ketiga batas minimal subtes (TWK >= 65, TIU >= 80, TKP >= 166; kumulatif minimal 311).",
  },
  {
    id: "cumlaude",
    label: "Cum Laude (Lulusan Terbaik Dengan Pujian)",
    shortLabel: "Cum Laude",
    scope: "Pusat & Daerah",
    minTwk: null,
    minTiu: 85,
    minTkp: null,
    minTotal: 311,
    note: "Kumulatif SKD >= 311 dan TIU >= 85; tidak ada batas minimal per subtes untuk TWK dan TKP (S1/D4 PT & Prodi A/Unggul atau penyetaraan LN).",
  },
  {
    id: "diaspora",
    label: "Diaspora",
    shortLabel: "Diaspora",
    scope: "Pusat & Daerah",
    minTwk: null,
    minTiu: 85,
    minTkp: null,
    minTotal: 311,
    note: "Kumulatif SKD >= 311 dan TIU >= 85; tidak ada batas minimal per subtes untuk TWK dan TKP (WNI profesional di LN min. 2 tahun; dosen/peneliti/perekayasa min. S2 atau dokter spesialis).",
  },
  {
    id: "disabilitas",
    label: "Penyandang Disabilitas",
    shortLabel: "Disabilitas",
    scope: "Pusat & Daerah",
    minTwk: null,
    minTiu: 60,
    minTkp: null,
    minTotal: 286,
    note: "Kumulatif SKD >= 286 dan TIU >= 60; tidak ada batas minimal per subtes untuk TWK dan TKP. Durasi CAT 130 menit (SKD) / 120 menit (SKB) khusus sensorik netra.",
  },
  {
    id: "papua",
    label: "Putra/Putri Papua",
    shortLabel: "Putra/Putri Papua",
    scope: "Instansi Pusat",
    minTwk: null,
    minTiu: 60,
    minTkp: null,
    minTotal: 286,
    note: "Kumulatif SKD >= 286 dan TIU >= 60; tidak ada batas minimal per subtes untuk TWK dan TKP (khusus alokasi Instansi Pusat).",
  },
  {
    id: "olahragawan",
    label: "Olahragawan Berprestasi",
    shortLabel: "Olahragawan",
    scope: "Khusus Kemenpora",
    minTwk: null,
    minTiu: null,
    minTkp: null,
    minTotal: null,
    dynamicLowest: true,
    note: "Ambang batas menyesuaikan nilai terendah pelamar pada kategori kebutuhan khusus olahragawan berprestasi (khusus formasi Kemenpora, Permenpora 17/2023).",
  },
];

export interface SkdCheckItem {
  label: string;
  actual: number;
  required: number;
  passed: boolean;
}

export interface SkdEvaluationResult {
  spec: KebutuhanSpec;
  total: number;
  passed: boolean;
  isDynamic: boolean;
  statusLabel: string;
  checks: SkdCheckItem[];
}

export function getKebutuhanSpec(category: KebutuhanCategory): KebutuhanSpec {
  return KEBUTUHAN_SPECS.find((s) => s.id === category) ?? KEBUTUHAN_SPECS[0];
}

export function evaluateSkdKepmen674(
  category: KebutuhanCategory,
  scores: { twk: number; tiu: number; tkp: number }
): SkdEvaluationResult {
  const spec = getKebutuhanSpec(category);
  const total = scores.twk + scores.tiu + scores.tkp;

  if (spec.dynamicLowest) {
    return {
      spec,
      total,
      passed: true,
      isDynamic: true,
      statusLabel: `Ambang Batas Dinamis (${total}/550)`,
      checks: [],
    };
  }

  const checks: SkdCheckItem[] = [];
  if (spec.minTwk !== null) {
    checks.push({
      label: "TWK",
      actual: scores.twk,
      required: spec.minTwk,
      passed: scores.twk >= spec.minTwk,
    });
  }
  if (spec.minTiu !== null) {
    checks.push({
      label: "TIU",
      actual: scores.tiu,
      required: spec.minTiu,
      passed: scores.tiu >= spec.minTiu,
    });
  }
  if (spec.minTkp !== null) {
    checks.push({
      label: "TKP",
      actual: scores.tkp,
      required: spec.minTkp,
      passed: scores.tkp >= spec.minTkp,
    });
  }
  // For special categories without per-subtest TWK/TKP minimums, total cumulative check is primary
  if (spec.minTotal !== null && (spec.minTwk === null || spec.minTkp === null)) {
    checks.unshift({
      label: "Kumulatif SKD",
      actual: total,
      required: spec.minTotal,
      passed: total >= spec.minTotal,
    });
  }

  const passed = checks.every((c) => c.passed);
  const statusLabel = passed
    ? `Lulus PG ${spec.shortLabel} (${total}/550)`
    : `Belum Lulus PG ${spec.shortLabel} (${total}/550)`;

  return {
    spec,
    total,
    passed,
    isDynamic: false,
    statusLabel,
    checks,
  };
}
