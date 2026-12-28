"use client";

import { useState, useRef } from "react";

const QUICK_PROMPTS = [
  "Summarize this portfolio in 3 lines",
  "Why JavaScript instead of TypeScript?",
  "How does the rate limiter work?",
];

export default function AskCodebaseDrawer() {
  const [isOpen, setIsOpen] = useState(false);
  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState(null);
  const [meta, setMeta] = useState(null);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);
  const abortRef = useRef(null);

  async function askQuestion(queryText) {
    const q = (queryText || question).trim();
    if (!q) return;

    if (abortRef.current) {
      abortRef.current.abort();
    }
    const controller = new AbortController();
    abortRef.current = controller;

    setLoading(true);
    setError(null);
    setAnswer(null);
    setMeta(null);

    try {
      const res = await fetch("/api/ask", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ question: q }),
        signal: controller.signal,
      });

      const responseTime = res.headers.get("x-response-time");
      const remaining = res.headers.get("x-ratelimit-remaining");
      const data = await res.json();

      if (!res.ok) {
        setError(data?.error || `Request failed (${res.status})`);
        setMeta({ status: res.status, responseTime, remaining });
      } else {
        setAnswer(data.answer || "No answer returned.");
        setMeta({
          status: res.status,
          source: data.source || "api",
          responseTime,
          remaining,
        });
      }
    } catch (err) {
      if (err.name !== "AbortError") {
        setError("Network error. Please try again.");
      }
    } finally {
      setLoading(false);
    }
  }

  return (
    <>
      {/* Floating Toggle Button */}
      <button
        onClick={() => setIsOpen(true)}
        className="fixed bottom-6 right-6 z-40 rounded-full bg-zinc-900 px-5 py-3 text-sm font-medium text-white shadow-lg transition hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-200"
      >
        Ask My Codebase
      </button>

      {/* Drawer Overlay & Panel */}
      {isOpen && (
        <div className="fixed inset-0 z-50 flex justify-end bg-black/40 backdrop-blur-xs">
          <div className="flex h-full w-full max-w-md flex-col bg-white p-6 shadow-2xl dark:bg-zinc-950 dark:text-zinc-100">
            <div className="flex items-center justify-between border-b border-zinc-200 pb-4 dark:border-zinc-800">
              <div>
                <h2 className="text-lg font-semibold">Ask My Codebase</h2>
                <p className="text-xs text-zinc-500">
                  Grounded in portfolio data with rate limiting & fallback
                </p>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="rounded-md px-2.5 py-1 text-sm text-zinc-500 hover:bg-zinc-100 dark:hover:bg-zinc-800"
              >
                Close
              </button>
            </div>

            {/* Quick Prompts */}
            <div className="mt-4 flex flex-wrap gap-2">
              {QUICK_PROMPTS.map((prompt) => (
                <button
                  key={prompt}
                  onClick={() => {
                    setQuestion(prompt);
                    askQuestion(prompt);
                  }}
                  className="rounded-full border border-zinc-200 bg-zinc-50 px-3 py-1 text-xs text-zinc-700 transition hover:bg-zinc-100 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300"
                >
                  {prompt}
                </button>
              ))}
            </div>

            {/* Input Form */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                askQuestion();
              }}
              className="mt-4 flex gap-2"
            >
              <input
                type="text"
                value={question}
                onChange={(e) => setQuestion(e.target.value)}
                placeholder="Ask about stack, trade-offs, projects..."
                className="flex-1 rounded-lg border border-zinc-300 bg-transparent px-3 py-2 text-sm outline-none focus:border-zinc-500 dark:border-zinc-700"
              />
              <button
                type="submit"
                disabled={loading || !question.trim()}
                className="rounded-lg bg-zinc-900 px-4 py-2 text-sm font-medium text-white disabled:opacity-50 dark:bg-zinc-100 dark:text-zinc-900"
              >
                {loading ? "..." : "Ask"}
              </button>
            </form>

            {/* Output Area */}
            <div className="mt-6 flex-1 overflow-y-auto rounded-lg border border-zinc-200 bg-zinc-50 p-4 text-sm dark:border-zinc-800 dark:bg-zinc-900/50">
              {loading && (
                <p className="text-zinc-500">
                  Thinking and checking portfolio context...
                </p>
              )}
              {error && (
                <div className="rounded-md bg-red-500/10 p-3 text-red-600 dark:text-red-400">
                  {error}
                </div>
              )}
              {answer && (
                <div className="whitespace-pre-line leading-relaxed text-zinc-800 dark:text-zinc-200">
                  {answer}
                </div>
              )}
              {!loading && !error && !answer && (
                <p className="text-zinc-400">
                  Pick a quick prompt above or type your own question to test
                  the guarded /api/ask endpoint.
                </p>
              )}
            </div>

            {/* Telemetry Footer */}
            {meta && (
              <div className="mt-3 flex flex-wrap gap-3 text-xs text-zinc-500">
                <span>Status: {meta.status}</span>
                {meta.responseTime && <span>Latency: {meta.responseTime}</span>}
                {meta.remaining !== null && meta.remaining !== undefined && (
                  <span>Remaining: {meta.remaining}</span>
                )}
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
}
