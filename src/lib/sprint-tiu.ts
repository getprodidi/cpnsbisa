export type SprintDeckId = "campuran" | "pecahan" | "ejoty" | "tanda" | "silogisme";

export interface SprintDeckMeta {
  id: SprintDeckId;
  label: string;
  shortDesc: string;
  targetSec: number;
}

export interface SprintQuestion {
  id: string;
  deck: Exclude<SprintDeckId, "campuran">;
  badge: string;
  prompt: string;
  subPrompt?: string;
  options: [string, string, string, string];
  correctIndex: number;
  trick: string;
}

export const SPRINT_DECKS: SprintDeckMeta[] = [
  {
    id: "campuran",
    label: "Campuran TIU",
    shortDesc: "Pecahan kilat, E-J-O-T-Y, tanda X vs Y, dan silogisme cepat.",
    targetSec: 3,
  },
  {
    id: "pecahan",
    label: "Pecahan Kilat",
    shortDesc: "Ubah persen ke pecahan sederhana tanpa perkalian bersusun.",
    targetSec: 3,
  },
  {
    id: "ejoty",
    label: "E-J-O-T-Y & Huruf",
    shortDesc: "Patokan kelipatan 5 untuk deret huruf tanpa menghitung dari A.",
    targetSec: 3,
  },
  {
    id: "tanda",
    label: "Tanda < vs >",
    shortDesc: "Bandingkan X dan Y secara cepat dengan trik garis huruf K.",
    targetSec: 4,
  },
  {
    id: "silogisme",
    label: "Silogisme Kilat",
    shortDesc: "Tentukan simpulan sah dan hindari pengecoh kata semua/pasti.",
    targetSec: 5,
  },
];

const ALPHABET = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";

function pickRandom<T>(items: readonly T[]): T {
  return items[Math.floor(Math.random() * items.length)];
}

function shuffleWithCorrect(correct: string, distractors: string[]): {
  options: [string, string, string, string];
  correctIndex: number;
} {
  const unique = Array.from(new Set(distractors.filter((d) => d !== correct))).slice(0, 3);
  const pool = [correct, ...unique];
  for (let i = pool.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [pool[i], pool[j]] = [pool[j], pool[i]];
  }
  return {
    options: [pool[0], pool[1], pool[2], pool[3]],
    correctIndex: pool.indexOf(correct),
  };
}

function generatePecahanQuestion(seq: number): SprintQuestion {
  const roll = Math.random();
  if (roll < 0.35) {
    const pairs: Array<{ pct: string; frac: string; wrong: string[]; note: string }> = [
      { pct: "25%", frac: "1/4", wrong: ["1/5", "1/3", "2/5"], note: "25/100 disederhanakan menjadi 1/4." },
      { pct: "20%", frac: "1/5", wrong: ["1/4", "1/6", "2/5"], note: "20/100 = 1/5, cukup bagi 5." },
      { pct: "12,5%", frac: "1/8", wrong: ["1/6", "1/4", "1/12"], note: "12,5% adalah setengah dari 25% (1/4), yaitu 1/8." },
      { pct: "33,33%", frac: "1/3", wrong: ["1/4", "2/3", "1/6"], note: "33,33% mendekati 1/3, langsung bagi 3." },
      { pct: "75%", frac: "3/4", wrong: ["2/3", "4/5", "3/5"], note: "75% = 3 kali 25% = 3/4." },
      { pct: "40%", frac: "2/5", wrong: ["1/4", "3/5", "2/3"], note: "40/100 disederhanakan menjadi 2/5." },
      { pct: "66,67%", frac: "2/3", wrong: ["3/4", "3/5", "5/6"], note: "66,67% = 2 kali 33,33% = 2/3." },
      { pct: "37,5%", frac: "3/8", wrong: ["2/5", "3/7", "1/3"], note: "37,5% = 3 kali 12,5% (1/8) = 3/8." },
      { pct: "62,5%", frac: "5/8", wrong: ["3/5", "5/6", "2/3"], note: "62,5% = 5 kali 12,5% (1/8) = 5/8." },
      { pct: "16,67%", frac: "1/6", wrong: ["1/8", "1/5", "1/7"], note: "16,67% adalah setengah dari 33,33% (1/3), yaitu 1/6." },
    ];
    const item = pickRandom(pairs);
    const { options, correctIndex } = shuffleWithCorrect(item.frac, item.wrong);
    return {
      id: `pec-${seq}`,
      deck: "pecahan",
      badge: "Pecahan Kilat",
      prompt: `Bentuk pecahan paling sederhana dari ${item.pct} adalah...`,
      options,
      correctIndex,
      trick: item.note,
    };
  }

  const cases: Array<{ pctLabel: string; num: number; den: number; mult: number }> = [
    { pctLabel: "25%", num: 1, den: 4, mult: pickRandom([8, 12, 14, 16, 18, 22, 24]) },
    { pctLabel: "20%", num: 1, den: 5, mult: pickRandom([9, 12, 14, 16, 18, 21, 24]) },
    { pctLabel: "12,5%", num: 1, den: 8, mult: pickRandom([6, 7, 8, 9, 11, 12]) },
    { pctLabel: "50%", num: 1, den: 2, mult: pickRandom([24, 32, 38, 44, 48, 56]) },
    { pctLabel: "75%", num: 3, den: 4, mult: pickRandom([6, 8, 10, 12, 14, 16]) },
    { pctLabel: "33,33%", num: 1, den: 3, mult: pickRandom([12, 15, 18, 21, 24, 27]) },
  ];
  const chosen = pickRandom(cases);
  const base = chosen.den * chosen.mult;
  const ans = chosen.num * chosen.mult;
  const wrongNums = [ans + 2, ans - 2, ans + chosen.den, Math.max(2, ans - chosen.den), ans + 4];
  const distractors = Array.from(new Set(wrongNums.filter((n) => n > 0 && n !== ans)))
    .slice(0, 3)
    .map(String);
  const { options, correctIndex } = shuffleWithCorrect(String(ans), distractors);

  return {
    id: `pec-${seq}`,
    deck: "pecahan",
    badge: "Pecahan Kilat",
    prompt: `Berapa hasil dari ${chosen.pctLabel} × ${base}?`,
    options,
    correctIndex,
    trick: `${chosen.pctLabel} = ${chosen.num}/${chosen.den}, jadi (${base} ÷ ${chosen.den})${chosen.num > 1 ? ` × ${chosen.num}` : ""} = ${ans}.`,
  };
}

function generateEjotyQuestion(seq: number): SprintQuestion {
  const roll = Math.random();
  if (roll < 0.5) {
    const idx = pickRandom([4, 5, 6, 8, 9, 10, 11, 13, 14, 15, 16, 18, 19, 20, 21, 22, 24, 25]);
    const letter = ALPHABET[idx - 1];
    const anchor = idx <= 7 ? "E=5" : idx <= 12 ? "J=10" : idx <= 17 ? "O=15" : idx <= 22 ? "T=20" : "Y=25";
    const wrongIdx = [idx - 2, idx - 1, idx + 1, idx + 2].filter((n) => n >= 1 && n <= 26 && n !== idx);
    const distractors = wrongIdx.slice(0, 3).map((n) => ALPHABET[n - 1]);
    const { options, correctIndex } = shuffleWithCorrect(letter, distractors);

    return {
      id: `ej-${seq}`,
      deck: "ejoty",
      badge: "E-J-O-T-Y",
      prompt: `Huruf alfabet ke-${idx} adalah...`,
      options,
      correctIndex,
      trick: `Gunakan patokan ${anchor}, lalu geser ke posisi ${idx} yaitu huruf ${letter}.`,
    };
  }

  const pos = pickRandom([5, 6, 9, 10, 11, 14, 15, 16, 19, 20, 21, 24, 25]);
  const letter = ALPHABET[pos - 1];
  const anchor = pos <= 7 ? "E=5" : pos <= 12 ? "J=10" : pos <= 17 ? "O=15" : pos <= 22 ? "T=20" : "Y=25";
  const distractors = [pos - 2, pos - 1, pos + 1, pos + 2]
    .filter((n) => n >= 1 && n <= 26 && n !== pos)
    .slice(0, 3)
    .map(String);
  const { options, correctIndex } = shuffleWithCorrect(String(pos), distractors);

  return {
    id: `ej-${seq}`,
    deck: "ejoty",
    badge: "E-J-O-T-Y",
    prompt: `Huruf "${letter}" berada pada urutan ke berapa dalam alfabet?`,
    options,
    correctIndex,
    trick: `Ingat patokan E=5, J=10, O=15, T=20, Y=25. Dari ${anchor}, huruf ${letter} ada di urutan ${pos}.`,
  };
}

function generateTandaQuestion(seq: number): SprintQuestion {
  const templates: Array<{ xExpr: string; xVal: number; yExpr: string; yVal: number; note: string }> = [
    { xExpr: "25% dari 64", xVal: 16, yExpr: "1/3 dari 54", yVal: 18, note: "X = 64÷4 = 16, Y = 54÷3 = 18. Tarik garis depan < jadi K (Kecil): X < Y." },
    { xExpr: "20% dari 80", xVal: 16, yExpr: "1/4 dari 72", yVal: 18, note: "X = 80÷5 = 16, Y = 72÷4 = 18. Jadi X < Y." },
    { xExpr: "25% dari 84", xVal: 21, yExpr: "1/3 dari 60", yVal: 20, note: "X = 84÷4 = 21, Y = 60÷3 = 20. Jadi X > Y." },
    { xExpr: "12,5% dari 96", xVal: 12, yExpr: "20% dari 60", yVal: 12, note: "X = 96÷8 = 12, Y = 60÷5 = 12. Keduanya sama: X = Y." },
    { xExpr: "50% dari 38", xVal: 19, yExpr: "1/4 dari 80", yVal: 20, note: "X = 38÷2 = 19, Y = 80÷4 = 20. Jadi X < Y." },
    { xExpr: "1/3 dari 75", xVal: 25, yExpr: "25% dari 96", yVal: 24, note: "X = 75÷3 = 25, Y = 96÷4 = 24. Jadi X > Y." },
    { xExpr: "20% dari 125", xVal: 25, yExpr: "1/4 dari 100", yVal: 25, note: "X = 125÷5 = 25, Y = 100÷4 = 25. Jadi X = Y." },
    { xExpr: "75% dari 24", xVal: 18, yExpr: "1/2 dari 34", yVal: 17, note: "X = (24÷4)×3 = 18, Y = 34÷2 = 17. Jadi X > Y." },
    { xExpr: "12,5% dari 72", xVal: 9, yExpr: "1/5 dari 55", yVal: 11, note: "X = 72÷8 = 9, Y = 55÷5 = 11. Jadi X < Y." },
    { xExpr: "25% dari 48", xVal: 12, yExpr: "1/3 dari 36", yVal: 12, note: "X = 48÷4 = 12, Y = 36÷3 = 12. Jadi X = Y." },
    { xExpr: "40% dari 50", xVal: 20, yExpr: "1/3 dari 66", yVal: 22, note: "X = (50÷5)×2 = 20, Y = 66÷3 = 22. Jadi X < Y." },
    { xExpr: "1/4 dari 92", xVal: 23, yExpr: "20% dari 110", yVal: 22, note: "X = 92÷4 = 23, Y = 110÷5 = 22. Jadi X > Y." },
  ];
  const item = pickRandom(templates);
  const correct = item.xVal > item.yVal ? "X > Y" : item.xVal < item.yVal ? "X < Y" : "X = Y";
  const allOptions: [string, string, string, string] = ["X > Y", "X < Y", "X = Y", "2X = Y"];
  const correctIndex = allOptions.indexOf(correct);

  return {
    id: `tnd-${seq}`,
    deck: "tanda",
    badge: "Tanda < vs >",
    prompt: `X = ${item.xExpr}   |   Y = ${item.yExpr}`,
    subPrompt: "Hubungan yang tepat antara X dan Y adalah...",
    options: allOptions,
    correctIndex,
    trick: item.note,
  };
}

const SILOGISME_BANK: Array<{
  prompt: string;
  correct: string;
  wrong: string[];
  trick: string;
}> = [
  {
    prompt: "Semua arsiparis menguasai Srikandi. Sebagian penguasai Srikandi ditempatkan di Tata Usaha.",
    correct: "Sebagian pegawai Tata Usaha menguasai Srikandi.",
    wrong: [
      "Sebagian arsiparis pasti di Tata Usaha.",
      "Semua pegawai Tata Usaha adalah arsiparis.",
      "Tidak ada arsiparis di Tata Usaha.",
    ],
    trick: "Balik irisan premis 2 (A irisan B = B irisan A). Arsiparis hanya lingkaran kecil di dalam Srikandi.",
  },
  {
    prompt: "Jika berkas lengkap, peserta lolos seleksi administrasi. Rina tidak lolos seleksi administrasi.",
    correct: "Berkas Rina tidak lengkap.",
    wrong: [
      "Berkas Rina lengkap.",
      "Sebagian berkas Rina lengkap.",
      "Rina terlambat mendaftar.",
    ],
    trick: "Modus Tollens: p -> q, negasi q, maka pasti negasi p.",
  },
  {
    prompt: "Semua ASN wajib netral. Sebagian warga desa ini adalah ASN.",
    correct: "Sebagian warga desa ini wajib netral.",
    wrong: [
      "Semua warga desa ini wajib netral.",
      "Semua yang netral adalah ASN.",
      "Tidak ada warga desa yang ASN.",
    ],
    trick: "Semua + Sebagian menghasilkan simpulan Sebagian (tidak boleh menjadi Semua).",
  },
  {
    prompt: "Semua peserta CAT membawa kartu ujian. Tidak ada yang membawa ponsel ke ruang ujian.",
    correct: "Peserta CAT membawa kartu ujian dan tidak membawa ponsel.",
    wrong: [
      "Sebagian peserta membawa ponsel.",
      "Kartu ujian dilarang di ruang ujian.",
      "Semua pembawa ponsel adalah peserta CAT.",
    ],
    trick: "Dua premis universal yang berdiri sejajar digabungkan langsung tanpa mengubah makna.",
  },
  {
    prompt: "Jika hujan turun, apel pagi dipindahkan ke aula. Hari ini apel pagi tidak dipindahkan ke aula.",
    correct: "Hari ini hujan tidak turun.",
    wrong: [
      "Hari ini hujan turun gerimis.",
      "Aula sedang dipakai rapat.",
      "Sebagian pegawai tidak ikut apel.",
    ],
    trick: "Modus Tollens: akibat tidak terjadi (negasi q), maka syarat pasti tidak terjadi (negasi p).",
  },
  {
    prompt: "Semua pranata komputer mengerti basis data. Budi bukan orang yang mengerti basis data.",
    correct: "Budi bukan pranata komputer.",
    wrong: [
      "Budi adalah pranata komputer junior.",
      "Sebagian pranata komputer tidak mengerti basis data.",
      "Semua pengerti basis data adalah pranata komputer.",
    ],
    trick: "Jika semua A adalah B, lalu Budi bukan B, maka Budi pasti di luar lingkaran A.",
  },
  {
    prompt: "Sebagian auditor bekerja di lapangan. Semua yang bekerja di lapangan mendapat surat tugas.",
    correct: "Sebagian auditor mendapat surat tugas.",
    wrong: [
      "Semua auditor mendapat surat tugas.",
      "Semua pemegang surat tugas adalah auditor.",
      "Tidak ada auditor yang mendapat surat tugas.",
    ],
    trick: "Irisan Sebagian auditor yang masuk ke himpunan lapangan otomatis ikut sifat Semua (surat tugas).",
  },
  {
    prompt: "Tidak ada pelamar TMS yang bisa mencetak kartu SKD. Dika bisa mencetak kartu SKD.",
    correct: "Dika bukan pelamar TMS.",
    wrong: [
      "Dika adalah pelamar TMS yang disetujui.",
      "Semua yang mencetak kartu SKD pasti lulus CPNS.",
      "Sebagian pelamar TMS bisa mencetak kartu SKD.",
    ],
    trick: "Himpunan TMS dan pencetak kartu SKD saling lepas. Karena Dika di kelompok kedua, Dika bukan TMS.",
  },
];

function generateSilogismeQuestion(seq: number): SprintQuestion {
  const item = pickRandom(SILOGISME_BANK);
  const { options, correctIndex } = shuffleWithCorrect(item.correct, item.wrong);
  return {
    id: `sil-${seq}`,
    deck: "silogisme",
    badge: "Silogisme Kilat",
    prompt: item.prompt,
    subPrompt: "Simpulan paling sah:",
    options,
    correctIndex,
    trick: item.trick,
  };
}

export function generateSprintQuestion(deck: SprintDeckId, seq: number): SprintQuestion {
  const actualDeck: Exclude<SprintDeckId, "campuran"> =
    deck === "campuran"
      ? pickRandom(["pecahan", "ejoty", "tanda", "silogisme"] as const)
      : deck;

  switch (actualDeck) {
    case "pecahan":
      return generatePecahanQuestion(seq);
    case "ejoty":
      return generateEjotyQuestion(seq);
    case "tanda":
      return generateTandaQuestion(seq);
    case "silogisme":
      return generateSilogismeQuestion(seq);
  }
}
