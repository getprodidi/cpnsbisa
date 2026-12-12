/**
 * Official BKN CASN Nasional 2026 applicant & submission snapshot per instansi.
 * Current snapshot: Data hingga 11 Desember 2026 Pukul 12.30 WIB.
 * Previous snapshot: Data hingga 8 Desember 2026 Pukul 09.30 WIB.
 * Source: Infografis Resmi BKN (@BKNgoidofficial), "Jumlah Pelamar dan Submit Per Instansi".
 */

export const BKN_PELAMAR_2026_EVENT_ID = "01a1f6d0-b9de-7098-8ffc-ea929f5ad285";
export const BKN_PELAMAR_2026_AS_OF = "11 Desember 2026 pukul 12.30 WIB";
export const BKN_PELAMAR_2026_SHORT_AS_OF = "11 Des 2026 12.30 WIB";
export const BKN_PELAMAR_2026_PREV_AS_OF = "8 Des 2026 09.30 WIB";
export const BKN_PELAMAR_2026_SOURCE = "Infografis Resmi BKN (@BKNgoidofficial)";

export interface BknInstansiPelamarEntry {
  rank: number;
  prevRank: number;
  bknLabel: string;
  canonicalInstansi: string;
  pelamar: number;
  submit: number;
  prevPelamar: number;
  prevSubmit: number;
}

export interface InstansiPelamarSnapshot {
  rank: number;
  prevRank: number;
  rankDelta: number; // positive means climbed higher in popularity
  bknLabel: string;
  pelamar: number;
  submit: number;
  belumSubmit: number;
  submitPct: number;
  belumSubmitPct: number;
  prevPelamar: number;
  prevSubmit: number;
  pelamarDelta: number;
  pelamarDeltaPct: number;
  instansiKuota: number;
  pelamarPerKuota: number;
  submitPerKuota: number;
  asOf: string;
  prevAsOf: string;
}

export const BKN_PELAMAR_2026_ROWS: readonly BknInstansiPelamarEntry[] = [
  {
    rank: 1,
    prevRank: 1,
    bknLabel: "Kementerian Kehutanan",
    canonicalInstansi: "Kementerian Kehutanan",
    pelamar: 188965,
    submit: 93205,
    prevPelamar: 146865,
    prevSubmit: 64802,
  },
  {
    rank: 2,
    prevRank: 2,
    bknLabel: "Kementerian Imigrasi dan Pemasyarakatan",
    canonicalInstansi: "Kementerian Imigrasi dan Pemasyarakatan",
    pelamar: 156041,
    submit: 75737,
    prevPelamar: 114674,
    prevSubmit: 48644,
  },
  {
    rank: 3,
    prevRank: 3,
    bknLabel: "Kementerian Hukum",
    canonicalInstansi: "Kementerian Hukum",
    pelamar: 114905,
    submit: 62116,
    prevPelamar: 92694,
    prevSubmit: 45923,
  },
  {
    rank: 4,
    prevRank: 4,
    bknLabel: "Kementerian Hak Asasi Manusia",
    canonicalInstansi: "Kementerian Hak Asasi Manusia",
    pelamar: 91746,
    submit: 49375,
    prevPelamar: 73630,
    prevSubmit: 36008,
  },
  {
    rank: 5,
    prevRank: 5,
    bknLabel: "Badan Pusat Statistik",
    canonicalInstansi: "Badan Pusat Statistik",
    pelamar: 88167,
    submit: 42152,
    prevPelamar: 59562,
    prevSubmit: 24457,
  },
  {
    rank: 6,
    prevRank: 6,
    bknLabel: "Kementerian Pertanian",
    canonicalInstansi: "Kementerian Pertanian",
    pelamar: 64088,
    submit: 31117,
    prevPelamar: 47054,
    prevSubmit: 20119,
  },
  {
    rank: 7,
    prevRank: 9,
    bknLabel: "Kementerian Pendidikan Dasar dan Menengah",
    canonicalInstansi: "Kementerian Pendidikan Dasar dan Menengah",
    pelamar: 51824,
    submit: 17266,
    prevPelamar: 37433,
    prevSubmit: 9649,
  },
  {
    rank: 8,
    prevRank: 7,
    bknLabel: "Mahkamah Agung RI",
    canonicalInstansi: "Mahkamah Agung RI",
    pelamar: 51595,
    submit: 13292,
    prevPelamar: 41532,
    prevSubmit: 7781,
  },
  {
    rank: 9,
    prevRank: 8,
    bknLabel: "Badan Pengawasan Keuangan dan Pembangunan",
    canonicalInstansi: "Badan Pengawasan Keuangan dan Pembangunan",
    pelamar: 51390,
    submit: 26053,
    prevPelamar: 41156,
    prevSubmit: 18834,
  },
  {
    rank: 10,
    prevRank: 11,
    bknLabel: "Badan Gizi Nasional",
    canonicalInstansi: "Badan Gizi Nasional",
    pelamar: 44208,
    submit: 17680,
    prevPelamar: 33413,
    prevSubmit: 11234,
  },
  {
    rank: 11,
    prevRank: 10,
    bknLabel: "Kementerian Koperasi",
    canonicalInstansi: "Kementerian Koperasi",
    pelamar: 40428,
    submit: 21095,
    prevPelamar: 34138,
    prevSubmit: 16193,
  },
  {
    rank: 12,
    prevRank: 12,
    bknLabel: "Badan Pemeriksa Keuangan",
    canonicalInstansi: "Badan Pemeriksa Keuangan",
    pelamar: 35980,
    submit: 15032,
    prevPelamar: 31255,
    prevSubmit: 11451,
  },
  {
    rank: 13,
    prevRank: 13,
    bknLabel: "Kementerian Kelautan dan Perikanan",
    canonicalInstansi: "Kementerian Kelautan dan Perikanan",
    pelamar: 32731,
    submit: 16144,
    prevPelamar: 25172,
    prevSubmit: 11084,
  },
  {
    rank: 14,
    prevRank: 14,
    bknLabel: "Kementerian Kesehatan",
    canonicalInstansi: "Kementerian Kesehatan",
    pelamar: 27923,
    submit: 12190,
    prevPelamar: 20608,
    prevSubmit: 7843,
  },
  {
    rank: 15,
    prevRank: 20,
    bknLabel: "Kementerian Pendidikan Tinggi, Sains, dan Teknologi",
    canonicalInstansi: "Kementerian Pendidikan Tinggi, Sains, dan Teknologi",
    pelamar: 25658,
    submit: 8258,
    prevPelamar: 4698,
    prevSubmit: 573,
  },
  {
    rank: 16,
    prevRank: 15,
    bknLabel: "Kementerian Keuangan",
    canonicalInstansi: "Kementerian Keuangan",
    pelamar: 25610,
    submit: 12391,
    prevPelamar: 19279,
    prevSubmit: 8350,
  },
  {
    rank: 17,
    prevRank: 17,
    bknLabel: "Kementerian Agama",
    canonicalInstansi: "Kementerian Agama",
    pelamar: 20514,
    submit: 10441,
    prevPelamar: 15234,
    prevSubmit: 6748,
  },
  {
    rank: 18,
    prevRank: 16,
    bknLabel: "Badan Siber dan Sandi Negara",
    canonicalInstansi: "Badan Siber dan Sandi Negara",
    pelamar: 19605,
    submit: 3344,
    prevPelamar: 18192,
    prevSubmit: 2352,
  },
  {
    rank: 19,
    prevRank: 18,
    bknLabel: "Kepolisian Negara",
    canonicalInstansi: "Kepolisian Negara",
    pelamar: 12667,
    submit: 4192,
    prevPelamar: 10646,
    prevSubmit: 2760,
  },
  {
    rank: 20,
    prevRank: 19,
    bknLabel: "Kementerian Kependudukan Dan Pembangunan Keluarga/BKKBN",
    canonicalInstansi:
      "Kementerian Kependudukan Dan Pembangunan Keluarga/Badan Kependudukan Dan Keluarga Berencana Nasional",
    pelamar: 12257,
    submit: 4736,
    prevPelamar: 8549,
    prevSubmit: 2745,
  },
  {
    rank: 21,
    prevRank: 21,
    bknLabel: "Kejaksaan Republik Indonesia",
    canonicalInstansi: "Kejaksaan Republik Indonesia",
    pelamar: 5597,
    submit: 1401,
    prevPelamar: 4211,
    prevSubmit: 736,
  },
  {
    rank: 22,
    prevRank: 22,
    bknLabel: "Badan Intelijen Negara",
    canonicalInstansi: "Badan Intelijen Negara",
    pelamar: 4750,
    submit: 784,
    prevPelamar: 3555,
    prevSubmit: 399,
  },
  {
    rank: 23,
    prevRank: 23,
    bknLabel: "Kementerian Luar Negeri",
    canonicalInstansi: "Kementerian Luar Negeri",
    pelamar: 4167,
    submit: 1238,
    prevPelamar: 3033,
    prevSubmit: 766,
  },
] as const;

export const BKN_PELAMAR_2026_TOTALS = (() => {
  let totalPelamar = 0;
  let totalSubmit = 0;
  let prevTotalPelamar = 0;
  let prevTotalSubmit = 0;
  for (const row of BKN_PELAMAR_2026_ROWS) {
    totalPelamar += row.pelamar;
    totalSubmit += row.submit;
    prevTotalPelamar += row.prevPelamar;
    prevTotalSubmit += row.prevSubmit;
  }
  const pelamarDelta = totalPelamar - prevTotalPelamar;
  const pelamarDeltaPct =
    prevTotalPelamar > 0 ? Math.round((pelamarDelta / prevTotalPelamar) * 1000) / 10 : 0;
  return {
    totalPelamar,
    totalSubmit,
    belumSubmit: Math.max(0, totalPelamar - totalSubmit),
    prevTotalPelamar,
    prevTotalSubmit,
    pelamarDelta,
    pelamarDeltaPct,
    submitPct: totalPelamar > 0 ? Math.round((totalSubmit / totalPelamar) * 1000) / 10 : 0,
    instansiCount: BKN_PELAMAR_2026_ROWS.length,
    asOf: BKN_PELAMAR_2026_AS_OF,
    shortAsOf: BKN_PELAMAR_2026_SHORT_AS_OF,
    prevAsOf: BKN_PELAMAR_2026_PREV_AS_OF,
    source: BKN_PELAMAR_2026_SOURCE,
  };
})();

const BY_NORMALIZED_NAME = new Map<string, BknInstansiPelamarEntry>();
for (const row of BKN_PELAMAR_2026_ROWS) {
  BY_NORMALIZED_NAME.set(row.canonicalInstansi.toLowerCase(), row);
  BY_NORMALIZED_NAME.set(row.bknLabel.toLowerCase(), row);
}

export function isCasnNasional2026Event(eventId: string | null | undefined): boolean {
  return eventId === BKN_PELAMAR_2026_EVENT_ID;
}

export function findBknPelamarByInstansi(
  instansiName: string,
  eventId?: string | null
): BknInstansiPelamarEntry | null {
  if (eventId && !isCasnNasional2026Event(eventId)) return null;
  const key = instansiName.trim().toLowerCase();
  if (!key) return null;
  return BY_NORMALIZED_NAME.get(key) ?? null;
}

export function buildInstansiPelamarSnapshot(
  instansiName: string,
  instansiKuota: number,
  eventId?: string | null
): InstansiPelamarSnapshot | null {
  const entry = findBknPelamarByInstansi(instansiName, eventId);
  if (!entry) return null;
  const safeKuota = Math.max(1, instansiKuota);
  const submitPct = entry.pelamar > 0 ? Math.round((entry.submit / entry.pelamar) * 1000) / 10 : 0;
  const belumSubmit = Math.max(0, entry.pelamar - entry.submit);
  const belumSubmitPct = Math.round((100 - submitPct) * 10) / 10;
  const pelamarDelta = entry.pelamar - entry.prevPelamar;
  const pelamarDeltaPct =
    entry.prevPelamar > 0 ? Math.round((pelamarDelta / entry.prevPelamar) * 1000) / 10 : 0;
  return {
    rank: entry.rank,
    prevRank: entry.prevRank,
    rankDelta: entry.prevRank - entry.rank,
    bknLabel: entry.bknLabel,
    pelamar: entry.pelamar,
    submit: entry.submit,
    belumSubmit,
    submitPct,
    belumSubmitPct,
    prevPelamar: entry.prevPelamar,
    prevSubmit: entry.prevSubmit,
    pelamarDelta,
    pelamarDeltaPct,
    instansiKuota,
    pelamarPerKuota: Math.round((entry.pelamar / safeKuota) * 10) / 10,
    submitPerKuota: Math.round((entry.submit / safeKuota) * 10) / 10,
    asOf: BKN_PELAMAR_2026_AS_OF,
    prevAsOf: BKN_PELAMAR_2026_PREV_AS_OF,
  };
}
