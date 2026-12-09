import { BKN_PELAMAR_2026_ROWS } from "./bkn-pelamar-2026";
import { INSTANSI_SEO_LIST } from "./seo-catalog";

const ALIAS_MAP: Record<string, string> = {
  // Common Indonesian abbreviations & typos observed in user profiles
  kemenkeu: "Kementerian Keuangan",
  "kementrian keuangan": "Kementerian Keuangan",
  "kementerian keuangan ri": "Kementerian Keuangan",
  kemenkum: "Kementerian Hukum",
  "kementrian hukum": "Kementerian Hukum",
  "kemenkumham": "Kementerian Hukum",
  kemenham: "Kementerian Hak Asasi Manusia",
  "kementrian ham": "Kementerian Hak Asasi Manusia",
  "kementrian hak asasi manusia": "Kementerian Hak Asasi Manusia",
  kemenimipas: "Kementerian Imigrasi dan Pemasyarakatan",
  "kementrian imigrasi dan pemasyarakatan": "Kementerian Imigrasi dan Pemasyarakatan",
  "kementrian imigrasi": "Kementerian Imigrasi dan Pemasyarakatan",
  kemenhut: "Kementerian Kehutanan",
  "kementrian kehutanan": "Kementerian Kehutanan",
  kementan: "Kementerian Pertanian",
  "kementrian pertanian": "Kementerian Pertanian",
  kemenkes: "Kementerian Kesehatan",
  "kementrian kesehatan": "Kementerian Kesehatan",
  kemenag: "Kementerian Agama",
  "kementrian agama": "Kementerian Agama",
  kemendikdasmen: "Kementerian Pendidikan Dasar dan Menengah",
  "kementrian pendidikan dasar dan menengah": "Kementerian Pendidikan Dasar dan Menengah",
  kemdiktisaintek: "Kementerian Pendidikan Tinggi, Sains, dan Teknologi",
  kemendiktisaintek: "Kementerian Pendidikan Tinggi, Sains, dan Teknologi",
  "kementrian pendidikan tinggi sains dan teknologi":
    "Kementerian Pendidikan Tinggi, Sains, dan Teknologi",
  kkp: "Kementerian Kelautan dan Perikanan",
  "kementrian kelautan dan perikanan": "Kementerian Kelautan dan Perikanan",
  kemenkop: "Kementerian Koperasi",
  "kementrian koperasi": "Kementerian Koperasi",
  kemlu: "Kementerian Luar Negeri",
  kemenlu: "Kementerian Luar Negeri",
  "kementrian luar negeri": "Kementerian Luar Negeri",
  bkkbn:
    "Kementerian Kependudukan Dan Pembangunan Keluarga/Badan Kependudukan Dan Keluarga Berencana Nasional",
  kemendukbangga:
    "Kementerian Kependudukan Dan Pembangunan Keluarga/Badan Kependudukan Dan Keluarga Berencana Nasional",
  bgn: "Badan Gizi Nasional",
  bps: "Badan Pusat Statistik",
  "bps ri": "Badan Pusat Statistik",
  bpk: "Badan Pemeriksa Keuangan",
  "bpk ri": "Badan Pemeriksa Keuangan",
  bpkp: "Badan Pengawasan Keuangan dan Pembangunan",
  bin: "Badan Intelijen Negara",
  bssn: "Badan Siber dan Sandi Negara",
  kejaksaan: "Kejaksaan Republik Indonesia",
  "kejaksaan ri": "Kejaksaan Republik Indonesia",
  kejagung: "Kejaksaan Republik Indonesia",
  ma: "Mahkamah Agung RI",
  "mahkamah agung": "Mahkamah Agung RI",
  "mahkamah agung republik indonesia": "Mahkamah Agung RI",
  polri: "Kepolisian Negara",
  "kepolisian negara ri": "Kepolisian Negara",
  "kepolisian negara republik indonesia": "Kepolisian Negara",
};

function cleanKey(value: string): string {
  return value
    .toLowerCase()
    .replace(/kementrian/g, "kementerian")
    .replace(/[.,/()\-_]+/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

const CANONICAL_INDEX = new Map<string, string>();
for (const row of BKN_PELAMAR_2026_ROWS) {
  CANONICAL_INDEX.set(cleanKey(row.canonicalInstansi), row.canonicalInstansi);
  CANONICAL_INDEX.set(cleanKey(row.bknLabel), row.canonicalInstansi);
}
for (const entry of INSTANSI_SEO_LIST) {
  CANONICAL_INDEX.set(cleanKey(entry.canonicalName), entry.canonicalName);
  CANONICAL_INDEX.set(cleanKey(entry.shortName), entry.canonicalName);
  CANONICAL_INDEX.set(cleanKey(entry.slug), entry.canonicalName);
}

/**
 * Normalizes known typos/abbreviations of the 23 official CASN 2026 agencies
 * to their canonical BKN name. Unknown agencies (e.g., Pemda) are returned
 * cleanly trimmed without alteration.
 */
export function normalizeTargetInstansi(raw: string | null | undefined): string | null {
  if (!raw) return null;
  const trimmed = raw.trim().replace(/\s+/g, " ");
  if (!trimmed) return null;

  const lower = trimmed.toLowerCase();
  if (ALIAS_MAP[lower]) return ALIAS_MAP[lower];

  const normalizedKey = cleanKey(trimmed);
  if (ALIAS_MAP[normalizedKey]) return ALIAS_MAP[normalizedKey];

  const direct = CANONICAL_INDEX.get(normalizedKey);
  if (direct) return direct;

  return trimmed;
}
