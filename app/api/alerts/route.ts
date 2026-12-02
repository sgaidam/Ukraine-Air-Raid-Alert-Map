import { NextResponse } from "next/server";
import { parseActiveAlerts } from "@/lib/alertsParser";
import type { AlertSnapshot } from "@/lib/types";

// Simple in-memory cache to avoid hammering the upstream API.
// Max rate limit is 8–10 req/min; we cache for 25 s so many concurrent
// users still only cause one upstream call per ~25 seconds.
let cache: { data: AlertSnapshot[]; ts: number } | null = null;
const CACHE_TTL_MS = 25_000;

export async function GET() {
  const token = process.env.ALERTS_API_TOKEN;
  if (!token) {
    return NextResponse.json({ error: "API token not configured" }, { status: 503 });
  }

  // Return cached result if fresh
  const now = Date.now();
  if (cache && now - cache.ts < CACHE_TTL_MS) {
    return NextResponse.json(cache.data);
  }

  try {
    const res = await fetch("https://api.alerts.in.ua/v1/alerts/active.json", {
      headers: {
        Authorization: `Bearer ${token}`,
        Accept: "application/json",
      },
      cache: "no-store",
    });

    if (res.status === 429) {
      // Return stale cache rather than an error when rate-limited
      if (cache) return NextResponse.json(cache.data);
      return NextResponse.json({ error: "Rate limited" }, { status: 429 });
    }

    if (!res.ok) {
      if (cache) return NextResponse.json(cache.data);
      return NextResponse.json({ error: `Upstream error ${res.status}` }, { status: 502 });
    }

    const raw = await res.json();
    const snapshots = parseActiveAlerts(raw?.alerts ?? raw);

    cache = { data: snapshots, ts: Date.now() };
    return NextResponse.json(snapshots);
  } catch {
    if (cache) return NextResponse.json(cache.data);
    return NextResponse.json({ error: "Failed to fetch alerts" }, { status: 500 });
  }
}
