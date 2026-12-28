// src/lib/tokenBucket.js

export function createTokenBucket({
  capacity = 5,
  refillPerSec = 1,
  now = Date.now(),
} = {}) {
  const safeCapacity = Math.max(1, Number(capacity) || 5);
  const safeRefillPerSec = Math.max(0.1, Number(refillPerSec) || 1);

  return {
    capacity: safeCapacity,
    refillPerSec: safeRefillPerSec,
    tokens: safeCapacity,
    lastUpdatedAt: now,
  };
}

export function refillBucket(bucket, now = Date.now()) {
  const elapsedSec = Math.max(0, (now - bucket.lastUpdatedAt) / 1000);
  const added = elapsedSec * bucket.refillPerSec;
  const nextTokens = Math.min(bucket.capacity, bucket.tokens + added);

  return {
    ...bucket,
    tokens: nextTokens,
    lastUpdatedAt: now,
  };
}

export function consumeToken(bucket, cost = 1, now = Date.now()) {
  const refilled = refillBucket(bucket, now);

  if (refilled.tokens >= cost) {
    const nextBucket = {
      ...refilled,
      tokens: refilled.tokens - cost,
    };

    return {
      allowed: true,
      status: 200,
      remainingTokens: Math.floor(nextBucket.tokens),
      exactTokens: nextBucket.tokens,
      retryAfterSec: 0,
      bucket: nextBucket,
    };
  }

  const missing = cost - refilled.tokens;
  const retryAfterSec = Math.max(1, Math.ceil(missing / refilled.refillPerSec));

  return {
    allowed: false,
    status: 429,
    remainingTokens: Math.floor(refilled.tokens),
    exactTokens: refilled.tokens,
    retryAfterSec,
    bucket: refilled,
  };
}
