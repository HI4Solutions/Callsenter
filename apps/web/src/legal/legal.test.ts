import { LOCALE_CODES } from "@veriqall/shared";
import { describe, expect, it } from "vitest";
import { LEGAL_PATHS } from "@/lib/site";
import { LEGAL_DOCUMENT_KEYS, LEGAL_DOCUMENTS, type LegalDocumentKey, loadLegalText } from "./documents";
import { type Block, type Inline, fillTokens, LegalMarkdownError, parseInline, parseLegalMarkdown, plainText, tokensIn } from "./markdown";
import { tokenValues } from "./render";

const values = tokenValues({ orgNumber: "[org]", address: "[address]", email: "[email]" });

async function parsed(key: LegalDocumentKey, locale: (typeof LOCALE_CODES)[number]) {
  const text = await loadLegalText(key, locale);
  return { text, blocks: parseLegalMarkdown(fillTokens(text.body, values)) };
}

function hrefs(parts: Inline[]): string[] {
  return parts.flatMap((part) => (typeof part === "string" ? [] : part.type === "link" ? [part.href, ...hrefs(part.children)] : hrefs(part.children)));
}

function inlines(block: Block): Inline[][] {
  switch (block.type) {
    case "heading":
    case "paragraph":
      return [block.text];
    case "list":
      return block.items;
    case "table":
      return [...block.head, ...block.rows.flat()];
    case "rule":
      return [];
  }
}

// The shape of a document without its words: every block's kind, size, anchor and links. A
// translation must have exactly the shape of the Norwegian text.
function shape(blocks: Block[]): string[] {
  return blocks.map((block) => {
    const links = inlines(block).flatMap(hrefs).join(" ");
    const kind =
      block.type === "heading"
        ? `h${block.level}${block.id ? `#${block.id}` : ""}`
        : block.type === "list"
          ? `${block.ordered ? `ol${block.start}` : "ul"}×${block.items.length}`
          : block.type === "table"
            ? `table ${block.head.length}×${block.rows.length}`
            : block.type === "paragraph"
              ? "p"
              : "hr";
    return links ? `${kind} → ${links}` : kind;
  });
}

describe("legal documents", () => {
  it("have a valid date for every document", () => {
    for (const key of LEGAL_DOCUMENT_KEYS) {
      expect(LEGAL_DOCUMENTS[key].updated).toMatch(/^\d{4}-\d{2}-\d{2}$/);
      expect(Number.isNaN(Date.parse(LEGAL_DOCUMENTS[key].updated))).toBe(false);
    }
  });

  for (const key of LEGAL_DOCUMENT_KEYS) {
    describe(key, () => {
      it("has a title and a description that fit search results, in every language", async () => {
        for (const locale of LOCALE_CODES) {
          const { text } = await parsed(key, locale);
          expect(text.title.trim(), locale).not.toBe("");
          expect(text.title.length, `${locale} title`).toBeLessThanOrEqual(60);
          expect(text.description.trim(), locale).not.toBe("");
          expect(text.description.length, `${locale} description`).toBeLessThanOrEqual(160);
        }
      });

      it("has the same structure, anchors, links and tokens in every language as in Norwegian", async () => {
        const source = await parsed(key, "nb");
        for (const locale of LOCALE_CODES) {
          const translation = await parsed(key, locale);
          expect(shape(translation.blocks), locale).toEqual(shape(source.blocks));
          expect(tokensIn(translation.text.body).sort(), locale).toEqual(tokensIn(source.text.body).sort());
        }
      });

      it("has unique anchors, and links only to pages and anchors that exist", async () => {
        const { blocks } = await parsed(key, "nb");
        const ids = blocks.flatMap((block) => (block.type === "heading" && block.id ? [block.id] : []));
        expect(new Set(ids).size).toBe(ids.length);
        // Every numbered section can be linked to.
        for (const block of blocks) if (block.type === "heading" && block.level === 2) expect(block.id, plainText(block.text)).toBeDefined();

        const pages = new Map<string, LegalDocumentKey>(LEGAL_DOCUMENT_KEYS.map((k) => [LEGAL_PATHS[k], k]));
        for (const href of blocks.flatMap((block) => inlines(block).flatMap(hrefs))) {
          if (href.startsWith("https://") || href.startsWith("mailto:")) continue;
          const [path = "", anchor] = href.split("#");
          if (path === "") {
            expect(ids, href).toContain(anchor);
          } else if (path === "/") {
            expect(href, "the front page has the contact form").toBe("/#kontakt");
          } else {
            const target = pages.get(path);
            expect(target, href).toBeDefined();
            if (anchor) {
              const other = await parsed(target!, "nb");
              expect(other.blocks.some((block) => block.type === "heading" && block.id === anchor), href).toBe(true);
            }
          }
        }
      });

      it("leaves no markup in the text", async () => {
        for (const locale of LOCALE_CODES) {
          const { blocks } = await parsed(key, locale);
          const text = blocks.flatMap(inlines).map(plainText).join("\n");
          expect(text, locale).not.toMatch(/\*|\{\{|\}\}|\]\(|#{2}/);
        }
      });
    });
  }
});

describe("legal markdown", () => {
  it("reads headings with anchors, paragraphs, lists, tables and dividers", () => {
    const blocks = parseLegalMarkdown(
      ["## 1. Om oss {#om}", "", "Første linje", "fortsetter her.", "", "- én", "  to", "- tre", "", "1. a", "2. b", "", "| A | B |", "|---|---|", "| x | y |", "", "---"].join("\n"),
    );
    expect(blocks).toEqual([
      { type: "heading", level: 2, id: "om", text: ["1. Om oss"] },
      { type: "paragraph", text: ["Første linje fortsetter her."] },
      { type: "list", ordered: false, start: 1, items: [["én to"], ["tre"]] },
      { type: "list", ordered: true, start: 1, items: [["a"], ["b"]] },
      { type: "table", head: [["A"], ["B"]], rows: [[["x"], ["y"]]] },
      { type: "rule" },
    ]);
  });

  it("reads bold, italic and links, also inside each other", () => {
    expect(parseInline("Les **[vilkårene](/vilkar)** og *mer*.")).toEqual([
      "Les ",
      { type: "strong", children: [{ type: "link", href: "/vilkar", children: ["vilkårene"] }] },
      " og ",
      { type: "em", children: ["mer"] },
      ".",
    ]);
    // A clause number is text, not a list.
    expect(parseLegalMarkdown("1.1 Avtalen gjelder.")).toEqual([{ type: "paragraph", text: ["1.1 Avtalen gjelder."] }]);
  });

  it("rejects what it does not know, so a broken translation fails here", () => {
    const broken = [
      "# Title",
      "#### Too deep",
      "Text\n- list without an empty line",
      "- item\nText without an empty line",
      "## Heading\nText right under it",
      "| A | B |\n|---|---|\n| only one |",
      "| A | B |\n| x | y |",
      "Stray **bold",
      "A [link](javascript:alert(1))",
      "A [link](//elsewhere.example)",
      "<b>html</b>",
      "1. one\n3. three",
      "  indented",
    ];
    for (const source of broken) expect(() => parseLegalMarkdown(source), source).toThrow(LegalMarkdownError);
    expect(() => fillTokens("{{unknown}}", values)).toThrow(LegalMarkdownError);
  });

  it("fills in the company's details, and shows what is missing as a placeholder", () => {
    expect(fillTokens("{{company}}, {{orgNumber}}, {{email}}", values)).toBe("Hi4 Solutions AS, [org], [email]");
  });
});
