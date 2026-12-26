import Link from "next/link";
import type { Block, Inline } from "@/legal/markdown";

const link = "font-semibold text-brand underline decoration-1 underline-offset-2 hover:decoration-2";

// About 11rem per column for tables with three columns or more, so they scroll on a phone instead of
// squeezing the text; two columns wrap. Written out so Tailwind finds the classes.
const MIN_WIDTH: Record<number, string> = { 3: "min-w-[33rem]", 4: "min-w-[44rem]", 5: "min-w-[55rem]" };

// A legal document as React elements (src/legal/markdown.ts): no HTML is injected.
export function LegalBlocks({ blocks }: { blocks: Block[] }) {
  return blocks.map((block, i) => <LegalBlock key={i} block={block} />);
}

function LegalBlock({ block }: { block: Block }) {
  switch (block.type) {
    case "heading":
      return block.level === 2 ? (
        <h2 id={block.id} className="mt-12 scroll-mt-24 text-2xl font-bold tracking-tight text-balance">
          <Inlines parts={block.text} />
        </h2>
      ) : (
        <h3 id={block.id} className="mt-8 scroll-mt-24 text-lg font-bold">
          <Inlines parts={block.text} />
        </h3>
      );
    case "paragraph":
      return (
        <p className="mt-4">
          <Inlines parts={block.text} />
        </p>
      );
    case "list": {
      const items = block.items.map((item, i) => (
        <li key={i} className="pl-1">
          <Inlines parts={item} />
        </li>
      ));
      return block.ordered ? (
        <ol start={block.start === 1 ? undefined : block.start} className="mt-4 flex list-decimal flex-col gap-2 pl-6">
          {items}
        </ol>
      ) : (
        <ul className="mt-4 flex list-disc flex-col gap-2 pl-6">{items}</ul>
      );
    }
    case "table":
      // Two columns wrap on a phone; wider tables scroll sideways, with a shadow at the edge.
      return (
        <div className="scroll-x mt-5 rounded-lg border border-line bg-surface">
          <table className={`w-full text-left text-sm print:min-w-0 ${MIN_WIDTH[block.head.length] ?? ""}`}>
            <thead>
              <tr className="border-b border-line">
                {block.head.map((cell, i) => (
                  <th key={i} scope="col" className="px-3 py-2 align-bottom font-semibold">
                    <Inlines parts={cell} />
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {block.rows.map((row, r) => (
                <tr key={r} className="border-b border-line last:border-0">
                  {row.map((cell, c) =>
                    c === 0 ? (
                      <th key={c} scope="row" className="px-3 py-2 align-top font-medium [overflow-wrap:anywhere]">
                        <Inlines parts={cell} />
                      </th>
                    ) : (
                      <td key={c} className="px-3 py-2 align-top">
                        <Inlines parts={cell} />
                      </td>
                    ),
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
    case "rule":
      return <hr className="mt-12 border-line" />;
  }
}

function Inlines({ parts }: { parts: Inline[] }) {
  return parts.map((part, i) => {
    if (typeof part === "string") return part;
    const children = <Inlines parts={part.children} />;
    if (part.type !== "link") return part.type === "strong" ? <strong key={i}>{children}</strong> : <em key={i}>{children}</em>;
    // Pages on the site go through the router; anchors, e-mail and other sites are plain links.
    return part.href.startsWith("/") ? (
      <Link key={i} href={part.href} className={link}>
        {children}
      </Link>
    ) : (
      <a key={i} href={part.href} className={link}>
        {children}
      </a>
    );
  });
}
