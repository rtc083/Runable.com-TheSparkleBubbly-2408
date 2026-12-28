// Block parts of the HTML to Markdown conversion for `Accept: text/markdown`.
import { LINE_ITEMS, SKIP, inline, inlineChildren } from "./markdown-inline";
import { renderList } from "./markdown-lists";

const BLOCK = new Set([
  "address", "article", "aside", "blockquote", "details", "div", "dl", "dt", "dd",
  "fieldset", "figcaption", "figure", "h1", "h2", "h3", "h4", "h5", "h6", "hr",
  "li", "main", "ol", "p", "section", "summary", "table", "ul",
]);

function renderBlock(el: Element): string {
  const tag = el.tagName.toLowerCase();
  if (/^h[1-6]$/.test(tag)) {
    const text = inlineChildren(el).replace(/\s*\n\s*/g, " ").trim();
    return text ? `${"#".repeat(Number(tag[1]))} ${text}` : "";
  }
  if (tag === "p") return inlineChildren(el).trim();
  if (tag === "hr") return "---";
  if (tag === "ul" || tag === "ol") return renderList(el, tag === "ol", blocks);
  if (tag === "details") {
    const summary = Array.from(el.children).find((c) => c.tagName.toLowerCase() === "summary");
    const title = summary
      ? Array.from(summary.children, (c) => inline(c).trim())
          .filter(Boolean)
          .join(" ")
      : "";
    const rest = Array.from(el.children)
      .filter((c) => c !== summary)
      .map(renderBlock)
      .filter(Boolean)
      .join("\n\n");
    return [title ? `### ${title}` : "", rest].filter(Boolean).join("\n\n");
  }
  if (tag === "blockquote") {
    const inner = blocks(el);
    if (!inner) return "";
    return inner
      .split("\n")
      .map((line) => (line ? `> ${line}` : ">"))
      .join("\n");
  }
  return blocks(el);
}

export function blocks(root: Element): string {
  const parts: string[] = [];
  let buffer = "";
  const flush = () => {
    const text = buffer
      .replace(/[ \t]+\n/g, "\n")
      .replace(/\n{2,}/g, "\n")
      .trim();
    if (text) parts.push(text);
    buffer = "";
  };
  for (const child of Array.from(root.childNodes)) {
    if (child.nodeType === 1) {
      const el = child as Element;
      if (el.matches(SKIP)) continue;
      if (BLOCK.has(el.tagName.toLowerCase())) {
        flush();
        const rendered = renderBlock(el).trim();
        if (rendered) parts.push(rendered);
        continue;
      }
      if (el.matches(LINE_ITEMS)) {
        flush();
        const rendered = inlineChildren(el).trim();
        if (rendered) parts.push(rendered);
        continue;
      }
    }
    const piece = inline(child);
    if (!piece) continue;
    // Keep separate inline elements (links, labels and values) from running together.
    if (child.nodeType === 1 && buffer !== "" && !/\s$/.test(buffer) && !/^\s/.test(piece)) {
      buffer += " ";
    }
    buffer += piece;
  }
  flush();
  return parts.join("\n\n").replace(/\n{3,}/g, "\n\n");
}
