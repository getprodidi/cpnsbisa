/**
 * Official BKN CASN Nasional 2026 applicant & submission snapshot per instansi.
 * Source: Infografis Resmi BKN (@BKNgoidofficial), "Jumlah Pelamar dan Submit Per Instansi",
 * Data hingga 11 Desember 2026 Pukul 12.30 WIB.
 */

export const BKN_PELAMAR_2026_EVENT_ID = "01a1f6d0-b9de-7098-8ffc-ea929f5ad285";
export const BKN_PELAMAR_2026_AS_OF = "11 Desember 2026 pukul 12.30 WIB";
export const BKN_PELAMAR_2026_SHORT_AS_OF = "11 Des 2026 12.30 WIB";
export const BKN_PELAMAR_2026_SOURCE = "Infografis Resmi BKN (@BKNgoidofficial)";

export interface BknInstansiPelamarEntry {
  rank: number;
  bknLabel: string;
  canonicalInstansi: string;
  pelamar: number;
  submit: number;
}

export interface InstansiPelamarSnapshot {
  rank: number;
  bknLabel: string;
  pelamar: number;
  submit: number;
  submitPct: number;
  instansiKuota: number;
  pelamarPerKuota: number;
  submitPerKuota: number;
  asOf: string;
}

export const BKN_PELAMAR_2026_ROWS: readonly BknInstansiPelamarEntry[] = [
  {
    rank: 1,
    bknLabel: "Kementerian Kehutanan",
    canonicalInstansi: "Kementerian Kehutanan",
    pelamar: 188965,
    submit: 93205,
  },
  {
    rank: 2,
    bknLabel: "Kementerian Imigrasi dan Pemasyarakatan",
    canonicalInstansi: "Kementerian Imigrasi dan Pemasyarakatan",
    pelamar: 156041,
    submit: 75737,
  },
  {
    rank: 3,
    bknLabel: "Kementerian Hukum",
    canonicalInstansi: "Kementerian Hukum",
    pelamar: 114905,
    submit: 62116,
  },
  {
    rank: 4,
    bknLabel: "Kementerian Hak Asasi Manusia",
    canonicalInstansi: "Kementerian Hak Asasi Manusia",
    pelamar: 91746,
    submit: 49375,
  },
  {
    rank: 5,
    bknLabel: "Badan Pusat Statistik",
    canonicalInstansi: "Badan Pusat Statistik",
    pelamar: 88167,
    submit: 42152,
  },
  {
    rank: 6,
    bknLabel: "Kementerian Pertanian",
    canonicalInstansi: "Kementerian Pertanian",
    pelamar: 64088,
    submit: 31117,
  },
  {
    rank: 7,
    bknLabel: "Kementerian Pendidikan Dasar dan Menengah",
    canonicalInstansi: "Kementerian Pendidikan Dasar dan Menengah",
    pelamar: 51824,
    submit: 17266,
  },
  {
    rank: 8,
    bknLabel: "Mahkamah Agung RI",
    canonicalInstansi: "Mahkamah Agung RI",
    pelamar: 51595,
    submit: 13292,
  },
  {
    rank: 9,
    bknLabel: "Badan Pengawasan Keuangan dan Pembangunan",
    canonicalInstansi: "Badan Pengawasan Keuangan dan Pembangunan",
    pelamar: 51390,
    submit: 26053,
  },
  {
    rank: 10,
    bknLabel: "Badan Gizi Nasional",
    canonicalInstansi: "Badan Gizi Nasional",
    pelamar: 44208,
    submit: 17680,
  },
  {
    rank: 11,
    bknLabel: "Kementerian Koperasi",
    canonicalInstansi: "Kementerian Koperasi",
    pelamar: 40428,
    submit: 21095,
  },
  {
    rank: 12,
    bknLabel: "Badan Pemeriksa Keuangan",
    canonicalInstansi: "Badan Pemeriksa Keuangan",
    pelamar: 35980,
    submit: 15032,
  },
  {
    rank: 13,
    bknLabel: "Kementerian Kelautan dan Perikanan",
    canonicalInstansi: "Kementerian Kelautan dan Perikanan",
    pelamar: 32731,
    submit: 16144,
  },
  {
    rank: 14,
    bknLabel: "Kementerian Kesehatan",
    canonicalInstansi: "Kementerian Kesehatan",
    pelamar: 27923,
    submit: 12190,
  },
  {
    rank: 15,
    bknLabel: "Kementerian Pendidikan Tinggi, Sains, dan Teknologi",
    canonicalInstansi: "Kementerian Pendidikan Tinggi, Sains, dan Teknologi",
    pelamar: 25658,
    submit: 8258,
  },
  {
    rank: 16,
    bknLabel: "Kementerian Keuangan",
    canonicalInstansi: "Kementerian Keuangan",
    pelamar: 25610,
    submit: 12391,
  },
  {
    rank: 17,
    bknLabel: "Kementerian Agama",
    canonicalInstansi: "Kementerian Agama",
    pelamar: 20514,
    submit: 10441,
  },
  {
    rank: 18,
    bknLabel: "Badan Siber dan Sandi Negara",
    canonicalInstansi: "Badan Siber dan Sandi Negara",
    pelamar: 19605,
    submit: 3344,
  },
  {
    rank: 19,
    bknLabel: "Kepolisian Negara",
    canonicalInstansi: "Kepolisian Negara",
    pelamar: 12667,
    submit: 4192,
  },
  {
    rank: 20,
    bknLabel: "Kementerian Kependudukan Dan Pembangunan Keluarga/BKKBN",
    canonicalInstansi:
      "Kementerian Kependudukan Dan Pembangunan Keluarga/Badan Kependudukan Dan Keluarga Berencana Nasional",
    pelamar: 12257,
    submit: 4736,
  },
  {
    rank: 21,
    bknLabel: "Kejaksaan Republik Indonesia",
    canonicalInstansi: "Kejaksaan Republik Indonesia",
    pelamar: 5597,
    submit: 1401,
  },
  {
    rank: 22,
    bknLabel: "Badan Intelijen Negara",
    canonicalInstansi: "Badan Intelijen Negara",
    pelamar: 4750,
    submit: 784,
  },
  {
    rank: 23,
    bknLabel: "Kementerian Luar Negeri",
    canonicalInstansi: "Kementerian Luar Negeri",
    pelamar: 4167,
    submit: 1238,
  },
] as const;

export const BKN_PELAMAR_2026_TOTALS = (() => {
  let totalPelamar = 0;
  let totalSubmit = 0;
  for (const row of BKN_PELAMAR_2026_ROWS) {
    totalPelamar += row.pelamar;
    totalSubmit += row.submit;
  }
  return {
    totalPelamar,
    totalSubmit,
    submitPct: totalPelamar > 0 ? Math.round((totalSubmit / totalPelamar) * 1000) / 10 : 0,
    instansiCount: BKN_PELAMAR_2026_ROWS.length,
    asOf: BKN_PELAMAR_2026_AS_OF,
    shortAsOf: BKN_PELAMAR_2026_SHORT_AS_OF,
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
  return {
    rank: entry.rank,
    bknLabel: entry.bknLabel,
    pelamar: entry.pelamar,
    submit: entry.submit,
    submitPct: entry.pelamar > 0 ? Math.round((entry.submit / entry.pelamar) * 1000) / 10 : 0,
    instansiKuota,
    pelamarPerKuota: Math.round((entry.pelamar / safeKuota) * 10) / 10,
    submitPerKuota: Math.round((entry.submit / safeKuota) * 10) / 10,
    asOf: BKN_PELAMAR_2026_AS_OF,
  };
}
