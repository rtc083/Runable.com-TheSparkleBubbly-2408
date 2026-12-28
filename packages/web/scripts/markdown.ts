import { readFile, writeFile } from "node:fs/promises";
import { resolve } from "node:path";
import { pageToMarkdown } from "./html-to-markdown";

// Agents can request any page as Markdown with `Accept: text/markdown`.
// The worker maps each page route to the Markdown file at the same path with a .md suffix.
const dist = resolve(import.meta.dir, "../dist");
const pages: Array<[route: string, htmlFile: string]> = [
  ["/", "index.html"],
  ["/about", "about/index.html"],
  ["/faq", "faq/index.html"],
  ["/weddings-events", "weddings-events/index.html"],
  ["/recipes-and-pairings", "recipes-and-pairings/index.html"],
  ["/terms-of-service", "terms-of-service/index.html"],
  ["/shipping-policy", "shipping-policy/index.html"],
  ["/returns-and-refunds", "returns-and-refunds/index.html"],
  ["/privacy-policy", "privacy-policy/index.html"],
];
for (const [route, htmlFile] of pages) {
  const html = await readFile(resolve(dist, htmlFile), "utf8");
  const file = route === "/" ? "index.md" : `${route.slice(1)}.md`;
  await writeFile(resolve(dist, file), pageToMarkdown(html));
  console.log(`Wrote /${file}`);
}
