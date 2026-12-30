import { describe, expect, test, beforeEach } from "bun:test";
import { checkRate, resetRateLimits } from "./leads";

beforeEach(() => {
  resetRateLimits();
});

describe("checkRate", () => {
  test("allows up to 12 requests from one identity", () => {
    for (let i = 0; i < 12; i++) {
      expect(() => checkRate("visitor-a")).not.toThrow();
    }
  });

  test("blocks the 13th request from the same identity", () => {
    for (let i = 0; i < 12; i++) checkRate("visitor-a");
    expect(() => checkRate("visitor-a")).toThrow();
  });

  test("does not share a bucket between different identities", () => {
    for (let i = 0; i < 12; i++) checkRate("visitor-a");
    // visitor-a is now exhausted
    expect(() => checkRate("visitor-a")).toThrow();
    // visitor-b is unaffected
    expect(() => checkRate("visitor-b")).not.toThrow();
  });

  test("keys by the verified connection identity in context", () => {
    const a = { clientIp: "10.0.0.1" };
    const b = { clientIp: "10.0.0.2" };
    for (let i = 0; i < 12; i++) checkRate(a);
    expect(() => checkRate(a)).toThrow();
    expect(() => checkRate(b)).not.toThrow();
  });

  test("rejects requests without a verified identity", () => {
    const h = new Headers({ "cf-connecting-ip": "10.0.0.1" });
    // Headers alone are not a verified identity and must not be trusted.
    expect(() => checkRate(h)).toThrow();
    expect(() => checkRate({})).toThrow();
    expect(() => checkRate({ clientIp: "" })).toThrow();
    // Rejections do not create a throwaway bucket.
    expect(() => checkRate({ clientIp: "visitor-a" })).not.toThrow();
  });

  test("resetRateLimits clears state", () => {
    for (let i = 0; i < 12; i++) checkRate("visitor-a");
    expect(() => checkRate("visitor-a")).toThrow();
    resetRateLimits();
    expect(() => checkRate("visitor-a")).not.toThrow();
  });
});
