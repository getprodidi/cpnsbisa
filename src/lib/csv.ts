export interface ImportedQuestionRow {
  topicSlug: string;
  content: string;
  explanation: string;
  sourceNote: string;
  options: Array<{
    label: "A" | "B" | "C" | "D" | "E";
    content: string;
    scoreWeight: number;
  }>;
}

export function parseCsvRecords(input: string): string[][] {
  const rows: string[][] = [];
  let row: string[] = [];
  let field = "";
  let inQuotes = false;

  for (let i = 0; i < input.length; i++) {
    const ch = input[i];
    const next = input[i + 1];

    if (inQuotes) {
      if (ch === '"' && next === '"') {
        field += '"';
        i++;
      } else if (ch === '"') {
        inQuotes = false;
      } else {
        field += ch;
      }
    } else {
      if (ch === '"') {
        inQuotes = true;
      } else if (ch === ",") {
        row.push(field.trim());
        field = "";
      } else if (ch === "\r" && next === "\n") {
        row.push(field.trim());
        rows.push(row);
        row = [];
        field = "";
        i++;
      } else if (ch === "\n") {
        row.push(field.trim());
        rows.push(row);
        row = [];
        field = "";
      } else {
        field += ch;
      }
    }
  }

  if (field.length > 0 || row.length > 0) {
    row.push(field.trim());
    rows.push(row);
  }

  return rows.filter((r) => r.some((cell) => cell.length > 0));
}

export function parseBulkQuestionsCsv(csvText: string): {
  valid: ImportedQuestionRow[];
  errors: string[];
} {
  const rows = parseCsvRecords(csvText);
  const valid: ImportedQuestionRow[] = [];
  const errors: string[] = [];

  if (rows.length < 2) {
    return { valid, errors: ["CSV harus memiliki baris header dan minimal 1 baris soal."] };
  }

  const headers = rows[0].map((h) => h.toLowerCase().trim());
  const idx = (name: string) => headers.indexOf(name);

  const requiredCols = [
    "topicslug",
    "content",
    "explanation",
    "a",
    "b",
    "c",
    "d",
    "e",
    "wa",
    "wb",
    "wc",
    "wd",
    "we",
  ];
  const missing = requiredCols.filter((c) => idx(c) === -1);
  if (missing.length > 0) {
    return { valid, errors: [`Kolom wajib tidak ditemukan di header CSV: ${missing.join(", ")}`] };
  }

  for (let r = 1; r < rows.length; r++) {
    const cols = rows[r];
    const lineNum = r + 1;
    const topicSlug = cols[idx("topicslug")] || "";
    const content = cols[idx("content")] || "";
    const explanation = cols[idx("explanation")] || "";
    const sourceNote =
      idx("sourcenote") !== -1 && cols[idx("sourcenote")]
        ? cols[idx("sourcenote")]
        : "Import Bank Soal Admin";

    const labels: Array<"A" | "B" | "C" | "D" | "E"> = ["A", "B", "C", "D", "E"];
    const options = labels.map((lbl) => {
      const optText = cols[idx(lbl.toLowerCase())] || "";
      const weightVal = Number(cols[idx(`w${lbl.toLowerCase()}`)] ?? NaN);
      return { label: lbl, content: optText, scoreWeight: weightVal };
    });

    if (!topicSlug || !content || !explanation) {
      errors.push(`Baris ${lineNum}: topicSlug, content, dan explanation wajib diisi.`);
      continue;
    }

    if (options.some((o) => !o.content || Number.isNaN(o.scoreWeight) || o.scoreWeight < 0 || o.scoreWeight > 5)) {
      errors.push(`Baris ${lineNum}: semua opsi A-E dan bobot wA-wE (0 sampai 5) harus valid.`);
      continue;
    }

    valid.push({ topicSlug, content, explanation, sourceNote, options });
  }

  return { valid, errors };
}
