// List part of the HTML to Markdown conversion for `Accept: text/markdown`.

export function renderList(
  el: Element,
  ordered: boolean,
  blocks: (root: Element) => string,
): string {
  const items: string[] = [];
  let index = 0;
  for (const child of Array.from(el.children)) {
    if (child.tagName.toLowerCase() !== "li") continue;
    let content = blocks(child).trim();
    if (!content) continue;
    index += 1;
    // A card with a heading and a paragraph reads better as one bold lead-in line.
    const parts = content.split("\n\n");
    if (parts.length > 1 && parts[0].startsWith("#")) {
      const heading = parts[0].replace(/^#+ /, "");
      content = `**${heading}** - ${parts.slice(1).join(" ").replace(/\n+/g, " ")}`;
    }
    const marker = ordered ? `${index}. ` : "- ";
    const indent = " ".repeat(marker.length);
    const lines = content.split("\n").map((line, i) => {
      if (i === 0) return marker + line;
      return line ? indent + line : "";
    });
    items.push(lines.join("\n"));
  }
  return items.join("\n");
}
