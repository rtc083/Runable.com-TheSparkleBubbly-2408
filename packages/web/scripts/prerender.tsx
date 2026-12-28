import { mkdir, readdir, readFile, writeFile } from "node:fs/promises";
import { resolve } from "node:path";
import { renderToString } from "react-dom/server";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import Landing from "../src/web/pages/landing";
import Legal from "../src/web/pages/legal";
import Weddings, { weddingMeta } from "../src/web/pages/weddings";
import Faq, { faqMeta } from "../src/web/pages/faq";
import Recipes, { recipesMeta } from "../src/web/pages/recipes";
import About, { aboutMeta } from "../src/web/pages/about";
import NotFound, { notFoundMeta } from "../src/web/pages/not-found";
import { faqs } from "../src/web/lib/catalogue";
import { llmsTxt, productFeed, productItemList, serviceJson } from "./catalogue-files";

const dist = resolve(import.meta.dir, "../dist");
const assets = await readdir(resolve(dist, "assets"));
// Pre-rendered pages start loading their own code chunk at the same time as
// the main bundle, so the page does not blank while the chunk arrives.
function preload(prefix: string): string {
  const file = assets.find((name) => name.startsWith(`${prefix}-`) && name.endsWith(".js"));
  return file ? `<link rel="modulepreload" crossorigin href="/assets/${file}" />\n` : "";
}
// Inline the entry stylesheet so the first render waits for no CSS request.
// The CSS is about 12 KiB gzipped, so repeat visits lose cross-page caching.
async function inlineStyles(source: string): Promise<string> {
  const links = [
    ...source.matchAll(/<link rel="stylesheet"[^>]*href="\/assets\/([^"]+\.css)"[^>]*>/g),
  ];
  let out = source;
  for (const [tag, file] of links) {
    const css = await readFile(resolve(dist, "assets", file), "utf8");
    const style = `<style>${css.replace(/<\/style/gi, "<\\/style")}</style>`;
    out = out.replace(tag, () => style);
  }
  return out;
}
const path = resolve(dist, "index.html");
const rawHtml = await inlineStyles(await readFile(path, "utf8"));
const mount = '<div id="root"></div>';
const markup = renderToString(
  <QueryClientProvider client={new QueryClient()}>
    <Landing />
  </QueryClientProvider>,
);
const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map(([question, answer]) => ({
    "@type": "Question",
    name: question,
    acceptedAnswer: { "@type": "Answer", text: answer },
  })),
};
const faqScript = `<script type="application/ld+json">${JSON.stringify(faqSchema).replace(/</g, "\\u003c")}</script>`;

const origin = "https://sparkle-bubbly.co.za";
const ldScript = /<script type="application\/ld\+json">([\s\S]*?)<\/script>/;

// Build the home JSON-LD product list from the shared catalogue.
function withHomeProducts(source: string): string {
  const match = source.match(ldScript);
  if (!match) throw new Error("No JSON-LD block found for home page");
  const data = JSON.parse(match[1]);
  const graph = (data["@graph"] as Array<Record<string, unknown>>).filter(
    (node) => node["@type"] !== "ItemList",
  );
  graph.push(productItemList);
  const script = `<script type="application/ld+json">${JSON.stringify({
    ...data,
    "@graph": graph,
  }).replace(/</g, "\\u003c")}</script>`;
  return source.replace(ldScript, script);
}
const html = withHomeProducts(rawHtml);

// Sub-pages keep the site-wide business and website data, drop the home
// product list, and get a WebPage node that matches the sub-page.
function withPageSchema(
  source: string,
  route: string,
  title: string,
  description: string,
): string {
  const match = source.match(ldScript);
  if (!match) throw new Error(`No JSON-LD block found for ${route}`);
  const data = JSON.parse(match[1]);
  const graph = (data["@graph"] as Array<Record<string, unknown>>).filter(
    (node) => node["@type"] !== "ItemList" && node["@type"] !== "WebPage",
  );
  graph.push({
    "@type": "WebPage",
    "@id": `${origin}${route}#webpage`,
    url: `${origin}${route}`,
    name: title,
    description,
    isPartOf: { "@id": `${origin}/#website` },
    about: { "@id": `${origin}/#business` },
  });
  const script = `<script type="application/ld+json">${JSON.stringify({
    ...data,
    "@graph": graph,
  }).replace(/</g, "\\u003c")}</script>`;
  return source.replace(ldScript, script);
}
const landingHtml = html.replace(mount, `<div id="root">${markup}</div>`);
await writeFile(path, landingHtml);
console.log("Pre-rendered landing content for crawling without JavaScript.");

const legalPages = [
  {
    route: "/terms-of-service",
    kind: "terms",
    title: "Terms of Service | The Sparkle Bubbly",
    description: "Terms of service for The Sparkle Bubbly website: products, indicative prices, ordering on Take App, delivery, returns and contact details.",
  },
  {
    route: "/shipping-policy",
    kind: "shipping",
    title: "Shipping & Delivery | The Sparkle Bubbly South Africa",
    description: "Shipping and courier delivery information for The Sparkle Bubbly, based in Cape Town, South Africa.",
  },
  {
    route: "/returns-and-refunds",
    kind: "returns",
    title: "Returns & Refunds | The Sparkle Bubbly",
    description: "Returns, refunds and damaged order information for The Sparkle Bubbly.",
  },
  {
    route: "/privacy-policy",
    kind: "privacy",
    title: "Privacy Notice | The Sparkle Bubbly",
    description: "Privacy notice for The Sparkle Bubbly: what we collect, how your details are used, your choices and third-party services.",
  },
] as const;

for (const p of legalPages) {
  const pageMarkup = renderToString(<Legal kind={p.kind} />);
  const legalBaseHtml = html
    .replace(mount, `<div id="root">${pageMarkup}</div>`)
    .replace(
      /<title>[^<]*<\/title>/,
      `<title>${p.title}</title>`,
    )
    .replace(
      /<meta name="description" content="[^"]*"\s*\/?>/,
      `<meta name="description" content="${p.description}" />`,
    )
    .replace(
      /<meta property="og:title" content="[^"]*"\s*\/?>/,
      `<meta property="og:title" content="${p.title}" />`,
    )
    .replace(
      /<meta property="og:description" content="[^"]*"\s*\/?>/,
      `<meta property="og:description" content="${p.description}" />`,
    )
    .replace(
      /<link rel="canonical" href="[^"]*"\s*\/?>/,
      `<link rel="canonical" href="https://sparkle-bubbly.co.za${p.route}" />`,
    )
    .replace(
      /<meta property="og:url" content="[^"]*"\s*\/?>/,
      `<meta property="og:url" content="https://sparkle-bubbly.co.za${p.route}" />`,
    );
  const pageHtml = withPageSchema(legalBaseHtml, p.route, p.title, p.description).replace(
    "</head>",
    `${preload("legal")}</head>`,
  );
  const outDir = resolve(dist, p.route.slice(1));
  await mkdir(outDir, { recursive: true });
  await writeFile(resolve(outDir, "index.html"), pageHtml);
  console.log(`Pre-rendered ${p.route}`);
}

const weddingsMarkup = renderToString(<Weddings />);
const weddingsBaseHtml = html
  .replace(mount, `<div id="root">${weddingsMarkup}</div>`)
  .replace(/<title>[^<]*<\/title>/, `<title>${weddingMeta.title}</title>`)
  .replace(
    /<meta name="description" content="[^"]*"\s*\/?>/,
    `<meta name="description" content="${weddingMeta.description}" />`,
  )
  .replace(
    /<meta property="og:title" content="[^"]*"\s*\/?>/,
    `<meta property="og:title" content="${weddingMeta.title}" />`,
  )
  .replace(
    /<meta property="og:description" content="[^"]*"\s*\/?>/,
    `<meta property="og:description" content="${weddingMeta.description}" />`,
  )
  .replace(
    /<link rel="canonical" href="[^"]*"\s*\/?>/,
    `<link rel="canonical" href="https://sparkle-bubbly.co.za/weddings-events" />`,
  )
  .replace(
    /<meta property="og:url" content="[^"]*"\s*\/?>/,
    `<meta property="og:url" content="https://sparkle-bubbly.co.za/weddings-events" />`,
  );
const weddingsHtml = withPageSchema(
  weddingsBaseHtml,
  "/weddings-events",
  weddingMeta.title,
  weddingMeta.description,
).replace("</head>", `${preload("weddings")}</head>`);
await mkdir(resolve(dist, "weddings-events"), { recursive: true });
await writeFile(resolve(dist, "weddings-events", "index.html"), weddingsHtml);
console.log("Pre-rendered /weddings-events");

const faqPageMarkup = renderToString(<Faq />);
const faqBaseHtml = html
  .replace(mount, `<div id="root">${faqPageMarkup}</div>`)
  .replace(/<title>[^<]*<\/title>/, `<title>${faqMeta.title}</title>`)
  .replace(
    /<meta name="description" content="[^"]*"\s*\/?>/,
    `<meta name="description" content="${faqMeta.description}" />`,
  )
  .replace(
    /<meta property="og:title" content="[^"]*"\s*\/?>/,
    `<meta property="og:title" content="${faqMeta.title}" />`,
  )
  .replace(
    /<meta property="og:description" content="[^"]*"\s*\/?>/,
    `<meta property="og:description" content="${faqMeta.description}" />`,
  )
  .replace(
    /<link rel="canonical" href="[^"]*"\s*\/?>/,
    `<link rel="canonical" href="https://sparkle-bubbly.co.za/faq" />`,
  )
  .replace(
    /<meta property="og:url" content="[^"]*"\s*\/?>/,
    `<meta property="og:url" content="https://sparkle-bubbly.co.za/faq" />`,
  );
const faqPageHtml = withPageSchema(
  faqBaseHtml,
  "/faq",
  faqMeta.title,
  faqMeta.description,
).replace("</head>", `${faqScript}\n${preload("faq")}</head>`);
await mkdir(resolve(dist, "faq"), { recursive: true });
await writeFile(resolve(dist, "faq", "index.html"), faqPageHtml);
console.log("Pre-rendered /faq");

const recipesMarkup = renderToString(<Recipes />);
const recipesBaseHtml = html
  .replace(mount, `<div id="root">${recipesMarkup}</div>`)
  .replace(/<title>[^<]*<\/title>/, `<title>${recipesMeta.title}</title>`)
  .replace(
    /<meta name="description" content="[^"]*"\s*\/?>/,
    `<meta name="description" content="${recipesMeta.description}" />`,
  )
  .replace(
    /<meta property="og:title" content="[^"]*"\s*\/?>/,
    `<meta property="og:title" content="${recipesMeta.title}" />`,
  )
  .replace(
    /<meta property="og:description" content="[^"]*"\s*\/?>/,
    `<meta property="og:description" content="${recipesMeta.description}" />`,
  )
  .replace(
    /<link rel="canonical" href="[^"]*"\s*\/?>/,
    `<link rel="canonical" href="https://sparkle-bubbly.co.za/recipes-and-pairings" />`,
  )
  .replace(
    /<meta property="og:url" content="[^"]*"\s*\/?>/,
    `<meta property="og:url" content="https://sparkle-bubbly.co.za/recipes-and-pairings" />`,
  );
const recipesHtml = withPageSchema(
  recipesBaseHtml,
  "/recipes-and-pairings",
  recipesMeta.title,
  recipesMeta.description,
).replace("</head>", `${preload("recipes")}</head>`);
await mkdir(resolve(dist, "recipes-and-pairings"), { recursive: true });
await writeFile(resolve(dist, "recipes-and-pairings", "index.html"), recipesHtml);
console.log("Pre-rendered /recipes-and-pairings");

const aboutMarkup = renderToString(<About />);
const aboutBaseHtml = html
  .replace(mount, `<div id="root">${aboutMarkup}</div>`)
  .replace(/<title>[^<]*<\/title>/, `<title>${aboutMeta.title}</title>`)
  .replace(
    /<meta name="description" content="[^"]*"\s*\/?>/,
    `<meta name="description" content="${aboutMeta.description}" />`,
  )
  .replace(
    /<meta property="og:title" content="[^"]*"\s*\/?>/,
    `<meta property="og:title" content="${aboutMeta.title}" />`,
  )
  .replace(
    /<meta property="og:description" content="[^"]*"\s*\/?>/,
    `<meta property="og:description" content="${aboutMeta.description}" />`,
  )
  .replace(
    /<link rel="canonical" href="[^"]*"\s*\/?>/,
    `<link rel="canonical" href="https://sparkle-bubbly.co.za/about" />`,
  )
  .replace(
    /<meta property="og:url" content="[^"]*"\s*\/?>/,
    `<meta property="og:url" content="https://sparkle-bubbly.co.za/about" />`,
  );
const aboutHtml = withPageSchema(
  aboutBaseHtml,
  "/about",
  aboutMeta.title,
  aboutMeta.description,
).replace("</head>", `${preload("about")}</head>`);
await mkdir(resolve(dist, "about"), { recursive: true });
await writeFile(resolve(dist, "about", "index.html"), aboutHtml);
console.log("Pre-rendered /about");

// Cloudflare serves 404.html with a 404 status for unknown paths.
// It keeps the app shell but drops the canonical, og:url and home JSON-LD.
const notFoundMarkup = renderToString(<NotFound />);
const notFoundHtml = html
  .replace(mount, `<div id="root">${notFoundMarkup}</div>`)
  .replace(
    /<title>[^<]*<\/title>/,
    `<title>${notFoundMeta.title}</title>\n<meta name="robots" content="noindex" />`,
  )
  .replace(
    /<meta name="description" content="[^"]*"\s*\/?>/,
    `<meta name="description" content="${notFoundMeta.description}" />`,
  )
  .replace(
    /<meta property="og:title" content="[^"]*"\s*\/?>/,
    `<meta property="og:title" content="${notFoundMeta.title}" />`,
  )
  .replace(
    /<meta property="og:description" content="[^"]*"\s*\/?>/,
    `<meta property="og:description" content="${notFoundMeta.description}" />`,
  )
  .replace(/\s*<link rel="canonical" href="[^"]*"\s*\/?>/, "")
  .replace(/\s*<meta property="og:url" content="[^"]*"\s*\/?>/, "")
  .replace(ldScript, "")
  .replace("</head>", `${preload("not-found")}</head>`);
await writeFile(resolve(dist, "404.html"), notFoundHtml);
console.log("Pre-rendered 404.html");

// The product feed is the same Shopify-compatible JSON object ({ products: [...] }) at three well-known paths.
// _headers sets its Content-Type and cache lifetime.
const feedJson = JSON.stringify(productFeed);
for (const route of ["/products.json", "/.well-known/products.json", "/.well-known/ai-product-feed.json"]) {
  await writeFile(resolve(dist, route.slice(1)), feedJson);
  console.log(`Wrote ${route}`);
}
// These AI files list products, so they are built from the same catalogue.
await mkdir(resolve(dist, "ai"), { recursive: true });
await writeFile(resolve(dist, "ai/service.json"), `${JSON.stringify(serviceJson, null, 2)}\n`);
console.log("Wrote /ai/service.json");
await writeFile(resolve(dist, "llms.txt"), llmsTxt);
console.log("Wrote /llms.txt");
