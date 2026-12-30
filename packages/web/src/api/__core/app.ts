import { Hono } from "hono";
import { cors } from "hono/cors";
import { os, type Router } from "@orpc/server";
import { RPCHandler } from "@orpc/server/fetch";

/** Per-request context available in every procedure via `context`. */
export interface RpcContext {
  /** Raw request headers — read cookies/authorization for auth. */
  headers: Headers;
  /** Verified client address used for rate limiting. */
  clientIp: string;
  /** Cloudflare D1 binding (raw). Present when running in the Worker. */
  d1?: unknown;
}

/** Bindings passed as the 2nd argument of app.fetch(). */
export interface AppBindings {
  /** Peer address supplied by adapters that are not Bun (for example Vite dev). */
  remoteAddress?: string;
  [key: string]: unknown;
}

/** Base procedure builder — chain .input()/.use()/.handler() off this. */
export const base = os.$context<RpcContext>();

/** Trusted-proxy configuration read from the environment. */
function trustedProxies(): string[] {
  const raw = process.env.TRUSTED_PROXIES ?? "";
  return raw
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);
}

function normalizeIp(ip: string): string {
  return ip.trim().replace(/^::ffff:/i, "");
}

/** True when `ip` is a trusted proxy address. */
export function isTrustedProxy(ip: string | undefined | null): boolean {
  if (!ip) return false;
  const addr = normalizeIp(ip);
  if (addr === "127.0.0.1" || addr === "::1") return true;
  return trustedProxies().includes(addr);
}

type ConnContext = { env?: unknown; req: { raw: Request } };

// Bun.serve passes its server object as the 2nd argument of fetch().
interface BunServerLike {
  requestIP?: (request: Request) => { address?: string } | null;
}

function peerAddress(c: ConnContext): string | undefined {
  const env = c.env as AppBindings | undefined;
  if (typeof env?.remoteAddress === "string" && env.remoteAddress) {
    return normalizeIp(env.remoteAddress);
  }
  const server = c.env as BunServerLike | undefined;
  if (typeof server?.requestIP !== "function") return undefined;
  try {
    const info = server.requestIP(c.req.raw);
    return info?.address ? normalizeIp(info.address) : undefined;
  } catch {
    return undefined;
  }
}

export function resolveClientIp(c: ConnContext): string | undefined {
  const peer = peerAddress(c);
  const headers = c.req.raw.headers;

  if (peer && isTrustedProxy(peer)) {
    const cf = headers.get("cf-connecting-ip")?.trim();
    if (cf) return normalizeIp(cf);

    const xff = headers.get("x-forwarded-for");
    if (xff) {
      // Walk from the right-most hop (added by our own proxy) to the left and
      // return the first hop that is not a configured trusted proxy.
      const hops = xff
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean);
      for (let i = hops.length - 1; i >= 0; i--) {
        const hop = hops[i];
        if (hop && !isTrustedProxy(hop)) return normalizeIp(hop);
      }
    }

    const real = headers.get("x-real-ip")?.trim();
    if (real) return normalizeIp(real);
  }

  return peer;
}

/** Assembles the HTTP mount: CORS → /api/health → oRPC procedures at /api/rpc/*. */
export function createApp(router: Router<Record<never, never>, RpcContext>) {
  const app = new Hono<{ Bindings: AppBindings }>().use(
    cors({
      origin: (origin) => origin ?? "*",
      credentials: true,
      // Required so the browser can read the bearer token header set by Better Auth.
      exposeHeaders: ["set-auth-token"],
    }),
  );

  app.get("/api/health", (c) => c.json({ status: "ok" }, 200));

  const handler = new RPCHandler(router);
  app.use("/api/rpc/*", async (c, next) => {
    const clientIp = resolveClientIp(c) ?? "";
    const d1 = (c.env as { DB?: unknown } | undefined)?.DB;
    const { matched, response } = await handler.handle(c.req.raw, {
      prefix: "/api/rpc",
      context: {
        headers: c.req.raw.headers,
        clientIp,
        d1,
      },
    });
    if (matched) return c.newResponse(response.body, response);
    await next();
  });

  return app;
}
