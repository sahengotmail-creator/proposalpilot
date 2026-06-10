import { NextRequest } from "next/server";

interface RateLimitStore {
  [key: string]: {
    count: number;
    resetAt: number;
  };
}

const store: RateLimitStore = {};

// Clean up old entries periodically
setInterval(() => {
  const now = Date.now();
  for (const key in store) {
    if (store[key].resetAt < now) {
      delete store[key];
    }
  }
}, 60_000);

export interface RateLimitConfig {
  windowMs: number; // time window in ms
  max: number; // max requests per window
}

export function rateLimit(config: RateLimitConfig) {
  return function checkRateLimit(identifier: string): {
    success: boolean;
    remaining: number;
    resetAt: number;
  } {
    const now = Date.now();
    const key = identifier;

    if (!store[key] || store[key].resetAt < now) {
      store[key] = {
        count: 1,
        resetAt: now + config.windowMs,
      };
      return {
        success: true,
        remaining: config.max - 1,
        resetAt: store[key].resetAt,
      };
    }

    store[key].count++;

    if (store[key].count > config.max) {
      return {
        success: false,
        remaining: 0,
        resetAt: store[key].resetAt,
      };
    }

    return {
      success: true,
      remaining: config.max - store[key].count,
      resetAt: store[key].resetAt,
    };
  };
}

export function getIp(request: NextRequest): string {
  const forwarded = request.headers.get("x-forwarded-for");
  const ip = forwarded
    ? forwarded.split(",")[0].trim()
    : request.headers.get("x-real-ip") || "127.0.0.1";
  return ip;
}

// Pre-configured rate limiters
export const aiRateLimit = rateLimit({
  windowMs: 60 * 1000, // 1 minute
  max: 5,
});

export const authRateLimit = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 10,
});

export const apiRateLimit = rateLimit({
  windowMs: 60 * 1000, // 1 minute
  max: 60,
});
