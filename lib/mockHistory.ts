import type { HistoryEntry } from "@/lib/types";

function hash(s: string): number {
  let h = 0;
  for (let i = 0; i < s.length; i++) {
    h = (h << 5) - h + s.charCodeAt(i);
    h |= 0;
  }
  return Math.abs(h);
}

/** Demo history from 2026-01-01 through end of March 2026 (UTC day buckets). */
const HISTORY_START = Date.UTC(2026, 0, 1, 0, 0, 0);
const HISTORY_END = Date.UTC(2026, 3, 1, 0, 0, 0);

function buildForRegion(regionId: string): HistoryEntry[] {
  const out: HistoryEntry[] = [];
  let seq = 0;
  for (let t = HISTORY_START; t < HISTORY_END; t += 86400000) {
    const dayKey = new Date(t).toISOString().slice(0, 10);
    const h0 = hash(regionId + dayKey);
    if (h0 % 4 === 0) continue;
    const n = 1 + (h0 % 3);
    for (let i = 0; i < n; i++) {
      const hh = hash(`${regionId}-${dayKey}-${i}`);
      const startHour = 5 + (hh % 16);
      const startMin = (hh >> 3) % 60;
      const durationMin = 25 + (hh % 200);
      const startMs = t + startHour * 3600000 + startMin * 60000;
      const endMs = startMs + durationMin * 60000;
      const typeRoll = hh % 12;
      let alertType: string;
      let specificThreat: { uk: string; en: string } | null = null;
      if (typeRoll < 3) {
        alertType = "air_raid";
        if (typeRoll === 0) {
          specificThreat = {
            uk: "Ударні БПЛА",
            en: "Strike UAVs",
          };
        }
      } else if (typeRoll < 5) {
        alertType = "missile";
      } else if (typeRoll < 7) {
        alertType = "drone";
      } else if (typeRoll < 8) {
        alertType = "cruise_missile";
      } else if (typeRoll < 9) {
        alertType = "ballistic_missile";
      } else if (typeRoll < 10) {
        alertType = "artillery_shelling";
      } else {
        alertType = "air_raid";
      }
      out.push({
        id: `mock-${regionId}-${seq++}`,
        regionId,
        startedAt: new Date(startMs).toISOString(),
        endedAt: new Date(endMs).toISOString(),
        alertType,
        specificThreat,
      });
    }
  }
  out.sort((a, b) => b.startedAt.localeCompare(a.startedAt));
  return out;
}

const cache = new Map<string, HistoryEntry[]>();

export function getMockHistoryForRegion(regionId: string): HistoryEntry[] {
  if (!cache.has(regionId)) {
    cache.set(regionId, buildForRegion(regionId));
  }
  return cache.get(regionId)!;
}
