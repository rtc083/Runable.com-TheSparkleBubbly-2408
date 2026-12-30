import { z } from "zod";
import { ORPCError } from "@orpc/server";
import { base } from "../__core/app";
import { subscribers, enquiries } from "../database/schema";

const WINDOW_MS = 10 * 60 * 1000;
const MAX_REQUESTS = 12;
const MAX_BUCKETS = 10_000;
const SWEEP_INTERVAL_MS = 60 * 1000;

const limits = new Map<string, { count: number; until: number }>();
let lastSweep = 0;

function identityFromContext(input: unknown): string | undefined {
  if (typeof input === "string") return input.trim() || undefined;
  if (input && typeof input === "object") {
    const value = (input as { clientIp?: unknown }).clientIp;
    if (typeof value === "string" && value.trim()) return value.trim();
  }
  return undefined;
}

export function resetRateLimits() {
  limits.clear();
  lastSweep = 0;
}

function sweepExpired(now: number) {
  if (now - lastSweep < SWEEP_INTERVAL_MS) return;
  lastSweep = now;
  for (const [key, entry] of limits) {
    if (entry.until <= now) limits.delete(key);
  }
}

export function checkRate(input: unknown) {
  const key = identityFromContext(input);
  if (!key) {
    // No verified connection identity: refuse instead of making a throwaway
    // key that would bypass the quota and grow storage without bound.
    throw new ORPCError("TOO_MANY_REQUESTS", {
      message: "Please wait a few minutes before trying again.",
    });
  }
  const now = Date.now();
  sweepExpired(now);
  const current = limits.get(key);
  if (current && current.until > now) {
    if (current.count >= MAX_REQUESTS)
      throw new ORPCError("TOO_MANY_REQUESTS", {
        message: "Please wait a few minutes before trying again.",
      });
    current.count++;
    return;
  }
  if (limits.size >= MAX_BUCKETS) {
    // Keep storage bounded: drop the oldest bucket before adding a new one.
    const oldest = limits.keys().next().value;
    if (oldest !== undefined) limits.delete(oldest);
  }
  limits.set(key, { count: 1, until: now + WINDOW_MS });
}

const email = z.string().trim().toLowerCase().email().max(254);
export const leads = {
  subscribe: base
    .input(z.object({ email, consent: z.literal(true), website: z.string().max(0) }))
    .handler(async ({ input, context }) => {
      checkRate(context);
      const { createDb } = await import("../database");
      const db = createDb((context as { d1?: unknown }).d1);
      await db
        .insert(subscribers)
        .values({ email: input.email, consent: true })
        .onConflictDoNothing();
      return { ok: true };
    }),
  contact: base
    .input(
      z.object({
        name: z.string().trim().min(2).max(100),
        email,
        occasion: z.enum([
          "Everyday sparkle",
          "Wedding or celebration",
          "Retail or hospitality",
          "Something else",
        ]),
        message: z.string().trim().min(10).max(3000),
        consent: z.literal(true),
        website: z.string().max(0),
      }),
    )
    .handler(async ({ input, context }) => {
      checkRate(context);
      const { createDb } = await import("../database");
      const db = createDb((context as { d1?: unknown }).d1);
      await db
        .insert(enquiries)
        .values({
          name: input.name,
          email: input.email,
          occasion: input.occasion,
          message: input.message,
        });
      return { ok: true };
    }),
};
