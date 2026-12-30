// Markdown content negotiation: pages that are requested with
// `Accept: text/markdown` are served as Markdown. Browsers still get HTML.
// The Markdown files are built from the pre-rendered pages at build time.
// API requests (/api/*) go to the Hono app, which stores leads in the database.

import app from "./api";

interface Env {
  ASSETS: { fetch(request: Request): Promise<Response> };
  // Cloudflare D1 binding (native SQLite). Set in wrangler.jsonc.
  DB: unknown;
}

const API_PREFIX = "/api";

function isApiPath(pathname: string): boolean {
  return pathname === API_PREFIX || pathname.startsWith(`${API_PREFIX}/`);
}

const PAGE_ROUTES = new Set([
  "/",
  "/about",
  "/faq",
  "/weddings-events",
  "/recipes-and-pairings",
  "/terms-of-service",
  "/shipping-policy",
  "/returns-and-refunds",
  "/privacy-policy",
]);

const HTML_CACHE_CONTROL = "public, max-age=0, must-revalidate";

interface AcceptEntry {
  type: string;
  q: number;
}

function parseAccept(header: string): AcceptEntry[] {
  return header.split(",").map((part) => {
    const [type = "", ...params] = part.split(";").map((s) => s.trim().toLowerCase());
    let q = 1;
    for (const param of params) {
      const match = /^q=([0-9.]+)$/.exec(param);
      if (match) q = Number(match[1]);
    }
    return { type, q };
  });
}

// True when the client names text/markdown and prefers it to HTML.
export function prefersMarkdown(acceptHeader: string | null): boolean {
  if (!acceptHeader) return false;
  const entries = parseAccept(acceptHeader);
  const markdown = entries.filter((e) => e.type === "text/markdown");
  const qMarkdown = Math.max(0, ...markdown.map((e) => e.q));
  if (qMarkdown <= 0) return false;

  // text/html, application/xhtml+xml, text/* and */* all cover the HTML variant.
  const qHtml = Math.max(
    0,
    ...entries
      .filter(
        (e) =>
          e.type === "text/html" ||
          e.type === "application/xhtml+xml" ||
          e.type === "text/*" ||
          e.type === "*/*",
      )
      .map((e) => e.q),
  );
  if (qMarkdown !== qHtml) return qMarkdown > qHtml;

  // Equal quality: the type listed first wins.
  const markdownIndex = entries.findIndex((e) => e.type === "text/markdown" && e.q === qMarkdown);
  const htmlIndex = entries.findIndex(
    (e) => (e.type === "text/html" || e.type === "application/xhtml+xml") && e.q === qHtml,
  );
  return htmlIndex === -1 || markdownIndex < htmlIndex;
}

function normalizeRoute(pathname: string): string {
  if (pathname.length <= 1) return "/";
  return pathname.replace(/\/+$/, "") || "/";
}

function markdownPathFor(route: string): string {
  return route === "/" ? "/index.md" : `${route}.md`;
}

function withVaryAccept(headers: Headers): void {
  const vary = headers.get("Vary");
  if (!vary) headers.set("Vary", "Accept");
  else if (!/(^|,\s*)accept(\s*,|$)/i.test(vary)) headers.set("Vary", `${vary}, Accept`);
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);
    if (isApiPath(url.pathname)) {
      // Cloudflare sets cf-connecting-ip on every request. Pass the loopback
      // address so the app treats Cloudflare as a trusted proxy and reads it.
      // Forward the D1 binding so the API can store leads in the native DB.
      return app.fetch(request, { remoteAddress: "127.0.0.1", DB: env.DB });
    }
    if (request.method !== "GET" && request.method !== "HEAD") {
      return env.ASSETS.fetch(request);
    }
    const route = normalizeRoute(url.pathname);
    if (!PAGE_ROUTES.has(route)) return env.ASSETS.fetch(request);

    if (prefersMarkdown(request.headers.get("Accept"))) {
      const mdUrl = new URL(markdownPathFor(route), url);
      const mdResponse = await env.ASSETS.fetch(new Request(mdUrl, { method: "GET" }));
      if (mdResponse.ok) {
        const body = await mdResponse.text();
        const headers = new Headers(mdResponse.headers);
        headers.set("Content-Type", "text/markdown; charset=utf-8");
        headers.set("Cache-Control", HTML_CACHE_CONTROL);
        withVaryAccept(headers);
        const bytes = new TextEncoder().encode(body).length;
        headers.set("x-markdown-tokens", String(Math.floor(bytes / 4)));
        headers.delete("Content-Length");
        headers.delete("Content-Encoding");
        headers.delete("ETag");
        headers.delete("Last-Modified");
        return new Response(request.method === "HEAD" ? null : body, {
          status: mdResponse.status,
          headers,
        });
      }
    }

    const response = await env.ASSETS.fetch(request);
    const headers = new Headers(response.headers);
    withVaryAccept(headers);
    headers.set("Cache-Control", response.headers.get("Cache-Control") ?? HTML_CACHE_CONTROL);
    return new Response(request.method === "HEAD" ? null : response.body, {
      status: response.status,
      statusText: response.statusText,
      headers,
    });
  },
};
