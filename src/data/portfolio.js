// src/data/portfolio.js

export const PROFILE = {
  name: "Nahidul Hoque",
  role: "Full-Stack Developer",
  stack: ["Next.js", "Node.js", "JavaScript", "Tailwind CSS"],
  summary:
    "Full-stack developer focused on clean architecture, interactive proof-of-work demos, and resilient APIs.",
};

export const PROJECTS = [
  {
    slug: "rate-limiter-sandbox",
    title: "Token-Bucket Rate Limiter Simulator",
    problem:
      "Public APIs need abuse protection without blocking legitimate bursts of traffic.",
    constraint:
      "Runs cleanly in browser memory with predictable refill ticks and zero heavy external dependencies.",
    outcome:
      "Demonstrates 200 OK vs 429 Too Many Requests behavior interactively with burst testing.",
    stack: ["Next.js", "JavaScript", "React State"],
    whatToImproveNext:
      "Add distributed Redis-backed rate limiting for multi-instance serverless deployments.",
    hasSandbox: true,
  },
  {
    slug: "ask-my-codebase-ai",
    title: "Ask My Codebase AI",
    problem:
      "Recruiters and developers want quick answers about project trade-offs without reading long READMEs.",
    constraint:
      "Must stay grounded in portfolio data, enforce input validation, and never crash if the LLM API is down.",
    outcome:
      "Guarded /api/ask endpoint with rate limiting, latency headers, and deterministic fallback responses.",
    stack: ["Next.js Route Handlers", "Node.js", "LLM API"],
    whatToImproveNext:
      "Add streaming responses and citation chips pointing directly to architecture notes.",
    hasSandbox: false,
  },
];
