"use client";

import { useEffect, useState } from "react";

export default function HealthBadge() {
  const [health, setHealth] = useState({ status: "checking", latency: null });

  async function ping() {
    const start = performance.now();
    try {
      const res = await fetch("/api/ping", { cache: "no-store" });
      const latency = Math.round(performance.now() - start);
      if (!res.ok) throw new Error("ping failed");
      setHealth({ status: "online", latency });
    } catch {
      setHealth({ status: "offline", latency: null });
    }
  }

  useEffect(() => {
    ping();
    const timer = setInterval(ping, 30000);
    return () => clearInterval(timer);
  }, []);

  const isChecking = health.status === "checking";
  const isOnline = health.status === "online";

  return (
    <button
      type="button"
      onClick={ping}
      title="Click to re-check /api/ping"
      className={`inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-medium transition ${
        isChecking
          ? "bg-zinc-500/10 text-zinc-600 dark:text-zinc-400"
          : isOnline
          ? "bg-emerald-500/10 text-emerald-700 dark:text-emerald-400"
          : "bg-rose-500/10 text-rose-700 dark:text-rose-400"
      }`}
    >
      <span
        className={`h-2 w-2 rounded-full ${
          isChecking
            ? "bg-zinc-400 animate-pulse"
            : isOnline
            ? "bg-emerald-500"
            : "bg-rose-500"
        }`}
      />
      {isChecking
        ? "Checking /api/ping..."
        : isOnline
        ? `API Online · ${health.latency}ms`
        : "API Degraded · Retry"}
    </button>
  );
}
