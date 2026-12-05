import React from "react";

export function slugifyHeading(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-");
}

export function extractHeadings(markdown: string): Array<{ id: string; text: string }> {
  const headings: Array<{ id: string; text: string }> = [];
  for (const rawLine of markdown.split("\n")) {
    const line = rawLine.trim();
    if (line.startsWith("## ")) {
      const text = line.slice(3).trim();
      headings.push({ id: `sec-${slugifyHeading(text)}`, text });
    }
  }
  return headings;
}

export function renderInlineFormatting(text: string): React.ReactNode[] {
  const parts = text.split(/(\*\*[^*]+\*\*|`[^`]+`|\*[^*]+\*)/g);
  return parts.map((part, i) => {
    if (part.startsWith("**") && part.endsWith("**")) {
      return (
        <strong key={i} className="font-semibold text-[#101A17] dark:text-[#F2F7F4]">
          {part.slice(2, -2)}
        </strong>
      );
    }
    if (part.startsWith("`") && part.endsWith("`")) {
      return (
        <code
          key={i}
          className="px-1.5 py-0.5 rounded bg-[#EDF4F0] dark:bg-[#17211E] text-[#0F6855] dark:text-[#7FD9C8] text-[13.5px] font-mono"
        >
          {part.slice(1, -1)}
        </code>
      );
    }
    if (part.startsWith("*") && part.endsWith("*")) {
      return (
        <em key={i} className="italic">
          {part.slice(1, -1)}
        </em>
      );
    }
    return <React.Fragment key={i}>{part}</React.Fragment>;
  });
}

export function renderMarkdownBlocks(markdown: string) {
  const lines = markdown.split("\n");
  const blocks: React.ReactNode[] = [];
  let i = 0;

  while (i < lines.length) {
    const line = lines[i].trim();
    if (!line) {
      i++;
      continue;
    }

    if (line === "---") {
      blocks.push(<hr key={i} className="my-6 border-[#E5E3DB] dark:border-[#25302C]" />);
      i++;
    } else if (line.startsWith("## ")) {
      const text = line.slice(3).trim();
      blocks.push(
        <h2
          key={i}
          id={`sec-${slugifyHeading(text)}`}
          className="font-editorial text-[22px] sm:text-[26px] font-bold tracking-[-0.015em] leading-[1.28] pt-7 pb-2.5 scroll-mt-24 text-[#101A17] dark:text-[#F2F7F4] border-b border-[#E5E3DB] dark:border-[#25302C]"
        >
          {text}
        </h2>
      );
      i++;
    } else if (line.startsWith("### ")) {
      blocks.push(
        <h3
          key={i}
          className="text-[16.5px] sm:text-[18px] font-bold pt-4 text-[#0F6855] dark:text-[#7FD9C8] leading-snug"
        >
          {line.slice(4)}
        </h3>
      );
      i++;
    } else if (line.startsWith("> ")) {
      const quoteLines: string[] = [];
      while (i < lines.length && lines[i].trim().startsWith("> ")) {
        quoteLines.push(lines[i].trim().slice(2));
        i++;
      }
      blocks.push(
        <blockquote
          key={`bq-${i}`}
          className="my-4 rounded-r-2xl bg-[#F4F5F0] dark:bg-[#17211E] border-l-[3px] border-[#117560] dark:border-[#6EE0CC] px-4 sm:px-5 py-3.5 sm:py-4 space-y-2 text-[15px] sm:text-[15.5px] leading-[1.78] text-[#24322D] dark:text-[#D8E2DD]"
        >
          {quoteLines.map((ql, idx) => (
            <p key={idx}>{renderInlineFormatting(ql)}</p>
          ))}
        </blockquote>
      );
    } else if (line.startsWith("|")) {
      const tableLines: string[] = [];
      while (i < lines.length && lines[i].trim().startsWith("|")) {
        tableLines.push(lines[i].trim());
        i++;
      }
      const parsed = tableLines
        .filter((l) => !/^\|[\s:|-]+\|$/.test(l))
        .map((l) =>
          l
            .split("|")
            .slice(1, -1)
            .map((c) => c.trim())
        );
      if (parsed.length > 0) {
        blocks.push(
          <div
            key={`tbl-${i}`}
            className="overflow-x-auto my-4 rounded-xl border border-[#E5E3DB] dark:border-[#25302C]"
          >
            <table className="w-full text-[14.5px] leading-[1.65]">
              <thead className="bg-[#F3F2EC] dark:bg-[#1B2320]">
                <tr>
                  {parsed[0].map((h, hi) => (
                    <th
                      key={hi}
                      className="px-3.5 py-2.5 text-left font-bold border-b border-[#E5E3DB] dark:border-[#25302C] text-[#101A17] dark:text-[#F2F7F4]"
                    >
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E5E3DB] dark:divide-[#25302C]">
                {parsed.slice(1).map((row, ri) => (
                  <tr key={ri} className="even:bg-[#FAF9F5] dark:even:bg-[#0F1513]">
                    {row.map((cell, ci) => (
                      <td
                        key={ci}
                        className="px-3.5 py-2.5 align-top text-[#24322D] dark:text-[#D8E2DD]"
                      >
                        {renderInlineFormatting(cell)}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        );
      }
    } else if (line.startsWith("- ")) {
      const items: string[] = [];
      while (i < lines.length && lines[i].trim().startsWith("- ")) {
        items.push(lines[i].trim().slice(2));
        i++;
      }
      blocks.push(
        <ul
          key={`ul-${i}`}
          className="list-disc pl-5 sm:pl-6 space-y-2 text-[15.5px] sm:text-[16.5px] leading-[1.82] text-[#24322D] dark:text-[#D8E2DD] marker:text-[#117560] dark:marker:text-[#6EE0CC]"
        >
          {items.map((item, idx) => (
            <li key={idx}>{renderInlineFormatting(item)}</li>
          ))}
        </ul>
      );
    } else if (/^\d+\.\s/.test(line)) {
      const items: string[] = [];
      while (i < lines.length && /^\d+\.\s/.test(lines[i].trim())) {
        items.push(lines[i].trim().replace(/^\d+\.\s/, ""));
        i++;
      }
      blocks.push(
        <ol
          key={`ol-${i}`}
          className="list-decimal pl-5 sm:pl-6 space-y-2 text-[15.5px] sm:text-[16.5px] leading-[1.82] text-[#24322D] dark:text-[#D8E2DD] marker:font-semibold marker:text-[#0F6855] dark:marker:text-[#6EE0CC]"
        >
          {items.map((item, idx) => (
            <li key={idx}>{renderInlineFormatting(item)}</li>
          ))}
        </ol>
      );
    } else {
      blocks.push(
        <p
          key={i}
          className="text-[15.5px] sm:text-[16.5px] leading-[1.82] text-[#24322D] dark:text-[#D8E2DD]"
        >
          {renderInlineFormatting(line)}
        </p>
      );
      i++;
    }
  }

  return blocks;
}
