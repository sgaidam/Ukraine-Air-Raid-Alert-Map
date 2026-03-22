import { NextResponse } from "next/server";
import { parseHistoryAlerts } from "@/lib/alertsParser";
import { REGION_UID_TO_SVG } from "@/data/regionMapping";
import type { HistoryEntry } from "@/lib/types";

// History endpoint rate limit: 2 req/min — cache for 60 s per UID.
const cache = new Map<string, { data: HistoryEntry[]; ts: number }>();
const CACHE_TTL_MS = 60_000;

export async function GET(
  _req: Request,
  { params }: { params: Promise<{ uid: string }> },
) {
  const { uid } = await params;
  const token = process.env.ALERTS_API_TOKEN;

  if (!token) {
    return NextResponse.json({ error: "API token not configured" }, { status: 503 });
  }

  const now = Date.now();
  const cached = cache.get(uid);
  if (cached && now - cached.ts < CACHE_TTL_MS) {
    return NextResponse.json(cached.data);
  }

  const svgId = REGION_UID_TO_SVG[parseInt(uid, 10)] ?? uid;

  try {
    const res = await fetch(
      `https://api.alerts.in.ua/v1/regions/${uid}/alerts/month_ago.json`,
      {
        headers: {
          Authorization: `Bearer ${token}`,
          Accept: "application/json",
        },
        cache: "no-store",
      },
    );

    if (res.status === 429) {
      if (cached) return NextResponse.json(cached.data);
      return NextResponse.json({ error: "Rate limited" }, { status: 429 });
    }

    if (!res.ok) {
      if (cached) return NextResponse.json(cached.data);
      return NextResponse.json({ error: `Upstream error ${res.status}` }, { status: 502 });
    }

    const raw = await res.json();
    const entries = parseHistoryAlerts(raw, svgId);

    cache.set(uid, { data: entries, ts: Date.now() });
    return NextResponse.json(entries);
  } catch {
    if (cached) return NextResponse.json(cached.data);
    return NextResponse.json({ error: "Failed to fetch history" }, { status: 500 });
  }
}
