/**
 * Official BKN CASN Nasional 2026 applicant & submission snapshot per instansi.
 * Source: Infografis Resmi BKN (@BKNgoidofficial), "Jumlah Pelamar dan Submit Per Instansi",
 * Data hingga 4 Desember 2026 Pukul 11.00 WIB.
 */

export const BKN_PELAMAR_2026_EVENT_ID = "01a1f6d0-b9de-7098-8ffc-ea929f5ad285";
export const BKN_PELAMAR_2026_AS_OF = "4 Desember 2026 pukul 11.00 WIB";
export const BKN_PELAMAR_2026_SHORT_AS_OF = "4 Des 2026 11.00 WIB";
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
    pelamar: 97788,
    submit: 36262,
  },
  {
    rank: 2,
    bknLabel: "Kementerian Hukum",
    canonicalInstansi: "Kementerian Hukum",
    pelamar: 67288,
    submit: 28817,
  },
  {
    rank: 3,
    bknLabel: "Kementerian Hak Asasi Manusia",
    canonicalInstansi: "Kementerian Hak Asasi Manusia",
    pelamar: 51403,
    submit: 21761,
  },
  {
    rank: 4,
    bknLabel: "Kementerian Imigrasi dan Pemasyarakatan",
    canonicalInstansi: "Kementerian Imigrasi dan Pemasyarakatan",
    pelamar: 62059,
    submit: 20454,
  },
  {
    rank: 5,
    bknLabel: "Badan Pengawasan Keuangan dan Pembangunan",
    canonicalInstansi: "Badan Pengawasan Keuangan dan Pembangunan",
    pelamar: 29724,
    submit: 11784,
  },
  {
    rank: 6,
    bknLabel: "Kementerian Koperasi",
    canonicalInstansi: "Kementerian Koperasi",
    pelamar: 27315,
    submit: 11208,
  },
  {
    rank: 7,
    bknLabel: "Kementerian Pertanian",
    canonicalInstansi: "Kementerian Pertanian",
    pelamar: 26942,
    submit: 9456,
  },
  {
    rank: 8,
    bknLabel: "Badan Pusat Statistik",
    canonicalInstansi: "Badan Pusat Statistik",
    pelamar: 28378,
    submit: 9191,
  },
  {
    rank: 9,
    bknLabel: "Badan Pemeriksa Keuangan",
    canonicalInstansi: "Badan Pemeriksa Keuangan",
    pelamar: 25861,
    submit: 7770,
  },
  {
    rank: 10,
    bknLabel: "Kementerian Kelautan dan Perikanan",
    canonicalInstansi: "Kementerian Kelautan dan Perikanan",
    pelamar: 16415,
    submit: 6169,
  },
  {
    rank: 11,
    bknLabel: "Badan Gizi Nasional",
    canonicalInstansi: "Badan Gizi Nasional",
    pelamar: 21353,
    submit: 5639,
  },
  {
    rank: 12,
    bknLabel: "Kementerian Keuangan",
    canonicalInstansi: "Kementerian Keuangan",
    pelamar: 11426,
    submit: 4093,
  },
  {
    rank: 13,
    bknLabel: "Mahkamah Agung RI",
    canonicalInstansi: "Mahkamah Agung RI",
    pelamar: 29982,
    submit: 4013,
  },
  {
    rank: 14,
    bknLabel: "Kementerian Kesehatan",
    canonicalInstansi: "Kementerian Kesehatan",
    pelamar: 12074,
    submit: 3577,
  },
  {
    rank: 15,
    bknLabel: "Kementerian Pendidikan Dasar dan Menengah",
    canonicalInstansi: "Kementerian Pendidikan Dasar dan Menengah",
    pelamar: 18442,
    submit: 3242,
  },
  {
    rank: 16,
    bknLabel: "Kementerian Agama",
    canonicalInstansi: "Kementerian Agama",
    pelamar: 8395,
    submit: 3049,
  },
  {
    rank: 17,
    bknLabel: "Kepolisian Negara",
    canonicalInstansi: "Kepolisian Negara",
    pelamar: 8329,
    submit: 1698,
  },
  {
    rank: 18,
    bknLabel: "Badan Siber dan Sandi Negara",
    canonicalInstansi: "Badan Siber dan Sandi Negara",
    pelamar: 16337,
    submit: 1426,
  },
  {
    rank: 19,
    bknLabel: "Kementerian Kependudukan Dan Pembangunan Keluarga/BKKBN",
    canonicalInstansi:
      "Kementerian Kependudukan Dan Pembangunan Keluarga/Badan Kependudukan Dan Keluarga Berencana Nasional",
    pelamar: 4641,
    submit: 1024,
  },
  {
    rank: 20,
    bknLabel: "Kejaksaan Republik Indonesia",
    canonicalInstansi: "Kejaksaan Republik Indonesia",
    pelamar: 2811,
    submit: 345,
  },
  {
    rank: 21,
    bknLabel: "Kementerian Luar Negeri",
    canonicalInstansi: "Kementerian Luar Negeri",
    pelamar: 1620,
    submit: 294,
  },
  {
    rank: 22,
    bknLabel: "Badan Intelijen Negara",
    canonicalInstansi: "Badan Intelijen Negara",
    pelamar: 1963,
    submit: 154,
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
