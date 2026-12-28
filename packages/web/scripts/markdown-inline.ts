// Inline parts of the HTML to Markdown conversion for `Accept: text/markdown`.
const origin = "https://sparkle-bubbly.co.za";

// Elements that carry no page content: scripts, decoration, UI controls, forms,
// and the site header, footer and navigation.
export const SKIP =
  "script, style, noscript, svg, iframe, template, form, input, select, textarea, output, label, header, footer, nav, .skip-link, .floating-whatsapp, .toast, .scene-spark, .large-star, .quote-band > span, [aria-hidden='true']";

// Inline elements that read as separate lines in page copy.
export const LINE_ITEMS = ".benefit-strip > span";

export function clean(text: string): string {
  return text.replace(/\s+/g, " ").trim();
}

export function absolute(url: string): string {
  if (url.startsWith("#")) return `${origin}/${url}`;
  if (url.startsWith("/")) return `${origin}${url}`;
  return url;
}

export function inline(node: Node): string {
  if (node.nodeType === 3) {
    const text = node.textContent ?? "";
    // Drop decorative sparkle glyphs that carry no words.
    if (/[\u2727\u2726]/.test(text) && /^[\s\u2727\u2726]+$/.test(text)) return "";
    return /\s/.test(text) ? text.replace(/\s+/g, " ") : text;
  }
  if (node.nodeType !== 1) return "";
  const el = node as Element;
  if (el.matches(SKIP)) return "";
  const tag = el.tagName.toLowerCase();
  // Buttons are controls, except a button that wraps the heading of a product or card.
  if (tag === "button" && el.closest("h1, h2, h3, h4, h5, h6") === null) return "";
  if (tag === "br") return "\n";
  if (tag === "img") {
    const src = el.getAttribute("src") ?? "";
    if (!src) return "";
    return `![${clean(el.getAttribute("alt") ?? "")}](${absolute(src)})`;
  }
  if (tag === "code") return `\`${clean(el.textContent ?? "")}\``;
  const inner = Array.from(el.childNodes, inline).join("");
  const text = inner.trim();
  if (tag === "strong" || tag === "b") return text ? `**${text}**` : "";
  if (tag === "em" || tag === "i") return text ? `*${text}*` : "";
  if (tag === "a") {
    const href = el.getAttribute("href") ?? "";
    if (!text) return "";
    if (!href || !/^(https?:|mailto:|tel:|\/|#)/i.test(href)) return text;
    return `[${text}](${absolute(href)})`;
  }
  return inner;
}

export function inlineChildren(el: Element): string {
  return Array.from(el.childNodes, inline).join("");
}
