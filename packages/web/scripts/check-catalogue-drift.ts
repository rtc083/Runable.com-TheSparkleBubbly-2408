import { readFile } from "node:fs/promises";
import { resolve } from "node:path";
import { llmsTxt, productFeed, productItemList, serviceJson } from "./catalogue-files";

// Fails the build if generated product files in dist are stale or edited by hand.
const dist = resolve(import.meta.dir, "../dist");
const problems: string[] = [];

const read = async (route: string) =>
  readFile(resolve(dist, route), "utf8").catch(() => null);

const feedJson = JSON.stringify(productFeed);
for (const route of [
  "products.json",
  ".well-known/products.json",
  ".well-known/ai-product-feed.json",
]) {
  const actual = await read(route);
  if (actual === null) problems.push(`/${route}: file is missing`);
  else if (actual !== feedJson)
    problems.push(`/${route}: does not match the feed built from the shared catalogue`);
}

const serviceRaw = await read("ai/service.json");
if (serviceRaw === null) {
  problems.push("/ai/service.json: file is missing");
} else {
  let serviceProducts: unknown;
  try {
    serviceProducts = JSON.parse(serviceRaw).products;
  } catch {
    problems.push("/ai/service.json: is not valid JSON");
  }
  if (
    serviceProducts !== undefined &&
    JSON.stringify(serviceProducts) !== JSON.stringify(serviceJson.products)
  ) {
    problems.push("/ai/service.json: product list does not match the shared catalogue");
  }
}

const llms = await read("llms.txt");
if (llms === null) problems.push("/llms.txt: file is missing");
else if (llms !== llmsTxt)
  problems.push("/llms.txt: does not match the text built from the shared catalogue");

const home = await read("index.html");
if (home === null) {
  problems.push("/index.html: file is missing");
} else {
  const block = home.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/);
  if (!block) {
    problems.push("/index.html: no JSON-LD block found");
  } else {
    const graph = JSON.parse(block[1])["@graph"] ?? [];
    const list = graph.find((node: Record<string, unknown>) => node["@type"] === "ItemList");
    if (list === undefined) problems.push("/index.html JSON-LD: ItemList is missing");
    else if (JSON.stringify(list) !== JSON.stringify(productItemList))
      problems.push("/index.html JSON-LD: product list does not match the shared catalogue");
  }
}

if (problems.length > 0) {
  console.error("Generated product data in dist does not match the shared catalogue:");
  for (const problem of problems) console.error(`- ${problem}`);
  process.exit(1);
}
console.log(
  `Catalogue check passed: ${productFeed.products.length} products match in the feed, service.json, llms.txt and home JSON-LD.`,
);
