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
        <strong key={i} className="font-bold text-[#0D1F1B] dark:text-white">
          {part.slice(2, -2)}
        </strong>
      );
    }
    if (part.startsWith("`") && part.endsWith("`")) {
      return (
        <code
          key={i}
          className="px-1.5 py-0.5 rounded bg-[#E6F4F0] dark:bg-[#102b25] text-[#0A5042] dark:text-[#5EEAD4] text-xs font-mono"
        >
          {part.slice(1, -1)}
        </code>
      );
    }
    if (part.startsWith("*") && part.endsWith("*")) {
      return <em key={i}>{part.slice(1, -1)}</em>;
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
      blocks.push(<hr key={i} className="my-4 border-[#DDE6E0] dark:border-[#223630]" />);
      i++;
    } else if (line.startsWith("## ")) {
      const text = line.slice(3).trim();
      blocks.push(
        <h2
          key={i}
          id={`sec-${slugifyHeading(text)}`}
          className="text-lg sm:text-xl font-extrabold pt-4 scroll-mt-20 text-[#0D1F1B] dark:text-white border-b border-[#E6F4F0] dark:border-[#182723] pb-1.5"
        >
          {text}
        </h2>
      );
      i++;
    } else if (line.startsWith("### ")) {
      blocks.push(
        <h3 key={i} className="text-base font-bold pt-2 text-[#0A5042] dark:text-[#5EEAD4]">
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
          className="my-2 rounded-xl bg-[#E6F4F0] dark:bg-[#102b25]/70 border border-[#E4F5EF] dark:border-[#153830] p-4 space-y-1.5 text-sm leading-relaxed text-[#182723] dark:text-slate-200"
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
          <div key={`tbl-${i}`} className="overflow-x-auto my-2">
            <table className="w-full text-sm border border-[#DDE6E0] dark:border-[#223630] rounded-lg">
              <thead className="bg-[#F5F8F6] dark:bg-[#182723]">
                <tr>
                  {parsed[0].map((h, hi) => (
                    <th
                      key={hi}
                      className="px-3 py-2 text-left font-bold border-b border-[#DDE6E0] dark:border-[#223630] text-[#0D1F1B] dark:text-white"
                    >
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-[#DDE6E0] dark:divide-[#223630]">
                {parsed.slice(1).map((row, ri) => (
                  <tr key={ri} className="even:bg-[#F8FAF9] dark:even:bg-[#0D1F1B]/40">
                    {row.map((cell, ci) => (
                      <td key={ci} className="px-3 py-2 align-top text-[#182723] dark:text-slate-200">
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
          className="list-disc pl-5 space-y-1.5 text-sm leading-relaxed text-[#182723] dark:text-slate-200"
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
          className="list-decimal pl-5 space-y-1.5 text-sm leading-relaxed text-[#182723] dark:text-slate-200"
        >
          {items.map((item, idx) => (
            <li key={idx}>{renderInlineFormatting(item)}</li>
          ))}
        </ol>
      );
    } else {
      blocks.push(
        <p key={i} className="text-sm leading-relaxed text-[#182723] dark:text-slate-200">
          {renderInlineFormatting(line)}
        </p>
      );
      i++;
    }
  }

  return blocks;
}
