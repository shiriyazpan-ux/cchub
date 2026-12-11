import fs from "node:fs";
import path from "node:path";
import type { ReactNode } from "react";

// Renders one of the English text files in app/en/_content/*.md at build time.
// No package and no raw HTML: only the small Markdown subset below becomes React
// elements, so a pasted text cannot inject markup or scripts.
//
//   # Page title                 -> page heading (first one only)
//   Last updated: 2 December 2026 -> badge above the heading
//   ## Section                   -> a card
//   ### Sub-heading / question   -> heading inside the card
//   - item  /  1. item           -> list
//   **bold**, [text](https://…), [text](/en/terms), [text](mailto:…)
//   blank line                   -> new paragraph

type Block =
  | { type: "h3"; text: string }
  | { type: "p"; text: string }
  | { type: "ul" | "ol"; items: string[] };

type Section = { title: string | null; blocks: Block[] };

export type ParsedDoc = { title: string | null; updated: string | null; intro: Block[]; sections: Section[]; placeholder: boolean };

export function readDoc(name: string): ParsedDoc {
  const file = path.join(process.cwd(), "app", "en", "_content", `${name}.md`);
  return parseDoc(fs.readFileSync(file, "utf8"));
}

export function parseDoc(source: string): ParsedDoc {
  // HTML comments (editing notes at the top of each file) are never shown.
  const body = source.replace(/^﻿/, "").replace(/\r\n?/g, "\n").replace(/<!--[\s\S]*?-->/g, "");
  const lines = body.split("\n");
  let title: string | null = null;
  let updated: string | null = null;
  const intro: Block[] = [];
  const sections: Section[] = [];
  let target = intro;
  let paragraph: string[] = [];
  let list: { type: "ul" | "ol"; items: string[] } | null = null;

  const flush = () => {
    if (paragraph.length) target.push({ type: "p", text: paragraph.join(" ") });
    if (list) target.push(list);
    paragraph = [];
    list = null;
  };

  for (const raw of lines) {
    const line = raw.trim();
    if (!line) { flush(); continue; }
    if (line === "---") continue;
    let match: RegExpMatchArray | null;
    if ((match = line.match(/^#\s+(.*)$/))) {
      flush();
      if (title === null) title = match[1].trim();
      else target.push({ type: "h3", text: match[1].trim() });
    } else if ((match = line.match(/^##\s+(.*)$/))) {
      flush();
      const section: Section = { title: match[1].trim(), blocks: [] };
      sections.push(section);
      target = section.blocks;
    } else if ((match = line.match(/^#{3,6}\s+(.*)$/))) {
      flush();
      target.push({ type: "h3", text: match[1].trim() });
    } else if (updated === null && !sections.length && (match = line.replace(/[*_]/g, "").match(/^(?:last updated|updated|effective date)\s*:\s*(.+)$/i))) {
      flush();
      updated = match[1].trim();
    } else if ((match = line.match(/^[-*+]\s+(.*)$/)) || (match = line.match(/^\d+[.)]\s+(.*)$/))) {
      const type = /^\d/.test(line) ? "ol" : "ul";
      if (paragraph.length) { target.push({ type: "p", text: paragraph.join(" ") }); paragraph = []; }
      if (!list || list.type !== type) { if (list) target.push(list); list = { type, items: [] }; }
      list.items.push(match[1].trim());
    } else {
      if (list) { target.push(list); list = null; }
      paragraph.push(line);
    }
  }
  flush();
  const placeholder = /this page is a placeholder/i.test(body);
  return { title, updated, intro, sections, placeholder };
}

const linkClass = "font-bold text-blue-700 underline underline-offset-4 hover:text-blue-900";

function safeHref(href: string): string | null {
  if (/^(https:\/\/|mailto:)/i.test(href)) return href;
  if (/^\/(?!\/)/.test(href)) return href;
  return null;
}

// **bold** and [text](href). Everything else stays plain text.
export function inline(text: string): ReactNode[] {
  const out: ReactNode[] = [];
  const pattern = /\*\*(.+?)\*\*|\[([^\]]+)\]\(([^)\s]+)\)/g;
  let last = 0;
  let key = 0;
  for (const match of text.matchAll(pattern)) {
    if (match.index! > last) out.push(text.slice(last, match.index));
    if (match[1] !== undefined) {
      out.push(<strong key={key++} className="font-black text-[#071B4D]">{inline(match[1])}</strong>);
    } else {
      const href = safeHref(match[3]);
      out.push(href
        ? <a key={key++} className={linkClass} href={href} {...(href.startsWith("/") && !href.startsWith("/en") ? { hrefLang: "he" } : {})}>{match[2]}</a>
        : match[2]);
    }
    last = match.index! + match[0].length;
  }
  if (last < text.length) out.push(text.slice(last));
  return out;
}

export function Blocks({ blocks }: { blocks: Block[] }) {
  return (
    <>
      {blocks.map((block, index) => {
        if (block.type === "h3") return <h3 key={index} className="mt-2 text-xl font-black leading-8">{inline(block.text)}</h3>;
        if (block.type === "p") return <p key={index} className="leading-8 text-slate-600">{inline(block.text)}</p>;
        const List = block.type === "ol" ? "ol" : "ul";
        return (
          <List key={index} className={`grid gap-2 ps-6 leading-8 text-slate-600 ${block.type === "ol" ? "list-decimal" : "list-disc"}`}>
            {block.items.map((item, i) => <li key={i}>{inline(item)}</li>)}
          </List>
        );
      })}
    </>
  );
}
