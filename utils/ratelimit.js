import { Ratelimit } from "@upstash/ratelimit";
import { Redis } from "@upstash/redis";

let limiter = null;

try {
  if (process.env.UPSTASH_REDIS_REST_URL && process.env.UPSTASH_REDIS_REST_TOKEN) {
    const redis = new Redis({
      url: process.env.UPSTASH_REDIS_REST_URL,
      token: process.env.UPSTASH_REDIS_REST_TOKEN,
    });

    limiter = new Ratelimit({
      redis,
      limiter: Ratelimit.slidingWindow(10, "10 s"),
      analytics: false,
      prefix: "@upstash/ratelimit",
    });
  }
} catch (e) {
  console.warn("Upstash Redis initialization warning:", e);
}

/**
 * Resilient rate limiter wrapper with automatic fail-safe fallback.
 */
export const ratelimit = {
  async limit(key) {
    if (!limiter) return { success: true, reset: null };
    try {
      return await limiter.limit(key);
    } catch (error) {
      console.warn("Rate limit check failed, allowing request:", error);
      return { success: true, reset: null };
    }
  },
};