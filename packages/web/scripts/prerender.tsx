import { mkdir, readFile, writeFile } from "node:fs/promises";
import { resolve } from "node:path";
import { renderToString } from "react-dom/server";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import Landing from "../src/web/pages/landing";
import Legal from "../src/web/pages/legal";
import Weddings, { weddingFaqs, weddingMeta } from "../src/web/pages/weddings";
import Faq, { faqMeta } from "../src/web/pages/faq";
import Recipes, { recipeFaqs, recipesMeta } from "../src/web/pages/recipes";
import { faqs } from "../src/web/lib/catalogue";

const dist = resolve(import.meta.dir, "../dist");
const path = resolve(dist, "index.html");
const html = await readFile(path, "utf8");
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
const landingHtml = html
  .replace(mount, `<div id="root">${markup}</div>`)
  .replace("</head>", `${faqScript}\n</head>`);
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
  const pageHtml = html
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
  const outDir = resolve(dist, p.route.slice(1));
  await mkdir(outDir, { recursive: true });
  await writeFile(resolve(outDir, "index.html"), pageHtml);
  console.log(`Pre-rendered ${p.route}`);
}

const weddingsFaqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: weddingFaqs.map(([question, answer]) => ({
    "@type": "Question",
    name: question,
    acceptedAnswer: { "@type": "Answer", text: answer },
  })),
};
const weddingsFaqScript = `<script type="application/ld+json">${JSON.stringify(weddingsFaqSchema).replace(/</g, "\\u003c")}</script>`;
const weddingsMarkup = renderToString(<Weddings />);
const weddingsHtml = html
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
  )
  .replace("</head>", `${weddingsFaqScript}\n</head>`);
await mkdir(resolve(dist, "weddings-events"), { recursive: true });
await writeFile(resolve(dist, "weddings-events", "index.html"), weddingsHtml);
console.log("Pre-rendered /weddings-events");

const faqPageMarkup = renderToString(<Faq />);
const faqPageHtml = html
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
  )
  .replace("</head>", `${faqScript}\n</head>`);
await mkdir(resolve(dist, "faq"), { recursive: true });
await writeFile(resolve(dist, "faq", "index.html"), faqPageHtml);
console.log("Pre-rendered /faq");

const recipesFaqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: recipeFaqs.map(([question, answer]) => ({
    "@type": "Question",
    name: question,
    acceptedAnswer: { "@type": "Answer", text: answer },
  })),
};
const recipesFaqScript = `<script type="application/ld+json">${JSON.stringify(recipesFaqSchema).replace(/</g, "\\u003c")}</script>`;
const recipesMarkup = renderToString(<Recipes />);
const recipesHtml = html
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
  )
  .replace("</head>", `${recipesFaqScript}\n</head>`);
await mkdir(resolve(dist, "recipes-and-pairings"), { recursive: true });
await writeFile(resolve(dist, "recipes-and-pairings", "index.html"), recipesHtml);
console.log("Pre-rendered /recipes-and-pairings");
