// src/app/api/ping/route.js
import { NextResponse } from "next/server";

export async function GET() {
  const startedAt = Date.now();

  const payload = {
    status: "ok",
    service: "my-portfolio",
    timestamp: new Date().toISOString(),
  };

  return NextResponse.json(payload, {
    status: 200,
    headers: {
      "x-response-time": `${Date.now() - startedAt}ms`,
      "cache-control": "no-store",
    },
  });
}
