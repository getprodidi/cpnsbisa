export type GolonganCode =
  | "II/a"
  | "II/b"
  | "II/c"
  | "II/d"
  | "III/a"
  | "III/b"
  | "III/c"
  | "III/d"
  | "IV/a";

export interface GolonganSpec {
  code: GolonganCode;
  pangkat: string;
  pendidikanUmum: string;
  tunjanganUmum: number;
  mkgTable: Array<{ mkg: number; gajiPokok: number }>;
}

/**
 * Lampiran Peraturan Pemerintah Republik Indonesia Nomor 5 Tahun 2024
 * tentang Perubahan Kesembilan Belas atas PP No. 7 Tahun 1977 tentang Peraturan Gaji PNS.
 */
export const PP5_2024_GOLONGAN: GolonganSpec[] = [
  {
    code: "II/a",
    pangkat: "Pengatur Muda",
    pendidikanUmum: "SMA / SMK / Sederajat",
    tunjanganUmum: 180000,
    mkgTable: [
      { mkg: 0, gajiPokok: 2184000 },
      { mkg: 1, gajiPokok: 2218400 },
      { mkg: 3, gajiPokok: 2288200 },
      { mkg: 5, gajiPokok: 2360300 },
      { mkg: 7, gajiPokok: 2434600 },
      { mkg: 9, gajiPokok: 2511300 },
      { mkg: 11, gajiPokok: 2590400 },
    ],
  },
  {
    code: "II/b",
    pangkat: "Pengatur Muda Tk. I",
    pendidikanUmum: "D-II / Sederajat",
    tunjanganUmum: 180000,
    mkgTable: [
      { mkg: 3, gajiPokok: 2385000 },
      { mkg: 5, gajiPokok: 2460100 },
      { mkg: 7, gajiPokok: 2537600 },
      { mkg: 9, gajiPokok: 2617500 },
      { mkg: 11, gajiPokok: 2700000 },
    ],
  },
  {
    code: "II/c",
    pangkat: "Pengatur",
    pendidikanUmum: "D-III / Ahli Madya",
    tunjanganUmum: 180000,
    mkgTable: [
      { mkg: 3, gajiPokok: 2485900 },
      { mkg: 5, gajiPokok: 2564200 },
      { mkg: 7, gajiPokok: 2645000 },
      { mkg: 9, gajiPokok: 2728300 },
      { mkg: 11, gajiPokok: 2814200 },
    ],
  },
  {
    code: "II/d",
    pangkat: "Pengatur Tk. I",
    pendidikanUmum: "Lanjutan Golongan II",
    tunjanganUmum: 180000,
    mkgTable: [
      { mkg: 3, gajiPokok: 2591100 },
      { mkg: 5, gajiPokok: 2672700 },
      { mkg: 7, gajiPokok: 2756800 },
      { mkg: 9, gajiPokok: 2843700 },
      { mkg: 11, gajiPokok: 2933200 },
    ],
  },
  {
    code: "III/a",
    pangkat: "Penata Muda",
    pendidikanUmum: "S-1 / D-IV (Umum CPNS)",
    tunjanganUmum: 185000,
    mkgTable: [
      { mkg: 0, gajiPokok: 2785700 },
      { mkg: 2, gajiPokok: 2873500 },
      { mkg: 4, gajiPokok: 2964000 },
      { mkg: 6, gajiPokok: 3057300 },
      { mkg: 8, gajiPokok: 3153600 },
      { mkg: 10, gajiPokok: 3252900 },
      { mkg: 12, gajiPokok: 3355400 },
    ],
  },
  {
    code: "III/b",
    pangkat: "Penata Muda Tk. I",
    pendidikanUmum: "S-2 / Profesi (Dokter, Apoteker, Ners)",
    tunjanganUmum: 185000,
    mkgTable: [
      { mkg: 0, gajiPokok: 2903600 },
      { mkg: 2, gajiPokok: 2995000 },
      { mkg: 4, gajiPokok: 3089300 },
      { mkg: 6, gajiPokok: 3186600 },
      { mkg: 8, gajiPokok: 3287000 },
      { mkg: 10, gajiPokok: 3390500 },
      { mkg: 12, gajiPokok: 3497300 },
    ],
  },
  {
    code: "III/c",
    pangkat: "Penata",
    pendidikanUmum: "S-3 / Doktor",
    tunjanganUmum: 185000,
    mkgTable: [
      { mkg: 0, gajiPokok: 3026400 },
      { mkg: 2, gajiPokok: 3121700 },
      { mkg: 4, gajiPokok: 3220000 },
      { mkg: 6, gajiPokok: 3321400 },
      { mkg: 8, gajiPokok: 3426000 },
      { mkg: 10, gajiPokok: 3533900 },
    ],
  },
  {
    code: "III/d",
    pangkat: "Penata Tk. I",
    pendidikanUmum: "Lanjutan Golongan III",
    tunjanganUmum: 185000,
    mkgTable: [
      { mkg: 0, gajiPokok: 3154400 },
      { mkg: 2, gajiPokok: 3253700 },
      { mkg: 4, gajiPokok: 3356200 },
      { mkg: 6, gajiPokok: 3461900 },
      { mkg: 8, gajiPokok: 3571000 },
      { mkg: 10, gajiPokok: 3683400 },
    ],
  },
  {
    code: "IV/a",
    pangkat: "Pembina",
    pendidikanUmum: "Lanjutan Golongan IV",
    tunjanganUmum: 190000,
    mkgTable: [
      { mkg: 0, gajiPokok: 3287800 },
      { mkg: 2, gajiPokok: 3391400 },
      { mkg: 4, gajiPokok: 3498200 },
      { mkg: 6, gajiPokok: 3608400 },
      { mkg: 8, gajiPokok: 3722000 },
      { mkg: 10, gajiPokok: 3839200 },
    ],
  },
];

export interface TukinPreset {
  id: string;
  label: string;
  amount: number;
  note: string;
}

export const TUKIN_ILLUSTRATIVE_PRESETS: TukinPreset[] = [
  {
    id: "none",
    label: "Gaji Pokok + Melekat Saja (Rp0)",
    amount: 0,
    note: "Menampilkan komponen gaji tetap tanpa Tukin/TPP.",
  },
  {
    id: "pemda-kab",
    label: "Ilustrasi TPP Pemda Kab/Kota (Rp2,5 jt)",
    amount: 2500000,
    note: "Contoh ilustrasi; nominal aktual mengikuti Pergub/Perbup daerah.",
  },
  {
    id: "kl-7",
    label: "Ilustrasi Tukin K/L Kelas 7 (Rp3,91 jt)",
    amount: 3915950,
    note: "Contoh kisaran jabatan Pelaksana / Ahli Pertama di K/L umum.",
  },
  {
    id: "kl-8",
    label: "Ilustrasi Tukin K/L Kelas 8 (Rp4,59 jt)",
    amount: 4595150,
    note: "Contoh kisaran jabatan Ahli Pertama tertentu di K/L pusat.",
  },
  {
    id: "kl-tinggi",
    label: "Ilustrasi K/L Khusus / Pemprov Besar (Rp8,5 jt)",
    amount: 8500000,
    note: "Contoh kisaran instansi bertukin tinggi; ubah angka di bawah sesuai instansi.",
  },
];

export const TUNJANGAN_BERAS_PER_JIWA = 72420; // 10 kg x Rp7.242/kg

export interface GajiCalcInput {
  golongan: GolonganCode;
  mkg: number;
  menikah: boolean;
  jumlahAnak: 0 | 1 | 2;
  tunjanganJabatanCustom: number | null;
  tukinAmount: number;
  tukinCpnsPct: 80 | 100;
}

export interface GajiBreakdown {
  gajiPokok: number;
  tunjanganPasangan: number;
  tunjanganAnak: number;
  tunjanganBeras: number;
  tunjanganUmumAtauJabatan: number;
  tukin: number;
  totalKotor: number;
  potonganIwp: number;
  potonganBpjs: number;
  totalPotongan: number;
  takeHomePay: number;
}

export function calculatePnsSalary(input: GajiCalcInput): {
  spec: GolonganSpec;
  pnsFull: GajiBreakdown;
  cpns80: GajiBreakdown;
} {
  const spec =
    PP5_2024_GOLONGAN.find((g) => g.code === input.golongan) ?? PP5_2024_GOLONGAN[4];
  const mkgRow =
    spec.mkgTable.find((row) => row.mkg === input.mkg) ?? spec.mkgTable[0];

  const baseGaji = mkgRow.gajiPokok;
  const jiwa = 1 + (input.menikah ? 1 : 0) + input.jumlahAnak;
  const tunjJabatan =
    input.tunjanganJabatanCustom !== null && input.tunjanganJabatanCustom >= 0
      ? input.tunjanganJabatanCustom
      : spec.tunjanganUmum;
  const cleanTukin = Math.max(0, Math.round(input.tukinAmount));

  const build = (factor: number, tukinFactor: number): GajiBreakdown => {
    const gajiPokok = Math.round(baseGaji * factor);
    const tunjanganPasangan = input.menikah ? Math.round(gajiPokok * 0.1) : 0;
    const tunjanganAnak = Math.round(gajiPokok * 0.02 * input.jumlahAnak);
    const tunjanganBeras = jiwa * TUNJANGAN_BERAS_PER_JIWA;
    const tunjanganUmumAtauJabatan = Math.round(tunjJabatan * factor);
    const tukin = Math.round(cleanTukin * tukinFactor);

    const totalKotor =
      gajiPokok +
      tunjanganPasangan +
      tunjanganAnak +
      tunjanganBeras +
      tunjanganUmumAtauJabatan +
      tukin;

    // IWP 8% (Pensiun 4,75% + THT 3,25%) atas Gaji Pokok + Tunjangan Keluarga
    const basisIwp = gajiPokok + tunjanganPasangan + tunjanganAnak;
    const potonganIwp = Math.round(basisIwp * 0.08);

    // BPJS Kesehatan 1% atas gaji tetap + tunjangan jabatan/umum (maks dasar upah Rp12.000.000)
    const basisBpjs = Math.min(12000000, basisIwp + tunjanganUmumAtauJabatan);
    const potonganBpjs = Math.round(basisBpjs * 0.01);

    const totalPotongan = potonganIwp + potonganBpjs;
    const takeHomePay = Math.max(0, totalKotor - totalPotongan);

    return {
      gajiPokok,
      tunjanganPasangan,
      tunjanganAnak,
      tunjanganBeras,
      tunjanganUmumAtauJabatan,
      tukin,
      totalKotor,
      potonganIwp,
      potonganBpjs,
      totalPotongan,
      takeHomePay,
    };
  };

  return {
    spec,
    pnsFull: build(1, 1),
    cpns80: build(0.8, input.tukinCpnsPct / 100),
  };
}
