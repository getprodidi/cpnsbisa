import type { SuratDocumentModel } from "./surat-templates-2026";

const PAGE_W = 595.28; // A4 portrait width (pt)
const PAGE_H = 841.89; // A4 portrait height (pt)
const MARGIN_X = 56; // ~2.0 cm Tata Naskah Dinas margin
const CONTENT_W = PAGE_W - MARGIN_X * 2;
const TOP_Y = 792;
const BOTTOM_MIN_Y = 52;
const FONT_SIZE = 10.5;
const LINE_H = 14.0;

export function sanitizePdfText(input: string): string {
  // pdf-lib StandardFonts use WinAnsi encoding; normalize unsupported glyphs cleanly
  return input
    .replace(/[\u2018\u2019]/g, "'")
    .replace(/[\u201C\u201D]/g, '"')
    .replace(/[\u2013\u2014]/g, "-")
    .replace(/\u2022/g, "-")
    .replace(/\u200B/g, "")
    .replace(/[^\x20-\x7E\xA0-\xFF]/g, " ");
}

export function escapeHtml(s: string): string {
  return s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function wrapTextLines(
  text: string,
  maxWidth: number,
  font: { widthOfTextAtSize: (t: string, size: number) => number },
  fontSize: number
): string[] {
  const clean = sanitizePdfText(text).trim();
  if (!clean) return [""];
  const words = clean.split(/\s+/).filter(Boolean);
  const lines: string[] = [];
  let current = "";

  for (const rawWord of words) {
    // Hard-break super long unspaced tokens (e.g., long URLs or continuous text) so they never overflow
    if (font.widthOfTextAtSize(rawWord, fontSize) > maxWidth) {
      if (current) {
        lines.push(current);
        current = "";
      }
      let chunk = "";
      for (const ch of rawWord) {
        const nextChunk = chunk + ch;
        if (chunk && font.widthOfTextAtSize(nextChunk, fontSize) > maxWidth) {
          lines.push(chunk);
          chunk = ch;
        } else {
          chunk = nextChunk;
        }
      }
      if (chunk) current = chunk;
      continue;
    }

    if (!current) {
      current = rawWord;
      continue;
    }
    const candidate = `${current} ${rawWord}`;
    if (font.widthOfTextAtSize(candidate, fontSize) <= maxWidth) {
      current = candidate;
    } else {
      lines.push(current);
      current = rawWord;
    }
  }
  if (current) lines.push(current);
  return lines.length > 0 ? lines : [""];
}

/**
 * Generates a multi-page A4 PDF directly from SuratDocumentModel.
 * - Automatic pagination via ensureSpace() so long text NEVER overlaps the signature block.
 * - Clean empty space for e-Meterai (left) & signature (right), with ZERO printed border/text
 *   inside the meterai zone so Peruri e-Meterai QR never collides with printed elements.
 */
export async function buildSuratPdfBytes(doc: SuratDocumentModel): Promise<Uint8Array> {
  const { PDFDocument, StandardFonts, rgb } = await import("pdf-lib");
  const pdfDoc = await PDFDocument.create();
  let page = pdfDoc.addPage([PAGE_W, PAGE_H]);
  const fontRegular = await pdfDoc.embedFont(StandardFonts.TimesRoman);
  const fontBold = await pdfDoc.embedFont(StandardFonts.TimesRomanBold);
  const ink = rgb(0.07, 0.07, 0.07);

  let y = TOP_Y;

  const ensureSpace = (needed: number) => {
    if (y - needed < BOTTOM_MIN_Y) {
      page = pdfDoc.addPage([PAGE_W, PAGE_H]);
      y = TOP_Y;
    }
  };

  const drawTextLine = (
    text: string,
    x: number,
    opts?: { bold?: boolean; size?: number }
  ) => {
    const f = opts?.bold ? fontBold : fontRegular;
    const size = opts?.size ?? FONT_SIZE;
    page.drawText(sanitizePdfText(text), { x, y, size, font: f, color: ink });
  };

  const drawParagraph = (
    text: string,
    opts?: { bold?: boolean; indent?: number; align?: "left" | "center" | "right"; gapAfter?: number; size?: number }
  ) => {
    const f = opts?.bold ? fontBold : fontRegular;
    const size = opts?.size ?? FONT_SIZE;
    const indent = opts?.indent ?? 0;
    const lh = size === FONT_SIZE ? LINE_H : size * 1.38;
    const lines = wrapTextLines(text, CONTENT_W - indent, f, size);
    for (const line of lines) {
      ensureSpace(lh);
      let x = MARGIN_X + indent;
      if (opts?.align === "center") {
        x = (PAGE_W - f.widthOfTextAtSize(line, size)) / 2;
      } else if (opts?.align === "right") {
        x = PAGE_W - MARGIN_X - f.widthOfTextAtSize(line, size);
      }
      page.drawText(line, { x, y, size, font: f, color: ink });
      y -= lh;
    }
    if (opts?.gapAfter) {
      y -= opts.gapAfter;
    }
  };

  // Pre-compute signature height so we can keep the final closing paragraph together with the signature
  const sig = doc.signature;
  const sigBlockWidth = 225;
  const sigX = PAGE_W - MARGIN_X - sigBlockWidth;
  const sigRoleLines = wrapTextLines(sig.roleLine, sigBlockWidth, fontRegular, FONT_SIZE);
  const sigNameLines = wrapTextLines(sig.signerNameLine, sigBlockWidth, fontBold, FONT_SIZE);
  const blankSignHeight = sig.meteraiMode === "stamp_center" ? 64 : 60;
  const totalSigHeight =
    10 +
    (sig.showDateLine ? LINE_H : 0) +
    sigRoleLines.length * LINE_H +
    blankSignHeight +
    sigNameLines.length * LINE_H;

  doc.blocks.forEach((block, blockIdx) => {
    const isLastBlock = blockIdx === doc.blocks.length - 1;
    switch (block.type) {
      case "topBadge": {
        drawParagraph(block.text, { align: "right", size: 9.5, gapAfter: 6 });
        break;
      }

      case "lampiranHeader": {
        const blockStartX = PAGE_W - MARGIN_X - 245;
        const valX = blockStartX + 48;
        const valW = PAGE_W - MARGIN_X - valX;
        for (const row of block.rows) {
          if (!row.value) {
            ensureSpace(13);
            drawTextLine(row.label, blockStartX, { bold: true, size: 9.5 });
            y -= 13;
          } else {
            const valLines = wrapTextLines(row.value, valW, fontRegular, 9.5);
            ensureSpace(valLines.length * 13);
            drawTextLine(row.label, blockStartX, { size: 9.5 });
            drawTextLine(":", valX - 8, { size: 9.5 });
            for (const vl of valLines) {
              drawTextLine(vl, valX, { size: 9.5 });
              y -= 13;
            }
          }
        }
        y -= 10;
        break;
      }

      case "dateRight": {
        drawParagraph(block.text, { align: "right", gapAfter: 6 });
        break;
      }

      case "metaRows": {
        const labelX = MARGIN_X;
        const colonX = MARGIN_X + 60;
        const valX = MARGIN_X + 70;
        const valW = PAGE_W - MARGIN_X - valX;
        for (const row of block.rows) {
          const valFont = row.boldValue ? fontBold : fontRegular;
          const valLines = wrapTextLines(row.value, valW, valFont, FONT_SIZE);
          ensureSpace(valLines.length * LINE_H);
          drawTextLine(row.label, labelX);
          drawTextLine(":", colonX);
          for (const vl of valLines) {
            drawTextLine(vl, valX, { bold: row.boldValue });
            y -= LINE_H;
          }
        }
        y -= 8;
        break;
      }

      case "addressee": {
        const boldSet = new Set(block.boldIndices ?? []);
        block.lines.forEach((line, idx) => {
          drawParagraph(line, { bold: boldSet.has(idx) });
        });
        y -= 8;
        break;
      }

      case "title": {
        drawParagraph(block.text, { bold: true, align: "center", size: 12, gapAfter: 12 });
        break;
      }

      case "paragraph": {
        if (isLastBlock) {
          // Keep final closing paragraph ("Demikian...") attached to the signature block (no orphan signature!)
          const f = block.bold ? fontBold : fontRegular;
          const closingLines = wrapTextLines(block.text, CONTENT_W, f, FONT_SIZE);
          ensureSpace(closingLines.length * LINE_H + 6 + totalSigHeight);
        }
        drawParagraph(block.text, { bold: block.bold, gapAfter: 6 });
        break;
      }

      case "bioRows": {
        const labelX = MARGIN_X + 12;
        const maxMeasuredLabel = Math.max(
          ...block.rows.map((r) => fontRegular.widthOfTextAtSize(sanitizePdfText(r.label), FONT_SIZE)),
          112
        );
        const labelColW = Math.min(194, Math.max(118, maxMeasuredLabel + 8));
        const colonX = labelX + labelColW + 4;
        const valX = colonX + 10;
        const valW = PAGE_W - MARGIN_X - valX;

        for (const row of block.rows) {
          const labelLines = wrapTextLines(row.label, labelColW, fontRegular, FONT_SIZE);
          const valLines = wrapTextLines(row.value, valW, fontRegular, FONT_SIZE);
          const rowLineCount = Math.max(labelLines.length, valLines.length);
          ensureSpace(rowLineCount * LINE_H + 2);

          for (let i = 0; i < rowLineCount; i++) {
            if (labelLines[i]) drawTextLine(labelLines[i], labelX);
            if (i === 0) drawTextLine(":", colonX);
            if (valLines[i]) drawTextLine(valLines[i], valX);
            y -= LINE_H;
          }
        }
        y -= 6;
        break;
      }

      case "orderedList": {
        const numX = MARGIN_X + 10;
        const textX = MARGIN_X + 26;
        const itemW = PAGE_W - MARGIN_X - textX;

        block.items.forEach((item, idx) => {
          const lines = wrapTextLines(item, itemW, fontRegular, FONT_SIZE);
          // Keep at least first 2 lines of an item together on the same page
          ensureSpace(Math.min(lines.length, 2) * LINE_H);
          lines.forEach((line, lineIdx) => {
            ensureSpace(LINE_H);
            if (lineIdx === 0) {
              drawTextLine(`${idx + 1}.`, numX);
            }
            drawTextLine(line, textX);
            y -= LINE_H;
          });
          y -= 2;
        });
        y -= 4;
        break;
      }
    }
  });

  // Atomic signature block: never splits across pages & never prints text/border over e-Meterai zone
  ensureSpace(totalSigHeight);
  y -= 8;

  if (sig.showDateLine) {
    drawTextLine(sig.dateLine, sigX);
    y -= LINE_H;
  }

  for (const rl of sigRoleLines) {
    drawTextLine(rl, sigX);
    y -= LINE_H;
  }

  // Intentionally clean blank space: left side for e-Meterai / meterai tempel Rp10.000, right side for signature
  y -= blankSignHeight;

  for (const nl of sigNameLines) {
    drawTextLine(nl, sigX, { bold: true });
    y -= LINE_H;
  }

  return pdfDoc.save();
}

/**
 * Generates an editable Microsoft Word (.doc) HTML document from SuratDocumentModel.
 * Exact text parity with Preview and PDF, with clean empty space (no printed border) for e-Meterai.
 */
export function buildSuratWordHtml(doc: SuratDocumentModel): string {
  const parts: string[] = [];

  for (const block of doc.blocks) {
    switch (block.type) {
      case "topBadge":
        parts.push(
          `<p style="text-align:right;font-size:9.5pt;color:#333;margin-bottom:8pt;">${escapeHtml(
            block.text
          )}</p>`
        );
        break;

      case "lampiranHeader": {
        const rowsHtml = block.rows
          .map((r) =>
            r.value
              ? `<tr><td style="width:52pt;vertical-align:top;">${escapeHtml(
                  r.label
                )}</td><td style="width:10pt;vertical-align:top;">:</td><td style="vertical-align:top;">${escapeHtml(
                  r.value
                )}</td></tr>`
              : `<tr><td colspan="3" style="font-weight:bold;">${escapeHtml(r.label)}</td></tr>`
          )
          .join("");
        parts.push(
          `<table style="width:240pt;margin-left:auto;border-collapse:collapse;font-size:10pt;margin-bottom:14pt;">${rowsHtml}</table>`
        );
        break;
      }

      case "dateRight":
        parts.push(`<p style="text-align:right;margin-bottom:10pt;">${escapeHtml(block.text)}</p>`);
        break;

      case "metaRows": {
        const rowsHtml = block.rows
          .map(
            (r) =>
              `<tr><td style="width:65pt;vertical-align:top;">${escapeHtml(
                r.label
              )}</td><td style="width:10pt;vertical-align:top;">:</td><td style="vertical-align:top;${
                r.boldValue ? "font-weight:bold;" : ""
              }">${escapeHtml(r.value)}</td></tr>`
          )
          .join("");
        parts.push(
          `<table style="width:100%;border-collapse:collapse;margin-bottom:10pt;">${rowsHtml}</table>`
        );
        break;
      }

      case "addressee": {
        const boldSet = new Set(block.boldIndices ?? []);
        const linesHtml = block.lines
          .map((line, i) =>
            boldSet.has(i) ? `<strong>${escapeHtml(line)}</strong>` : escapeHtml(line)
          )
          .join("<br/>");
        parts.push(`<p style="margin-bottom:10pt;">${linesHtml}</p>`);
        break;
      }

      case "title":
        parts.push(
          `<h2 style="text-align:center;font-size:13pt;font-weight:bold;text-transform:uppercase;margin:4pt 0 14pt 0;">${escapeHtml(
            block.text
          )}</h2>`
        );
        break;

      case "paragraph": {
        const styles = ["margin:0 0 8pt 0"];
        if (block.justify) styles.push("text-align:justify");
        if (block.bold) styles.push("font-weight:bold");
        parts.push(`<p style="${styles.join(";")}">${escapeHtml(block.text)}</p>`);
        break;
      }

      case "bioRows": {
        const hasLongLabel = block.rows.some((r) => r.label.length > 24);
        const labelW = hasLongLabel ? "40%" : "32%";
        const rowsHtml = block.rows
          .map(
            (r) =>
              `<tr><td style="width:${labelW};vertical-align:top;padding:1.5pt 4pt 1.5pt 12pt;">${escapeHtml(
                r.label
              )}</td><td style="width:12pt;vertical-align:top;padding:1.5pt 0;">:</td><td style="vertical-align:top;padding:1.5pt 0;">${escapeHtml(
                r.value
              )}</td></tr>`
          )
          .join("");
        parts.push(
          `<table style="width:100%;border-collapse:collapse;margin:2pt 0 10pt 0;">${rowsHtml}</table>`
        );
        break;
      }

      case "orderedList": {
        const itemsHtml = block.items
          .map(
            (item) =>
              `<li style="margin-bottom:3.5pt;${
                block.justify ? "text-align:justify;" : ""
              }">${escapeHtml(item)}</li>`
          )
          .join("");
        parts.push(`<ol style="margin:0 0 10pt 22pt;padding:0;">${itemsHtml}</ol>`);
        break;
      }
    }
  }

  const sig = doc.signature;
  const blankHeightPt = sig.meteraiMode === "stamp_center" ? 68 : 64;
  const sigDateRow = sig.showDateLine
    ? `<tr><td style="padding-bottom:2pt;">${escapeHtml(sig.dateLine)}</td></tr>`
    : "";
  const sigHtml = `
    <table style="width:230pt;margin-left:auto;margin-top:16pt;border-collapse:collapse;page-break-inside:avoid;">
      ${sigDateRow}
      <tr><td>${escapeHtml(sig.roleLine)}</td></tr>
      <tr><td style="height:${blankHeightPt}pt;">&nbsp;</td></tr>
      <tr><td><strong>${escapeHtml(sig.signerNameLine)}</strong></td></tr>
    </table>
  `;

  return `<!DOCTYPE html>
<html xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:w="urn:schemas-microsoft-com:office:word" lang="id">
<head>
<meta charset="utf-8" />
<title>${escapeHtml(doc.fileSlug)}</title>
<style>
  @page Section1 { size: 21cm 29.7cm; margin: 2.2cm 2.2cm 2.2cm 2.2cm; }
  div.Section1 { page: Section1; }
  body { font-family: "Times New Roman", Times, serif; font-size: 11pt; line-height: 1.45; color: #111111; }
  p { margin: 0 0 8pt 0; }
  td { font-family: "Times New Roman", Times, serif; font-size: 11pt; line-height: 1.45; }
</style>
</head>
<body>
<div class="Section1">
${parts.join("\n")}
${sigHtml}
</div>
</body>
</html>`;
}
