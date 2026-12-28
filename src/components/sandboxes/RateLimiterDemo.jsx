// src/components/sandboxes/RateLimiterDemo.jsx
"use client";

import { useEffect, useRef, useState } from "react";
import {
  consumeToken,
  createTokenBucket,
  refillBucket,
} from "@/lib/tokenBucket";

const CAPACITY = 5;
const REFILL_PER_SEC = 1;

export default function RateLimiterDemo({ tradeOffNote }) {
  const bucketRef = useRef(
    createTokenBucket({ capacity: CAPACITY, refillPerSec: REFILL_PER_SEC })
  );
  const [displayTokens, setDisplayTokens] = useState(CAPACITY);
  const [logs, setLogs] = useState([]);

  // Smooth UI tick for refill visualization (logic stays time-based in tokenBucket.js)
  useEffect(() => {
    const timer = setInterval(() => {
      bucketRef.current = refillBucket(bucketRef.current, Date.now());
      setDisplayTokens(bucketRef.current.tokens);
    }, 250);

    return () => clearInterval(timer);
  }, []);

  function pushLog(entry) {
    setLogs((prev) => [entry, ...prev.slice(0, 7)]);
  }

  function sendSingleRequest(label = "Hit API") {
    const now = Date.now();
    const result = consumeToken(bucketRef.current, 1, now);
    bucketRef.current = result.bucket;
    setDisplayTokens(result.bucket.tokens);

    const timeStr = new Date(now).toLocaleTimeString();
    pushLog({
      id: `${now}-${Math.random().toString(36).slice(2, 6)}`,
      text: result.allowed
        ? `[${timeStr}] 200 OK (${label}) — remaining ~${result.remainingTokens}`
        : `[${timeStr}] 429 Too Many Requests (${label}) — retry in ${result.retryAfterSec}s`,
      allowed: result.allowed,
    });
  }

  function runBurstTest(count = 8) {
    for (let i = 1; i <= count; i += 1) {
      sendSingleRequest(`Burst #${i}`);
    }
  }

  function handleRefillFull() {
    bucketRef.current = createTokenBucket({
      capacity: CAPACITY,
      refillPerSec: REFILL_PER_SEC,
      now: Date.now(),
    });
    setDisplayTokens(CAPACITY);
    pushLog({
      id: `refill-${Date.now()}`,
      text: `[${new Date().toLocaleTimeString()}] Bucket reset to ${CAPACITY}/${CAPACITY}`,
      allowed: true,
    });
  }

  const ratio = Math.max(0, Math.min(1, displayTokens / CAPACITY));

  return (
    <section className="rounded-2xl border border-neutral-200 bg-white p-5 space-y-4 shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h2 className="text-base font-semibold text-neutral-900">
            Token-Bucket Rate Limiter Sandbox
          </h2>
          <p className="text-xs text-neutral-500">
            Capacity: {CAPACITY} tokens · Refill: {REFILL_PER_SEC} token/sec
            (time-based)
          </p>
        </div>
        <span className="rounded-full bg-neutral-100 px-3 py-1 text-xs font-medium text-neutral-800">
          Tokens: {displayTokens.toFixed(1)} / {CAPACITY}
        </span>
      </div>

      <div className="h-2 w-full overflow-hidden rounded-full bg-neutral-100">
        <div
          className="h-full bg-neutral-900 transition-all duration-200"
          style={{ width: `${ratio * 100}%` }}
        />
      </div>

      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => sendSingleRequest("Single")}
          className="rounded-lg bg-neutral-900 px-3.5 py-1.5 text-sm font-medium text-white hover:bg-neutral-800"
        >
          Hit API (1 token)
        </button>
        <button
          type="button"
          onClick={() => runBurstTest(8)}
          className="rounded-lg border border-neutral-300 px-3.5 py-1.5 text-sm font-medium text-neutral-800 hover:bg-neutral-50"
        >
          Burst Test (8x)
        </button>
        <button
          type="button"
          onClick={handleRefillFull}
          className="rounded-lg border border-neutral-200 px-3 py-1.5 text-sm text-neutral-600 hover:bg-neutral-50"
        >
          Reset Bucket
        </button>
      </div>

      <div className="rounded-xl bg-neutral-950 p-3 text-xs font-mono text-neutral-100 space-y-1 min-h-[120px]">
        {logs.length === 0 ? (
          <p className="text-neutral-400">
            Click &quot;Hit API&quot; or &quot;Burst Test&quot; to inspect 200
            vs 429.
          </p>
        ) : (
          logs.map((item) => (
            <div
              key={item.id}
              className={item.allowed ? "text-emerald-400" : "text-rose-400"}
            >
              {item.text}
            </div>
          ))
        )}
      </div>

      {tradeOffNote ? (
        <p className="text-xs text-neutral-600 border-t pt-3">
          <strong className="text-neutral-800">Trade-off:</strong>{" "}
          {tradeOffNote}
        </p>
      ) : null}
    </section>
  );
}
