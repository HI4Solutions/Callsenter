// The small part of Markdown the legal documents are written in (src/legal/content). Parsed on the
// server into blocks that are rendered as React elements, so no HTML is ever injected. The parser
// is strict: anything it does not know is an error, so a broken translation fails the tests
// (legal.test.ts) instead of showing stray characters on the page.
//
// Blocks: "## Heading {#id}" and "### Heading {#id}" (the id is optional), paragraphs, lists ("- "
// or "1. ", one level, continuation lines indented by two spaces), tables with a header row and
// "|---|" under it, and "---" as a divider. Inline: **bold**, *italic* and [text](href), where href
// is a path on the site, an #anchor, https: or mailto:.

export type Inline = string | { type: "strong" | "em"; children: Inline[] } | { type: "link"; href: string; children: Inline[] };

export type Block =
  | { type: "heading"; level: 2 | 3; id?: string; text: Inline[] }
  | { type: "paragraph"; text: Inline[] }
  | { type: "list"; ordered: boolean; start: number; items: Inline[][] }
  | { type: "table"; head: Inline[][]; rows: Inline[][][] }
  | { type: "rule" };

const HEADING = /^(#{1,6}) (.+?)(?: \{#([a-z0-9-]+)\})?$/;
const BULLET = /^- (.*)$/;
const NUMBERED = /^(\d+)\. (.*)$/;
const TABLE_DIVIDER = /^\|(?: *:?-{3,}:? *\|)+$/;
const INLINE = /\*\*(.+?)\*\*|\*(.+?)\*|\[([^\]]+)\]\(([^)\s]+)\)/g;
const SAFE_HREF = /^(?:\/(?!\/)[^\s]*|#[a-z0-9-]+|https:\/\/[^\s]+|mailto:[^\s@]+@[^\s@]+)$/;
const TOKEN = /\{\{([a-zA-Z]+)\}\}/g;

export class LegalMarkdownError extends Error {}

export function parseLegalMarkdown(source: string): Block[] {
  const lines = source.split("\n").map((line) => line.trimEnd());
  const blocks: Block[] = [];
  let i = 0;
  // The current line; past the end it is empty, like the empty line that ends a block.
  const current = () => lines[i] ?? "";
  const fail = (message: string): never => {
    throw new LegalMarkdownError(`line ${i + 1}: ${message}: ${JSON.stringify(current())}`);
  };
  // Headings, dividers and tables stand alone: the next line must be empty (or the end).
  const endOfBlock = () => {
    if (current() !== "") fail("leave an empty line after a heading, table or divider");
  };

  while (i < lines.length) {
    const line = current();
    if (line === "") {
      i++;
      continue;
    }
    if (/^\s/.test(line)) fail("unexpected indentation");

    const heading = HEADING.exec(line);
    if (heading) {
      const [, hashes = "", text = "", id] = heading;
      if (hashes.length !== 2 && hashes.length !== 3) fail("only ## and ### headings are allowed (the title is not part of the text)");
      blocks.push({ type: "heading", level: hashes.length === 2 ? 2 : 3, id, text: parseInline(text) });
      i++;
      endOfBlock();
      continue;
    }

    if (line === "---") {
      blocks.push({ type: "rule" });
      i++;
      endOfBlock();
      continue;
    }

    if (line.startsWith("|")) {
      const rows: string[] = [];
      while (current().startsWith("|")) {
        rows.push(current());
        i++;
      }
      const [headRow = "", divider = "", ...bodyRows] = rows;
      if (bodyRows.length === 0 || !TABLE_DIVIDER.test(divider)) {
        i -= rows.length;
        fail("a table needs a header row, a |---| row and at least one row");
      }
      const head = cells(headRow);
      const body = bodyRows.map(cells);
      if (divider.split("|").length - 2 !== head.length) fail("the |---| row must have one cell per column");
      body.forEach((row, n) => {
        if (row.length !== head.length) {
          i -= bodyRows.length - n;
          fail(`expected ${head.length} cells`);
        }
      });
      blocks.push({ type: "table", head: head.map(parseInline), rows: body.map((row) => row.map(parseInline)) });
      endOfBlock();
      continue;
    }

    const numbered = NUMBERED.exec(line);
    if (numbered || BULLET.test(line)) {
      const ordered = numbered !== null;
      const start = numbered ? Number(numbered[1]) : 1;
      const items: string[] = [];
      while (current() !== "") {
        const next = current();
        const item = ordered ? NUMBERED.exec(next) : BULLET.exec(next);
        if (item) {
          const [, first = "", second = ""] = item;
          if (ordered && Number(first) !== start + items.length) fail("numbered items must count up from the first");
          items.push(ordered ? second : first);
        } else if (/^ {2}\S/.test(next)) {
          // The first line of a list is always an item, so there is one to continue.
          items.push(`${items.pop() ?? ""} ${next.trim()}`);
        } else {
          fail("a list item continues with two spaces of indentation, and the list ends with an empty line");
        }
        i++;
      }
      if (items.some((item) => item.trim() === "")) fail("empty list item");
      blocks.push({ type: "list", ordered, start, items: items.map(parseInline) });
      continue;
    }

    const paragraph: string[] = [];
    while (current() !== "") {
      const next = current();
      if (paragraph.length > 0 && (HEADING.test(next) || next.startsWith("|") || BULLET.test(next) || NUMBERED.test(next) || next === "---")) {
        fail("leave an empty line before a heading, table, list or divider");
      }
      if (/^\s/.test(next)) fail("unexpected indentation");
      paragraph.push(next);
      i++;
    }
    blocks.push({ type: "paragraph", text: parseInline(paragraph.join(" ")) });
  }
  return blocks;
}

function cells(row: string): string[] {
  if (!row.endsWith("|")) throw new LegalMarkdownError(`a table row must end with |: ${JSON.stringify(row)}`);
  return row
    .slice(1, -1)
    .split("|")
    .map((cell) => cell.trim());
}

export function parseInline(text: string): Inline[] {
  const result: Inline[] = [];
  let last = 0;
  for (const match of text.matchAll(INLINE)) {
    if (match.index > last) result.push(text.slice(last, match.index));
    const [, strong, em, label, href] = match;
    if (strong !== undefined) result.push({ type: "strong", children: parseInline(strong) });
    else if (em !== undefined) result.push({ type: "em", children: parseInline(em) });
    else if (label !== undefined && href !== undefined) {
      if (!SAFE_HREF.test(href)) throw new LegalMarkdownError(`link not allowed: ${href}`);
      result.push({ type: "link", href, children: parseInline(label) });
    }
    last = match.index + match[0].length;
  }
  if (last < text.length) result.push(text.slice(last));
  for (const part of result) {
    if (typeof part === "string" && /\*|\]\(|\{\{|\}\}|`|<|>/.test(part)) {
      throw new LegalMarkdownError(`unexpected markup in text: ${JSON.stringify(part)}`);
    }
  }
  return result;
}

// The text without markup: for anchors, metadata and the tests.
export function plainText(inline: Inline[]): string {
  return inline.map((part) => (typeof part === "string" ? part : plainText(part.children))).join("");
}

// Fills in {{name}} with the values given (Markdown), and fails on a name it does not know.
export function fillTokens(source: string, values: Record<string, string>): string {
  return source.replace(TOKEN, (_, name: string) => {
    const value = Object.hasOwn(values, name) ? values[name] : undefined;
    if (value === undefined) throw new LegalMarkdownError(`unknown token {{${name}}}`);
    return value;
  });
}

export function tokensIn(source: string): string[] {
  return [...source.matchAll(TOKEN)].map(([, name = ""]) => name);
}
