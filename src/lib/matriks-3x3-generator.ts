export type MatrixRuleId =
  | "rotasi"
  | "distribusi"
  | "jumlah"
  | "xor"
  | "geser"
  | "kombinasi";

export type MatrixDifficulty = "Standar BKN" | "HOTS 2 Aturan";

export interface MatrixRuleMeta {
  id: MatrixRuleId;
  label: string;
  difficulty: MatrixDifficulty;
  shortDesc: string;
}

export const MATRIX_RULE_LIST: MatrixRuleMeta[] = [
  {
    id: "rotasi",
    label: "Rotasi Bertahap",
    difficulty: "Standar BKN",
    shortDesc: "Bangun berputar tetap 45° atau 90° tiap kolom.",
  },
  {
    id: "distribusi",
    label: "Distribusi Latin",
    difficulty: "Standar BKN",
    shortDesc: "3 bentuk dan 3 arsiran muncul tepat sekali per baris.",
  },
  {
    id: "jumlah",
    label: "Aritmetika Elemen",
    difficulty: "Standar BKN",
    shortDesc: "Jumlah titik atau batang kolom 1 dan 2 membentuk kolom 3.",
  },
  {
    id: "xor",
    label: "XOR Garis (Tumpang Tindih)",
    difficulty: "HOTS 2 Aturan",
    shortDesc: "Garis sama pada kolom 1 & 2 saling menghapus; sisanya tampil di kolom 3.",
  },
  {
    id: "geser",
    label: "Pergeseran Grid 3x3",
    difficulty: "Standar BKN",
    shortDesc: "Titik bergerak teratur melintasi 9 petak internal per langkah.",
  },
  {
    id: "kombinasi",
    label: "Kombinasi 2 Aturan",
    difficulty: "HOTS 2 Aturan",
    shortDesc: "Distribusi 3 bentuk sekaligus rotasi atau perubahan arsiran bersamaan.",
  },
];

export type CellRenderSpec =
  | {
      kind: "pointer";
      motif: "arrow" | "flag" | "notchBox" | "kite";
      angle: number; // degrees
      fillStyle: "solid" | "outline" | "striped";
    }
  | {
      kind: "shape";
      shape: "circle" | "square" | "triangle" | "diamond" | "hex" | "plus";
      fillStyle: "solid" | "outline" | "striped";
      angle?: number;
      sizeScale?: number;
    }
  | {
      kind: "pips";
      count: number; // 1..9
      pipShape: "dot" | "diamond" | "bar";
    }
  | {
      kind: "segments";
      mask: number; // 8-bit bitmask of 8 segments (4 cardinal + 4 diagonal OR outer box + diagonals)
      layout: "radial8" | "frame8";
    }
  | {
      kind: "minigrid";
      primaryPos: number; // 0..8
      secondaryPos?: number; // 0..8
    };

export interface MatrixExplanationStep {
  title: string;
  detail: string;
  highlightCells: number[]; // indices 0..8 on 3x3 grid
}

export interface GeneratedMatrixPuzzle {
  seed: number;
  ruleId: MatrixRuleId;
  ruleLabel: string;
  difficulty: MatrixDifficulty;
  prompt: string;
  /** 8 known cells (indices 0..7); index 8 is the question slot (?) */
  cells: CellRenderSpec[];
  options: Array<{
    label: "A" | "B" | "C" | "D" | "E";
    spec: CellRenderSpec;
    isCorrect: boolean;
  }>;
  correctLabel: "A" | "B" | "C" | "D" | "E";
  summaryRule: string;
  steps: MatrixExplanationStep[];
}

// Fast deterministic Mulberry32 PRNG so every seed yields an exact reproducible puzzle
function createRng(seed: number) {
  let a = seed >>> 0;
  return function next(): number {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function pick<T>(rng: () => number, list: readonly T[]): T {
  return list[Math.floor(rng() * list.length)];
}

function shuffle<T>(rng: () => number, items: T[]): T[] {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function normalizeAngle(deg: number): number {
  return ((deg % 360) + 360) % 360;
}

function specSignature(s: CellRenderSpec): string {
  switch (s.kind) {
    case "pointer":
      return `p:${s.motif}:${normalizeAngle(s.angle)}:${s.fillStyle}`;
    case "shape":
      return `s:${s.shape}:${s.fillStyle}:${normalizeAngle(s.angle ?? 0)}:${s.sizeScale ?? 1}`;
    case "pips":
      return `n:${s.count}:${s.pipShape}`;
    case "segments":
      return `x:${s.layout}:${s.mask & 255}`;
    case "minigrid":
      return `g:${s.primaryPos}:${s.secondaryPos ?? -1}`;
  }
}

function buildOptions(
  rng: () => number,
  correct: CellRenderSpec,
  candidates: CellRenderSpec[]
): {
  options: GeneratedMatrixPuzzle["options"];
  correctLabel: "A" | "B" | "C" | "D" | "E";
} {
  const seen = new Set<string>([specSignature(correct)]);
  const distractors: CellRenderSpec[] = [];

  for (const cand of candidates) {
    const sig = specSignature(cand);
    if (!seen.has(sig)) {
      seen.add(sig);
      distractors.push(cand);
      if (distractors.length === 4) break;
    }
  }

  // Safety fallback if any rule produced fewer than 4 distinct candidates
  let guard = 0;
  while (distractors.length < 4 && guard < 40) {
    guard += 1;
    let fallback: CellRenderSpec;
    if (correct.kind === "pointer") {
      fallback = { ...correct, angle: normalizeAngle(correct.angle + guard * 45) };
    } else if (correct.kind === "shape") {
      const shapes = ["circle", "square", "triangle", "diamond", "hex", "plus"] as const;
      const fills = ["solid", "outline", "striped"] as const;
      fallback = {
        ...correct,
        shape: shapes[guard % shapes.length],
        fillStyle: fills[Math.floor(guard / 6) % fills.length],
      };
    } else if (correct.kind === "pips") {
      fallback = { ...correct, count: ((correct.count + guard - 1) % 9) + 1 };
    } else if (correct.kind === "segments") {
      const flipped = (correct.mask ^ (1 << (guard % 8))) & 255;
      fallback = { ...correct, mask: flipped === 0 ? 5 : flipped };
    } else {
      fallback = { ...correct, primaryPos: (correct.primaryPos + guard) % 9 };
    }
    const sig = specSignature(fallback);
    if (!seen.has(sig)) {
      seen.add(sig);
      distractors.push(fallback);
    }
  }

  const labels: Array<"A" | "B" | "C" | "D" | "E"> = ["A", "B", "C", "D", "E"];
  const mixed = shuffle(rng, [
    { spec: correct, isCorrect: true },
    ...distractors.slice(0, 4).map((d) => ({ spec: d, isCorrect: false })),
  ]);

  let correctLabel: "A" | "B" | "C" | "D" | "E" = "A";
  const options = mixed.map((item, idx) => {
    const label = labels[idx];
    if (item.isCorrect) correctLabel = label;
    return { label, spec: item.spec, isCorrect: item.isCorrect };
  });

  return { options, correctLabel };
}

function generateRotasiPuzzle(seed: number, rng: () => number): GeneratedMatrixPuzzle {
  const motif = pick(rng, ["arrow", "flag", "notchBox", "kite"] as const);
  const fillStyle = pick(rng, ["solid", "outline", "striped"] as const);
  const colStep = pick(rng, [45, 90, -90, 135, -45] as const);
  const rowStep = pick(rng, [0, 45, 90, -90] as const);
  const baseAngle = pick(rng, [0, 45, 90, 135, 180, 270] as const);

  const allCells: CellRenderSpec[] = [];
  for (let r = 0; r < 3; r++) {
    for (let c = 0; c < 3; c++) {
      const angle = normalizeAngle(baseAngle + r * rowStep + c * colStep);
      allCells.push({ kind: "pointer", motif, angle, fillStyle });
    }
  }

  const correct = allCells[8] as Extract<CellRenderSpec, { kind: "pointer" }>;
  const wrongAngles = [
    normalizeAngle(correct.angle + 90),
    normalizeAngle(correct.angle - 90),
    normalizeAngle(correct.angle + 180),
    normalizeAngle(correct.angle + 45),
    normalizeAngle(correct.angle - 45),
  ];
  const altFill = fillStyle === "solid" ? "outline" : "solid";

  const { options, correctLabel } = buildOptions(rng, correct, [
    ...wrongAngles.map((angle) => ({ ...correct, angle })),
    { ...correct, fillStyle: altFill },
  ]);

  const dirText =
    colStep > 0
      ? `searah jarum jam (+${colStep}°)`
      : `berlawanan jarum jam (${colStep}°)`;
  const rowText =
    rowStep === 0
      ? "Setiap baris mulai dari arah yang sama."
      : `Tiap turun 1 baris, sudut awal bergeser ${rowStep > 0 ? `+${rowStep}°` : `${rowStep}°`}.`;

  return {
    seed,
    ruleId: "rotasi",
    ruleLabel: "Rotasi Bertahap",
    difficulty: "Standar BKN",
    prompt: "Tentukan gambar yang paling tepat untuk mengisi kotak kosong (?) pada matriks 3x3 berikut.",
    cells: allCells.slice(0, 8),
    options,
    correctLabel,
    summaryRule: `Setiap bergeser ke kanan 1 kolom, objek diputar ${dirText}. ${rowText}`,
    steps: [
      {
        title: "Cek Baris 1 (kiri ke kanan)",
        detail: `Perhatikan posisi ujung/penanda objek dari kotak 1 -> 2 -> 3: berputar konsisten ${dirText}.`,
        highlightCells: [0, 1, 2],
      },
      {
        title: "Konfirmasi di Baris 2",
        detail: `Kotak 4 -> 5 -> 6 mengulang putaran ${dirText} yang sama persis. ${rowText}`,
        highlightCells: [3, 4, 5],
      },
      {
        title: "Terapkan pada Baris 3 -> Kotak #9",
        detail: `Putar objek di kotak #8 sebesar ${dirText} sehingga mengarah ke sudut ${correct.angle}° (Opsi ${correctLabel}).`,
        highlightCells: [6, 7, 8],
      },
    ],
  };
}

function generateDistribusiPuzzle(seed: number, rng: () => number): GeneratedMatrixPuzzle {
  const allShapes = shuffle(rng, ["circle", "square", "triangle", "diamond", "hex", "plus"] as const);
  const shapes = allShapes.slice(0, 3);
  const fills = shuffle(rng, ["solid", "outline", "striped"] as const);

  // Two distinct Latin squares so shape & fill never lock 1:1 trivially
  const shiftDir = pick(rng, [1, 2] as const);
  const fillShiftDir = shiftDir === 1 ? 2 : 1;

  const allCells: CellRenderSpec[] = [];
  for (let r = 0; r < 3; r++) {
    for (let c = 0; c < 3; c++) {
      const sIdx = (c + r * shiftDir) % 3;
      const fIdx = (c + r * fillShiftDir) % 3;
      allCells.push({
        kind: "shape",
        shape: shapes[sIdx],
        fillStyle: fills[fIdx],
      });
    }
  }

  const correct = allCells[8] as Extract<CellRenderSpec, { kind: "shape" }>;
  const shapeLabelMap: Record<string, string> = {
    circle: "Lingkaran",
    square: "Persegi",
    triangle: "Segitiga",
    diamond: "Belah Ketupat",
    hex: "Segienam",
    plus: "Tanda Plus",
  };
  const fillLabelMap: Record<string, string> = {
    solid: "isi penuh (gelap)",
    outline: "garis tepi kosong",
    striped: "arsiran garis",
  };

  const candidates: CellRenderSpec[] = [
    { kind: "shape", shape: correct.shape, fillStyle: fills.find((f) => f !== correct.fillStyle)! },
    { kind: "shape", shape: shapes.find((s) => s !== correct.shape)!, fillStyle: correct.fillStyle },
    {
      kind: "shape",
      shape: shapes.find((s) => s !== correct.shape)!,
      fillStyle: fills.find((f) => f !== correct.fillStyle)!,
    },
    { kind: "shape", shape: allShapes[3], fillStyle: correct.fillStyle },
    { kind: "shape", shape: shapes[2], fillStyle: fills[0] },
  ];

  const { options, correctLabel } = buildOptions(rng, correct, candidates);

  return {
    seed,
    ruleId: "distribusi",
    ruleLabel: "Distribusi Latin",
    difficulty: "Standar BKN",
    prompt: "Identifikasi pola sebaran bentuk dan arsiran pada setiap baris & kolom untuk melengkapi kotak (?).",
    cells: allCells.slice(0, 8),
    options,
    correctLabel,
    summaryRule: `Setiap baris & kolom memuat 3 bentuk (${shapes.map((s) => shapeLabelMap[s]).join(", ")}) dan 3 jenis arsiran masing-masing tepat satu kali.`,
    steps: [
      {
        title: "Petakan 3 bentuk wajib di Baris 1 & 2",
        detail: `Setiap baris selalu berisi ${shapes.map((s) => shapeLabelMap[s]).join(", ")} tanpa pengulangan.`,
        highlightCells: [0, 1, 2, 3, 4, 5],
      },
      {
        title: "Cari bentuk & arsiran yang belum ada di Baris 3",
        detail: `Pada baris ke-3, bentuk yang belum muncul adalah ${shapeLabelMap[correct.shape]}.`,
        highlightCells: [6, 7, 8],
      },
      {
        title: "Cek silang Kolom 3 untuk jenis arsiran",
        detail: `Arsiran yang belum muncul di baris 3 sekaligus kolom 3 adalah ${fillLabelMap[correct.fillStyle]} -> Jawaban ${correctLabel}.`,
        highlightCells: [2, 5, 8],
      },
    ],
  };
}

function generateJumlahPuzzle(seed: number, rng: () => number): GeneratedMatrixPuzzle {
  const pipShape = pick(rng, ["dot", "diamond", "bar"] as const);
  const isAdd = rng() < 0.65;

  const counts: number[] = [];
  for (let r = 0; r < 3; r++) {
    if (isAdd) {
      const a = 1 + Math.floor(rng() * 4); // 1..4
      const b = 1 + Math.floor(rng() * Math.min(4, 9 - a)); // ensures a + b <= 9
      counts.push(a, b, a + b);
    } else {
      const c = 1 + Math.floor(rng() * 4); // result 1..4
      const b = 1 + Math.floor(rng() * 4); // 1..4
      const a = b + c; // <= 8
      counts.push(a, b, c);
    }
  }

  const allCells: CellRenderSpec[] = counts.map((count) => ({
    kind: "pips",
    count,
    pipShape,
  }));
  const correct = allCells[8] as Extract<CellRenderSpec, { kind: "pips" }>;

  const altCounts = [
    Math.max(1, correct.count - 1),
    Math.min(9, correct.count + 1),
    Math.max(1, correct.count - 2),
    Math.min(9, correct.count + 2),
    counts[6],
    counts[7],
  ];

  const { options, correctLabel } = buildOptions(
    rng,
    correct,
    altCounts.map((count) => ({ kind: "pips", count, pipShape }))
  );

  const opWord = isAdd ? "dijumlahkan (+)" : "dikurangi (-)";
  const opSym = isAdd ? "+" : "-";

  return {
    seed,
    ruleId: "jumlah",
    ruleLabel: "Aritmetika Elemen",
    difficulty: "Standar BKN",
    prompt: "Hitung hubungan jumlah elemen antar kolom pada setiap baris untuk menentukan isi kotak (?).",
    cells: allCells.slice(0, 8),
    options,
    correctLabel,
    summaryRule: `Pada setiap baris, jumlah elemen Kolom 1 ${opWord} Kolom 2 menghasilkan jumlah elemen di Kolom 3.`,
    steps: [
      {
        title: "Hitung elemen Baris 1",
        detail: `Kolom 1 (${counts[0]}) ${opSym} Kolom 2 (${counts[1]}) = ${counts[2]} elemen di Kolom 3.`,
        highlightCells: [0, 1, 2],
      },
      {
        title: "Verifikasi aturan di Baris 2",
        detail: `Kolom 1 (${counts[3]}) ${opSym} Kolom 2 (${counts[4]}) = ${counts[5]} elemen. Pola konsisten!`,
        highlightCells: [3, 4, 5],
      },
      {
        title: "Hitung Kotak #9 di Baris 3",
        detail: `Kolom 1 (${counts[6]}) ${opSym} Kolom 2 (${counts[7]}) = ${counts[8]} elemen -> Jawaban ${correctLabel}.`,
        highlightCells: [6, 7, 8],
      },
    ],
  };
}

function generateXorPuzzle(seed: number, rng: () => number): GeneratedMatrixPuzzle {
  const layout = pick(rng, ["radial8", "frame8"] as const);

  // Pick clean non-trivial 8-bit masks where Col1 & Col2 share 1-3 segments and Col1^Col2 has 2-5 segments
  function randomPair(): [number, number, number] {
    for (let tries = 0; tries < 50; tries++) {
      const m1 = 1 + Math.floor(rng() * 254);
      const m2 = 1 + Math.floor(rng() * 254);
      const shared = m1 & m2;
      const xor = m1 ^ m2;
      const pop = (x: number) => x.toString(2).split("1").length - 1;
      if (
        pop(m1) >= 2 &&
        pop(m1) <= 5 &&
        pop(m2) >= 2 &&
        pop(m2) <= 5 &&
        pop(shared) >= 1 &&
        pop(shared) <= 3 &&
        pop(xor) >= 2 &&
        pop(xor) <= 5
      ) {
        return [m1, m2, xor];
      }
    }
    return [0b01010101, 0b00110011, 0b01100110];
  }

  const r1 = randomPair();
  const r2 = randomPair();
  const r3 = randomPair();
  const masks = [...r1, ...r2, ...r3];

  const allCells: CellRenderSpec[] = masks.map((mask) => ({
    kind: "segments",
    mask,
    layout,
  }));
  const correct = allCells[8] as Extract<CellRenderSpec, { kind: "segments" }>;
  const r3Or = r3[0] | r3[1];
  const r3And = r3[0] & r3[1];

  const candidates: CellRenderSpec[] = [
    { kind: "segments", mask: r3Or, layout }, // classic trap: union instead of XOR!
    { kind: "segments", mask: r3And || (correct.mask ^ 1), layout }, // classic trap: intersection!
    { kind: "segments", mask: (correct.mask ^ 0b00000101) & 255, layout },
    { kind: "segments", mask: (correct.mask ^ 0b00010010) & 255, layout },
    { kind: "segments", mask: (~correct.mask) & 255, layout },
  ];

  const { options, correctLabel } = buildOptions(rng, correct, candidates);

  return {
    seed,
    ruleId: "xor",
    ruleLabel: "XOR Garis (Tumpang Tindih)",
    difficulty: "HOTS 2 Aturan",
    prompt: "Gabungkan pola garis Kolom 1 dan Kolom 2 pada setiap baris. Garis yang bertumpuk akan saling menghilangkan.",
    cells: allCells.slice(0, 8),
    options,
    correctLabel,
    summaryRule:
      "Aturan Tumpang Tindih (XOR): tumpuk gambar Kolom 1 di atas Kolom 2. Garis yang muncul di keduanya dihapus; hanya garis yang muncul di salah satu kolom yang tersisa di Kolom 3.",
    steps: [
      {
        title: "Amati penghapusan garis di Baris 1",
        detail: "Bandingkan kotak #1 dan #2: setiap ruas garis yang sama persis hilang di kotak #3, sedangkan garis unik tetap tampil.",
        highlightCells: [0, 1, 2],
      },
      {
        title: "Konfirmasi pola XOR di Baris 2",
        detail: "Kotak #4 ditumpuk ke kotak #5 menyisakan hanya ruas garis berbeda di kotak #6.",
        highlightCells: [3, 4, 5],
      },
      {
        title: "Hapus garis kembar di Baris 3 -> Kotak #9",
        detail: `Buang ruas yang sama antara kotak #7 dan #8, pertahankan ruas uniknya. Jangan terjebak memilih gabungan penuh (OR)! Jawaban: Opsi ${correctLabel}.`,
        highlightCells: [6, 7, 8],
      },
    ],
  };
}

function generateGeserPuzzle(seed: number, rng: () => number): GeneratedMatrixPuzzle {
  const clockwiseOrder = [0, 1, 2, 5, 8, 7, 6, 3]; // 8 perimeter positions around center 4
  const startIdx = Math.floor(rng() * 8);
  const colStep = pick(rng, [1, 2, 3] as const);
  const rowStep = pick(rng, [1, 2] as const);
  const withSecondary = rng() < 0.5;
  const secStart = (startIdx + 4) % 8;

  const allCells: CellRenderSpec[] = [];
  for (let r = 0; r < 3; r++) {
    for (let c = 0; c < 3; c++) {
      const pIdx = (startIdx + r * rowStep + c * colStep) % 8;
      const primaryPos = clockwiseOrder[pIdx];
      const secondaryPos = withSecondary
        ? clockwiseOrder[(secStart - (r * 1 + c * 1) + 64) % 8]
        : undefined;
      allCells.push({
        kind: "minigrid",
        primaryPos,
        secondaryPos: secondaryPos === primaryPos ? 4 : secondaryPos,
      });
    }
  }

  const correct = allCells[8] as Extract<CellRenderSpec, { kind: "minigrid" }>;
  const cIdx = clockwiseOrder.indexOf(correct.primaryPos);

  const candidates: CellRenderSpec[] = [
    { ...correct, primaryPos: clockwiseOrder[(cIdx + 1) % 8] },
    { ...correct, primaryPos: clockwiseOrder[(cIdx + 7) % 8] },
    { ...correct, primaryPos: clockwiseOrder[(cIdx + 2) % 8] },
    { ...correct, primaryPos: 4 },
    ...(withSecondary
      ? [{ ...correct, secondaryPos: clockwiseOrder[((cIdx + 3) % 8)] }]
      : []),
  ];

  const { options, correctLabel } = buildOptions(rng, correct, candidates);

  return {
    seed,
    ruleId: "geser",
    ruleLabel: "Pergeseran Grid 3x3",
    difficulty: "Standar BKN",
    prompt: "Lacak pergerakan titik di dalam petak 3x3 kecil pada setiap kolom dan baris untuk menebak kotak (?).",
    cells: allCells.slice(0, 8),
    options,
    correctLabel,
    summaryRule: `Titik utama (hijau) bergeser searah jarum jam sepanjang tepi sebanyak +${colStep} petak setiap pindah kolom ke kanan${withSecondary ? ", sementara titik sekunder (cincin) bergerak berlawanan arah -1 petak" : ""}.`,
    steps: [
      {
        title: "Hitung loncatan titik hijau di Baris 1",
        detail: `Dari kotak #1 -> #2 -> #3, titik hijau selalu berpindah +${colStep} petak searah jarum jam di sisi luar.`,
        highlightCells: [0, 1, 2],
      },
      {
        title: "Cek konsistensi di Baris 2",
        detail: `Pola geser +${colStep} petak terulang di baris #2${withSecondary ? " dan titik cincin ikut bergerak mundur 1 petak berlawanan jarum jam" : ""}.`,
        highlightCells: [3, 4, 5],
      },
      {
        title: "Tentukan koordinat akhir Kotak #9",
        detail: `Geser titik hijau dari posisi kotak #8 sejauh +${colStep} langkah searah jarum jam -> tepat di Opsi ${correctLabel}.`,
        highlightCells: [6, 7, 8],
      },
    ],
  };
}

function generateKombinasiPuzzle(seed: number, rng: () => number): GeneratedMatrixPuzzle {
  // HOTS 2-Rule: Simultaneous Latin 3-Shape & 3-Fill distribution + 90-degree rotation
  const fills = shuffle(rng, ["solid", "outline", "striped"] as const);
  const rotStep = pick(rng, [90, -90] as const);
  const baseAngle = pick(rng, [0, 90, 180, 270] as const);

  // Use directional pointer motifs so every 90-degree step reads cleanly
  const motifs = shuffle(rng, ["arrow", "flag", "notchBox", "kite"] as const).slice(0, 3);
  const allCells: CellRenderSpec[] = [];
  for (let r = 0; r < 3; r++) {
    for (let c = 0; c < 3; c++) {
      const motif = motifs[(c + r) % 3];
      const fillStyle = fills[(c + r * 2) % 3];
      const angle = normalizeAngle(baseAngle + c * rotStep + r * 90);
      allCells.push({
        kind: "pointer",
        motif,
        fillStyle,
        angle,
      });
    }
  }

  const correct = allCells[8] as Extract<CellRenderSpec, { kind: "pointer" }>;
  const wrongMotif = motifs.find((m) => m !== correct.motif)!;
  const altFills = fills.filter((f) => f !== correct.fillStyle);

  const candidates: CellRenderSpec[] = [
    { ...correct, angle: normalizeAngle(correct.angle + 90) },
    { ...correct, angle: normalizeAngle(correct.angle + 180) },
    { ...correct, fillStyle: altFills[0] },
    { ...correct, motif: wrongMotif },
    { ...correct, fillStyle: altFills[1] },
  ];

  const { options, correctLabel } = buildOptions(rng, correct, candidates);

  const rotLabel = rotStep > 0 ? "+90° searah jarum jam" : "-90° berlawanan jarum jam";
  const motifName: Record<string, string> = {
    arrow: "Panah",
    flag: "Bendera Siku",
    notchBox: "Kotak Bertakik",
    kite: "Layang-layang",
  };
  const fillName: Record<string, string> = {
    solid: "isi penuh",
    outline: "garis tepi kosong",
    striped: "arsiran garis",
  };

  return {
    seed,
    ruleId: "kombinasi",
    ruleLabel: "Kombinasi 2 Aturan",
    difficulty: "HOTS 2 Aturan",
    prompt: "Soal HOTS KepmenPANRB 674/2026: pecahkan aturan bentuk/arsiran sekaligus arah rotasi objek untuk melengkapi kotak (?).",
    cells: allCells.slice(0, 8),
    options,
    correctLabel,
    summaryRule: `Dua aturan berjalan bersamaan: (1) tiap baris wajib memuat 3 bentuk & 3 gaya arsiran berbeda, (2) setiap ke kanan objek diputar ${rotLabel}.`,
    steps: [
      {
        title: "Kunci Aturan 1: Distribusi Bentuk & Arsiran",
        detail: `Pada baris 3, bentuk yang belum muncul adalah ${motifName[correct.motif]} dengan gaya ${fillName[correct.fillStyle]}.`,
        highlightCells: [6, 7, 8],
      },
      {
        title: "Kunci Aturan 2: Rotasi Antar Kolom",
        detail: `Cek baris 1 & 2: tiap melangkah ke kanan, arah objek selalu berputar ${rotLabel}.`,
        highlightCells: [0, 1, 2, 3, 4, 5],
      },
      {
        title: "Gabungkan Keduanya di Kotak #9",
        detail: `Putar sudut dari kotak #8 sebesar ${rotLabel} hingga menghadap ${correct.angle}° dengan bentuk ${motifName[correct.motif]} (${fillName[correct.fillStyle]}) -> Jawaban ${correctLabel}.`,
        highlightCells: [7, 8],
      },
    ],
  };
}

export function generateMatrixPuzzle(
  seed: number,
  filterRule: MatrixRuleId | "all" = "all"
): GeneratedMatrixPuzzle {
  const rng = createRng(seed);
  const chosenRule: MatrixRuleId =
    filterRule === "all"
      ? pick(rng, ["rotasi", "distribusi", "jumlah", "xor", "geser", "kombinasi"] as const)
      : filterRule;

  switch (chosenRule) {
    case "rotasi":
      return generateRotasiPuzzle(seed, rng);
    case "distribusi":
      return generateDistribusiPuzzle(seed, rng);
    case "jumlah":
      return generateJumlahPuzzle(seed, rng);
    case "xor":
      return generateXorPuzzle(seed, rng);
    case "geser":
      return generateGeserPuzzle(seed, rng);
    case "kombinasi":
      return generateKombinasiPuzzle(seed, rng);
  }
}
