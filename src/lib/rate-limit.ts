import { NextResponse } from 'next/server';

/**
 * Fixed-cost, in-memory sliding-window limiter.
 *
 * State lives in the process, so on a serverless host the effective limit is
 * per-instance rather than global. That is enough to stop a single client from
 * hammering an endpoint in a loop; if these routes ever need a hard global
 * ceiling, swap the Map for Redis / Upstash behind the same interface.
 */

interface Bucket {
  hits: number[];
  expiresAt: number;
}

const buckets = new Map<string, Bucket>();

/** Sweep expired buckets once the map grows past this, so it can't leak. */
const SWEEP_THRESHOLD = 5_000;

export interface RateLimitRule {
  /** Requests permitted per window. */
  limit: number;
  /** Window length in milliseconds. */
  windowMs: number;
}

export type RateLimitResult =
  | { allowed: true }
  | { allowed: false; retryAfterSeconds: number };

function clientKey(request: Request): string {
  const forwarded = request.headers.get('x-forwarded-for');
  if (forwarded) {
    const first = forwarded.split(',')[0].trim();
    if (first) return first;
  }
  return request.headers.get('x-real-ip')?.trim() || 'unknown';
}

function sweep(now: number) {
  for (const [key, bucket] of buckets) {
    if (bucket.expiresAt <= now) buckets.delete(key);
  }
}

export function rateLimit(scope: string, request: Request, rule: RateLimitRule): RateLimitResult {
  const now = Date.now();
  if (buckets.size > SWEEP_THRESHOLD) sweep(now);

  const key = `${scope}:${clientKey(request)}`;
  const cutoff = now - rule.windowMs;
  const hits = (buckets.get(key)?.hits ?? []).filter((at) => at > cutoff);

  if (hits.length >= rule.limit) {
    const resetsAt = hits[0] + rule.windowMs;
    buckets.set(key, { hits, expiresAt: resetsAt });
    return { allowed: false, retryAfterSeconds: Math.max(1, Math.ceil((resetsAt - now) / 1000)) };
  }

  hits.push(now);
  buckets.set(key, { hits, expiresAt: now + rule.windowMs });
  return { allowed: true };
}

export function tooManyRequests(retryAfterSeconds: number) {
  return NextResponse.json(
    { error: 'Too many requests. Please wait a moment and try again.' },
    { status: 429, headers: { 'Retry-After': String(retryAfterSeconds) } },
  );
}

/** Test helper — clears all tracked buckets so cases don't leak into each other. */
export function resetRateLimits() {
  buckets.clear();
}
