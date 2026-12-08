const LOGO_RULES: Array<{ match: string[]; file: string }> = [
  { match: ["badan gizi nasional"], file: "/logos/instansi/bgn.png" },
  { match: ["badan intelijen negara"], file: "/logos/instansi/bin.png" },
  { match: ["badan pengawasan keuangan dan pembangunan", "bpkp"], file: "/logos/instansi/bpkp.png" },
  { match: ["badan pemeriksa keuangan", "bpk"], file: "/logos/instansi/bpk.png" },
  { match: ["badan pusat statistik", "bps"], file: "/logos/instansi/bps.png" },
  { match: ["badan siber dan sandi negara", "bssn"], file: "/logos/instansi/bssn.png" },
  { match: ["kejaksaan"], file: "/logos/instansi/kejaksaan.png" },
  { match: ["kementerian agama"], file: "/logos/instansi/kemenag.png" },
  { match: ["hak asasi manusia"], file: "/logos/instansi/kemenham.png" },
  { match: ["imigrasi dan pemasyarakatan"], file: "/logos/instansi/kemenimipas.png" },
  { match: ["kementerian hukum"], file: "/logos/instansi/kemenkum.png" },
  { match: ["kementerian kehutanan"], file: "/logos/instansi/kemenhut.png" },
  { match: ["kelautan dan perikanan"], file: "/logos/instansi/kkp.png" },
  { match: ["kependudukan", "bkkbn"], file: "/logos/instansi/bkkbn.png" },
  { match: ["kementerian kesehatan"], file: "/logos/instansi/kemenkes.png" },
  { match: ["kementerian keuangan"], file: "/logos/instansi/kemenkeu.png" },
  { match: ["kementerian koperasi"], file: "/logos/instansi/kemenkop.png" },
  { match: ["kementerian luar negeri"], file: "/logos/instansi/kemenlu.png" },
  { match: ["pendidikan dasar dan menengah", "kemendikdasmen"], file: "/logos/instansi/kemendikdasmen.png" },
  {
    match: ["pendidikan tinggi, sains, dan teknologi", "pendidikan tinggi", "kemdiktisaintek", "kemendikti"],
    file: "/logos/instansi/kemdiktisaintek.png",
  },
  { match: ["kementerian pertanian"], file: "/logos/instansi/kementan.png" },
  { match: ["kepolisian negara", "polri"], file: "/logos/instansi/polri.png" },
  { match: ["mahkamah agung"], file: "/logos/instansi/ma.png" },
  { match: ["kementerian sosial"], file: "/logos/instansi/kemensos.png" },
];

export function getInstansiLogoPath(name: string): string | null {
  const low = String(name || "").trim().toLowerCase();
  if (!low) return null;
  for (const rule of LOGO_RULES) {
    if (rule.match.some((kw) => low.includes(kw))) {
      return rule.file;
    }
  }
  return null;
}

export function getInstansiAbbr(name: string): string {
  const words = name
    .replace(/[^a-zA-Z0-9\s]/g, " ")
    .split(/\s+/)
    .filter((w) => w.length > 0 && !["dan", "di", "ke", "dari", "republik", "indonesia"].includes(w.toLowerCase()));
  if (words.length === 0) return "IN";
  if (words.length === 1) return words[0].slice(0, 2).toUpperCase();
  return (words[0][0] + words[1][0]).toUpperCase();
}

const FALLBACK_COLORS = [
  "bg-[#117560] text-white",
  "bg-[#0F766E] text-white",
  "bg-[#7C3AED] text-white",
  "bg-[#B45309] text-white",
  "bg-[#BE123C] text-white",
  "bg-[#0369A1] text-white",
];

export function getInstansiFallbackColor(name: string): string {
  let sum = 0;
  for (let i = 0; i < name.length; i++) sum = (sum + name.charCodeAt(i) * (i + 1)) % 997;
  return FALLBACK_COLORS[sum % FALLBACK_COLORS.length];
}
