import { JSDOM } from "jsdom";
import { blocks } from "./markdown-blocks";
import { clean } from "./markdown-inline";

// Converts a pre-rendered page to the Markdown that agents get with
// `Accept: text/markdown`: YAML frontmatter, page body, then JSON-LD.
export function pageToMarkdown(html: string): string {
  const dom = new JSDOM(html);
  const doc = dom.window.document;
  const title = clean(doc.querySelector("title")?.textContent ?? "");
  const description = clean(
    doc.querySelector('meta[name="description"]')?.getAttribute("content") ?? "",
  );
  const url = doc.querySelector('link[rel="canonical"]')?.getAttribute("href")?.trim() ?? "";
  const jsonLd = Array.from(doc.querySelectorAll('script[type="application/ld+json"]'))
    .map((script) => (script.textContent ?? "").trim())
    .filter(Boolean);
  const root = doc.querySelector("#root") ?? doc.body;
  const body = blocks(root);

  const frontmatter: string[] = [];
  if (title) frontmatter.push(`title: ${JSON.stringify(title)}`);
  if (description) frontmatter.push(`description: ${JSON.stringify(description)}`);
  if (url) frontmatter.push(`url: ${JSON.stringify(url)}`);

  const sections: string[] = [];
  if (frontmatter.length > 0) sections.push(`---\n${frontmatter.join("\n")}\n---`);
  if (body) sections.push(body);
  if (jsonLd.length > 0) sections.push("```json\n" + jsonLd.join("\n") + "\n```");
  return sections.join("\n\n") + "\n";
}
