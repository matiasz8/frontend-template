const RATE_LIMIT_WINDOW_MS = 60_000;
const RATE_LIMIT_MAX_REQUESTS = 20;

interface RateLimitState {
  windowStart: number;
  requestCount: number;
}

const aiRateLimitState = new Map<string, RateLimitState>();

export function isAIRateLimited(identifier: string) {
  const now = Date.now();
  const current = aiRateLimitState.get(identifier);

  if (!current || now - current.windowStart > RATE_LIMIT_WINDOW_MS) {
    aiRateLimitState.set(identifier, {
      windowStart: now,
      requestCount: 1,
    });

    return false;
  }

  if (current.requestCount >= RATE_LIMIT_MAX_REQUESTS) {
    return true;
  }

  aiRateLimitState.set(identifier, {
    ...current,
    requestCount: current.requestCount + 1,
  });

  return false;
}