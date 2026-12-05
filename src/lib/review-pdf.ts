import { PDFDocument, StandardFonts, rgb, type PDFFont, type PDFPage } from "pdf-lib";
import type { SubtestScoreMap } from "@/lib/scoring";

export interface ReviewPdfQuestion {
  orderNumber: number;
  subtestCode: string;
  topicName: string;
  content: string;
  explanation: string;
  selectedOptionId: string | null;
  options: Array<{
    id: string;
    label: string;
    content: string;
    scoreWeight: number;
  }>;
}

export interface ReviewPdfInput {
  userName: string;
  packageTitle: string;
  packageSlug: string;
  attemptNumber: number;
  totalScore: number;
  maxTotal: number;
  isPassed: boolean;
  strictMode: boolean;
  isProctorVerified: boolean;
  submittedDateLabel: string;
  durationLabel: string;
  subtestScores: SubtestScoreMap;
  questions: ReviewPdfQuestion[];
  onlyWrong: boolean;
}

function toWinAnsi(input: string): string {
  return input
    .replace(/\[VISUAL:[^\]]+\]/gi, "[Gambar figural: lihat tampilan visual di aplikasi CPNSbisa!]")
    .replace(/^\[(?:MATRIKS|FIGURAL)-[A-Z0-9-]+\]\s*/gi, "[Diagram figural: lihat tampilan visual di CPNSbisa!] ")
    .replace(/^\[TABEL-(?:DERET|CERITA|AKBAR)-[A-Z0-9-]+\]\s*/gi, "")
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[\u2013\u2014]/g, "-")
    .replace(/[\u2018\u2019]/g, "'")
    .replace(/[\u201C\u201D]/g, '"')
    .replace(/[^\x0A\x20-\x7E\xA0-\xFF]/g, "")
    .trim();
}

function wrapParagraphs(
  rawText: string,
  font: PDFFont,
  size: number,
  maxWidth: number
): string[] {
  const clean = toWinAnsi(rawText);
  if (!clean) return [];
  const paragraphs = clean.split(/\r?\n/);
  const lines: string[] = [];

  for (const para of paragraphs) {
    const trimmed = para.replace(/\s+/g, " ").trim();
    if (!trimmed) {
      if (lines.length > 0 && lines[lines.length - 1] !== "") {
        lines.push("");
      }
      continue;
    }

    const words = trimmed.split(" ");
    let current = "";

    for (const word of words) {
      const candidate = current ? `${current} ${word}` : word;
      if (font.widthOfTextAtSize(candidate, size) <= maxWidth) {
        current = candidate;
      } else {
        if (current) lines.push(current);
        if (font.widthOfTextAtSize(word, size) <= maxWidth) {
          current = word;
        } else {
          // Break very long tokens (URLs/codes) cleanly
          let chunk = "";
          for (const ch of word) {
            if (font.widthOfTextAtSize(chunk + ch, size) > maxWidth) {
              if (chunk) lines.push(chunk);
              chunk = ch;
            } else {
              chunk += ch;
            }
          }
          current = chunk;
        }
      }
    }
    if (current) lines.push(current);
  }

  return lines;
}

/**
 * Generates an A4 Portrait multi-page PDF containing the full exam score summary,
 * subtest passing grade table, and detailed question + answer key + explanation booklet.
 */
export async function generateReviewPdf(input: ReviewPdfInput): Promise<Uint8Array> {
  const pdfDoc = await PDFDocument.create();
  pdfDoc.setTitle(`Hasil & Pembahasan - ${toWinAnsi(input.packageTitle)}`);
  pdfDoc.setAuthor("CPNSbisa!");
  pdfDoc.setCreator("CPNSbisa! Study Notes PDF Engine");

  const fontRegular = await pdfDoc.embedFont(StandardFonts.Helvetica);
  const fontBold = await pdfDoc.embedFont(StandardFonts.HelveticaBold);

  const W = 595.28; // A4 Portrait width
  const H = 841.89; // A4 Portrait height
  const marginX = 42;
  const contentW = W - marginX * 2;
  const bottomLimit = 52;

  const C_ROYAL = rgb(0.067, 0.459, 0.376); // #117560
  const C_LIME = rgb(0.369, 0.918, 0.831); // #5EEAD4
  const C_NAVY = rgb(0.039, 0.122, 0.106); // #0A1F1B
  const C_INK = rgb(0.051, 0.122, 0.106); // #0D1F1B
  const C_MUTED = rgb(0.286, 0.376, 0.353); // #49605A
  const C_BORDER = rgb(0.867, 0.902, 0.878); // #DDE6E0
  const C_SOFT_BG = rgb(0.961, 0.973, 0.965); // #F5F8F6
  const C_BLUE_BG = rgb(0.902, 0.957, 0.941); // #E6F4F0
  const C_GREEN = rgb(0.082, 0.502, 0.239); // #15803D
  const C_GREEN_BG = rgb(0.863, 0.988, 0.906); // #DCFCE7
  const C_RED = rgb(0.725, 0.11, 0.11); // #B91C1C
  const C_RED_BG = rgb(0.996, 0.886, 0.886); // #FEE2E2
  const C_AMBER = rgb(0.573, 0.251, 0.055); // #92400E
  const C_AMBER_BG = rgb(0.996, 0.953, 0.78); // #FEF3C7
  const C_WHITE = rgb(1, 1, 1);

  const pages: PDFPage[] = [];
  let page!: PDFPage;
  let y = H - 46;

  function startNewPage(isFirst: boolean) {
    page = pdfDoc.addPage([W, H]);
    pages.push(page);

    // Top accent bar
    page.drawRectangle({ x: 0, y: H - 8, width: W, height: 8, color: C_ROYAL });
    page.drawRectangle({ x: 0, y: H - 10.5, width: 120, height: 2.5, color: C_LIME });

    if (isFirst) {
      y = H - 36;
    } else {
      // Compact running header on subsequent pages
      const shortTitle = toWinAnsi(input.packageTitle).slice(0, 68);
      page.drawText("CPNSbisa! | Ringkasan & Pembahasan Soal", {
        x: marginX,
        y: H - 28,
        size: 8,
        font: fontBold,
        color: C_ROYAL,
      });
      const rW = fontRegular.widthOfTextAtSize(shortTitle, 8);
      page.drawText(shortTitle, {
        x: Math.max(marginX + 185, W - marginX - rW),
        y: H - 28,
        size: 8,
        font: fontRegular,
        color: C_MUTED,
      });
      page.drawLine({
        start: { x: marginX, y: H - 35 },
        end: { x: W - marginX, y: H - 35 },
        thickness: 0.7,
        color: C_BORDER,
      });
      y = H - 52;
    }
  }

  function ensureSpace(needed: number) {
    if (y - needed < bottomLimit) {
      startNewPage(false);
    }
  }

  function drawWrapped(
    lines: string[],
    x: number,
    size: number,
    lineHeight: number,
    font: PDFFont,
    color: ReturnType<typeof rgb>
  ) {
    for (const line of lines) {
      ensureSpace(lineHeight + 4);
      if (line) {
        page.drawText(line, { x, y: y - size, size, font, color });
      }
      y -= lineHeight;
    }
  }

  // --- PAGE 1: SUMMARY HEADER ---
  startNewPage(true);

  page.drawText("CPNSbisa!", {
    x: marginX,
    y: y - 14,
    size: 16,
    font: fontBold,
    color: C_NAVY,
  });
  page.drawText("HASIL SIMULASI CAT & BUKU PEMBAHASAN", {
    x: marginX + 88,
    y: y - 12,
    size: 9,
    font: fontBold,
    color: C_ROYAL,
  });
  const dateText = toWinAnsi(input.submittedDateLabel);
  const dateW = fontRegular.widthOfTextAtSize(dateText, 8.5);
  page.drawText(dateText, {
    x: W - marginX - dateW,
    y: y - 12,
    size: 8.5,
    font: fontRegular,
    color: C_MUTED,
  });
  y -= 26;

  // Package Title
  const titleLines = wrapParagraphs(input.packageTitle, fontBold, 13.5, contentW);
  drawWrapped(titleLines, marginX, 13.5, 17, fontBold, C_INK);
  y -= 4;

  // Participant meta line
  const modeLabel = input.isProctorVerified
    ? "Mode Ketat BKN (Terverifikasi)"
    : input.strictMode
      ? "Mode Ketat BKN"
      : "Simulasi CAT Standar";
  const metaLine = toWinAnsi(
    `Peserta: ${input.userName}  |  Percobaan #${input.attemptNumber}  |  Durasi: ${input.durationLabel}  |  ${modeLabel}`
  );
  const metaLines = wrapParagraphs(metaLine, fontRegular, 8.5, contentW);
  drawWrapped(metaLines, marginX, 8.5, 12, fontRegular, C_MUTED);
  y -= 8;

  // Score Summary Banner Box
  const bannerH = 54;
  page.drawRectangle({
    x: marginX,
    y: y - bannerH,
    width: contentW,
    height: bannerH,
    color: C_NAVY,
  });
  page.drawText("TOTAL SKOR AKHIR", {
    x: marginX + 16,
    y: y - 18,
    size: 7.5,
    font: fontBold,
    color: C_LIME,
  });
  const totalTxt = `${input.totalScore}`;
  page.drawText(totalTxt, {
    x: marginX + 16,
    y: y - 43,
    size: 24,
    font: fontBold,
    color: C_WHITE,
  });
  const totalW = fontBold.widthOfTextAtSize(totalTxt, 24);
  page.drawText(`/ ${input.maxTotal}`, {
    x: marginX + 20 + totalW,
    y: y - 40,
    size: 11,
    font: fontBold,
    color: rgb(0.796, 0.835, 0.882),
  });

  const statusTxt = input.isPassed
    ? "LULUS NILAI AMBANG BATAS (PG)"
    : "BELUM MEMENUHI PASSING GRADE";
  const statusW = fontBold.widthOfTextAtSize(statusTxt, 8.5) + 18;
  page.drawRectangle({
    x: W - marginX - statusW - 14,
    y: y - 37,
    width: statusW,
    height: 20,
    color: input.isPassed ? C_GREEN : C_RED,
  });
  page.drawText(statusTxt, {
    x: W - marginX - statusW - 5,
    y: y - 30,
    size: 8.5,
    font: fontBold,
    color: C_WHITE,
  });
  y -= bannerH + 12;

  // Subtest Breakdown Table
  const subEntries = Object.entries(input.subtestScores);
  if (subEntries.length > 0) {
    const colW = contentW / Math.min(4, subEntries.length);
    const boxH = 46;
    subEntries.slice(0, 4).forEach(([code, stat], i) => {
      const bx = marginX + i * colW;
      const bw = colW - (i < Math.min(4, subEntries.length) - 1 ? 8 : 0);
      page.drawRectangle({
        x: bx,
        y: y - boxH,
        width: bw,
        height: boxH,
        color: C_SOFT_BG,
        borderColor: C_BORDER,
        borderWidth: 0.8,
      });
      page.drawText(toWinAnsi(code), {
        x: bx + 10,
        y: y - 14,
        size: 9.5,
        font: fontBold,
        color: C_ROYAL,
      });
      const badge = stat.passed ? "LULUS" : "BELUM";
      const bW = fontBold.widthOfTextAtSize(badge, 7);
      page.drawText(badge, {
        x: bx + bw - bW - 10,
        y: y - 14,
        size: 7,
        font: fontBold,
        color: stat.passed ? C_GREEN : C_RED,
      });
      page.drawText(`${stat.score} / ${stat.maxScore}`, {
        x: bx + 10,
        y: y - 30,
        size: 12,
        font: fontBold,
        color: C_INK,
      });
      page.drawText(`Ambang Batas: ${stat.passingGrade}`, {
        x: bx + 10,
        y: y - 41,
        size: 7.5,
        font: fontRegular,
        color: C_MUTED,
      });
    });
    y -= boxH + 14;
  }

  // Filter Scope Banner
  const scopeText = input.onlyWrong
    ? `Mode Ekspor: Khusus Soal Belum Maksimal (${input.questions.length} soal ditampilkan untuk fokus evaluasi).`
    : `Mode Ekspor: Pembahasan Lengkap (${input.questions.length} soal beserta kunci jawaban dan pembahasan).`;
  page.drawRectangle({
    x: marginX,
    y: y - 22,
    width: contentW,
    height: 22,
    color: C_BLUE_BG,
  });
  page.drawText(toWinAnsi(scopeText), {
    x: marginX + 10,
    y: y - 14,
    size: 8.5,
    font: fontBold,
    color: C_ROYAL,
  });
  y -= 34;

  // --- QUESTION & EXPLANATION ITEMS ---
  if (input.questions.length === 0) {
    drawWrapped(
      ["Selamat! Tidak ada soal salah atau belum maksimal pada percobaan ini."],
      marginX,
      10,
      15,
      fontBold,
      C_GREEN
    );
  }

  for (const q of input.questions) {
    const maxWeight = Math.max(...q.options.map((o) => o.scoreWeight), 5);
    const chosen = q.options.find((o) => o.id === q.selectedOptionId);
    const earned = chosen?.scoreWeight ?? 0;

    let statusLabel = "TIDAK DIJAWAB (0)";
    let statusBg = C_RED_BG;
    let statusFg = C_RED;
    if (chosen) {
      if (earned === maxWeight) {
        statusLabel = `POIN MAKSIMAL (+${earned})`;
        statusBg = C_GREEN_BG;
        statusFg = C_GREEN;
      } else if (q.subtestCode === "TKP") {
        statusLabel = `SKOR TKP (+${earned}/${maxWeight})`;
        statusBg = C_AMBER_BG;
        statusFg = C_AMBER;
      } else {
        statusLabel = `SALAH (0)`;
        statusBg = C_RED_BG;
        statusFg = C_RED;
      }
    }

    // Ensure at least the question header + first lines fit together
    ensureSpace(88);

    // Question header strip
    const headerH = 22;
    page.drawRectangle({
      x: marginX,
      y: y - headerH,
      width: contentW,
      height: headerH,
      color: C_SOFT_BG,
      borderColor: C_BORDER,
      borderWidth: 0.7,
    });
    const qHeadLeft = toWinAnsi(`Soal No. ${q.orderNumber}  |  [${q.subtestCode}] ${q.topicName}`).slice(0, 74);
    page.drawText(qHeadLeft, {
      x: marginX + 8,
      y: y - 14,
      size: 8.5,
      font: fontBold,
      color: C_INK,
    });

    const stW = fontBold.widthOfTextAtSize(statusLabel, 7.5) + 12;
    page.drawRectangle({
      x: W - marginX - stW - 4,
      y: y - headerH + 3.5,
      width: stW,
      height: 15,
      color: statusBg,
    });
    page.drawText(statusLabel, {
      x: W - marginX - stW + 2,
      y: y - 13.5,
      size: 7.5,
      font: fontBold,
      color: statusFg,
    });
    y -= headerH + 8;

    // Question stem
    const stemLines = wrapParagraphs(q.content, fontRegular, 9.5, contentW);
    drawWrapped(stemLines, marginX, 9.5, 13.5, fontRegular, C_INK);
    y -= 4;

    // Options A..E
    for (const opt of q.options) {
      const isBest = opt.scoreWeight === maxWeight;
      const isUser = opt.id === q.selectedOptionId;
      const tags: string[] = [];
      if (isBest) tags.push(q.subtestCode === "TKP" ? `Bobot ${opt.scoreWeight}` : "Kunci");
      else if (q.subtestCode === "TKP") tags.push(`Bobot ${opt.scoreWeight}`);
      if (isUser) tags.push("Jawaban Kamu");

      const tagSuffix = tags.length > 0 ? ` [${tags.join(" | ")}]` : "";
      const optText = `${opt.label}. ${opt.content}${tagSuffix}`;
      const optFont = isBest || isUser ? fontBold : fontRegular;
      const optColor = isBest ? C_GREEN : isUser ? C_RED : C_MUTED;
      const optLines = wrapParagraphs(optText, optFont, 8.8, contentW - 14);
      drawWrapped(optLines, marginX + 10, 8.8, 12.2, optFont, optColor);
    }
    y -= 4;

    // Explanation block
    const expLines = wrapParagraphs(
      q.explanation || "Pembahasan belum tersedia untuk soal ini.",
      fontRegular,
      8.6,
      contentW - 18
    );
    const expBoxNeeded = Math.min(200, 20 + expLines.length * 12);
    ensureSpace(Math.min(70, expBoxNeeded));

    page.drawText("Pembahasan:", {
      x: marginX + 6,
      y: y - 9,
      size: 8.5,
      font: fontBold,
      color: C_ROYAL,
    });
    y -= 13;

    // Draw explanation lines with crisp left vertical cobalt bar
    for (const line of expLines) {
      ensureSpace(14);
      page.drawLine({
        start: { x: marginX + 3, y: y + 1 },
        end: { x: marginX + 3, y: y - 11 },
        thickness: 1.8,
        color: C_ROYAL,
      });
      if (line) {
        page.drawText(line, {
          x: marginX + 10,
          y: y - 9,
          size: 8.6,
          font: fontRegular,
          color: C_INK,
        });
      }
      y -= 12;
    }

    y -= 12;
  }

  // Page numbers on all pages
  const totalPages = pages.length;
  pages.forEach((p, idx) => {
    p.drawLine({
      start: { x: marginX, y: 36 },
      end: { x: W - marginX, y: 36 },
      thickness: 0.6,
      color: C_BORDER,
    });
    p.drawText("cpnsbisa.web.id | Catatan Belajar Mandiri CPNS", {
      x: marginX,
      y: 22,
      size: 7.5,
      font: fontRegular,
      color: C_MUTED,
    });
    const pgLabel = `Halaman ${idx + 1} dari ${totalPages}`;
    const pgW = fontBold.widthOfTextAtSize(pgLabel, 7.5);
    p.drawText(pgLabel, {
      x: W - marginX - pgW,
      y: 22,
      size: 7.5,
      font: fontBold,
      color: C_MUTED,
    });
  });

  return pdfDoc.save();
}
