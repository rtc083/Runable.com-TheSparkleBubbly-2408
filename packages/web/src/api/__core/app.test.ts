import { describe, expect, test, beforeEach, afterEach } from "bun:test";
import { resolveClientIp, isTrustedProxy } from "./app";

const ENV_KEYS = ["TRUSTED_PROXIES"] as const;
let savedEnv: Record<string, string | undefined> = {};

beforeEach(() => {
  savedEnv = {};
  for (const key of ENV_KEYS) {
    savedEnv[key] = process.env[key];
    delete process.env[key];
  }
});

afterEach(() => {
  for (const key of ENV_KEYS) {
    const value = savedEnv[key];
    if (value === undefined) delete process.env[key];
    else process.env[key] = value;
  }
});

function ctx(remoteAddress: string | undefined, headers: Record<string, string> = {}) {
  return {
    env: remoteAddress === undefined ? {} : { remoteAddress },
    req: { raw: new Request("http://localhost/api/rpc/leads/subscribe", { headers }) },
  };
}

describe("resolveClientIp", () => {
  test("ignores forwarding headers from an untrusted direct peer", () => {
    const ip = resolveClientIp(
      ctx("203.0.113.9", {
        "cf-connecting-ip": "1.2.3.4",
        "x-forwarded-for": "5.6.7.8",
        "x-real-ip": "9.10.11.12",
      }),
    );
    expect(ip).toBe("203.0.113.9");
  });

  test("returns undefined when there is no peer identity", () => {
    const ip = resolveClientIp(
      ctx(undefined, {
        "cf-connecting-ip": "1.2.3.4",
        "x-forwarded-for": "5.6.7.8",
      }),
    );
    expect(ip).toBeUndefined();
  });

  test("trusts cf-connecting-ip from a loopback proxy", () => {
    const ip = resolveClientIp(ctx("127.0.0.1", { "cf-connecting-ip": "198.51.100.7" }));
    expect(ip).toBe("198.51.100.7");
  });

  test("normalizes IPv4-mapped loopback addresses", () => {
    const ip = resolveClientIp(ctx("::ffff:127.0.0.1", { "cf-connecting-ip": "198.51.100.8" }));
    expect(ip).toBe("198.51.100.8");
  });

  test("returns the first untrusted hop from the right of x-forwarded-for", () => {
    process.env.TRUSTED_PROXIES = "10.0.0.1";
    // The client sent a spoofed left value; the trusted proxy appended the real address.
    const ip = resolveClientIp(
      ctx("127.0.0.1", { "x-forwarded-for": "198.51.100.7, 203.0.113.5" }),
    );
    expect(ip).toBe("203.0.113.5");
  });

  test("skips configured trusted proxy hops", () => {
    process.env.TRUSTED_PROXIES = "10.0.0.1, 10.0.0.2";
    const ip = resolveClientIp(
      ctx("10.0.0.1", { "x-forwarded-for": "203.0.113.5, 10.0.0.2" }),
    );
    expect(ip).toBe("203.0.113.5");
  });

  test("falls back to the peer when no forwarded hop is usable", () => {
    const ip = resolveClientIp(ctx("203.0.113.9"));
    expect(ip).toBe("203.0.113.9");
  });
});

describe("isTrustedProxy", () => {
  test("treats an unknown peer as untrusted", () => {
    expect(isTrustedProxy(undefined)).toBe(false);
    expect(isTrustedProxy(null)).toBe(false);
    expect(isTrustedProxy("")).toBe(false);
  });

  test("trusts loopback and configured proxies only", () => {
    expect(isTrustedProxy("127.0.0.1")).toBe(true);
    expect(isTrustedProxy("::1")).toBe(true);
    expect(isTrustedProxy("203.0.113.9")).toBe(false);
    process.env.TRUSTED_PROXIES = "10.0.0.1";
    expect(isTrustedProxy("10.0.0.1")).toBe(true);
  });
});
