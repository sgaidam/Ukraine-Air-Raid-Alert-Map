/**
 * Parsing logic for the alerts.in.ua API v1 responses.
 * Shared between the Next.js API routes and the server-side data layer.
 * No browser or Next.js globals — safe to import anywhere.
 */

import { REGION_UID_TO_SVG } from "@/data/regionMapping";
import type { AlertSnapshot } from "@/lib/types";
import type { HistoryEntry } from "@/lib/types";

// The API can return camelCase or snake_case fields depending on version.
type RawAlert = Record<string, unknown>;

function str(v: unknown): string {
  return typeof v === "string" ? v : String(v ?? "");
}

export function mapAlertType(apiType: string): string {
  const t = apiType.toUpperCase();
  if (t === "AIR" || t === "AIR_RAID") return "air_raid";
  if (t === "MISSILE") return "missile";
  if (t === "ARTILLERY_SHELLING" || t === "ARTILLERY") return "artillery_shelling";
  if (t === "URBAN_FIGHTS") return "urban_fights";
  if (t === "NUCLEAR_THREAT") return "nuclear";
  if (t === "CHEMICAL_THREAT") return "chemical";
  if (t === "DRONE" || t === "UAV") return "drone";
  return apiType.toLowerCase();
}

function getField(alert: RawAlert, camel: string, snake: string): string {
  return str(alert[camel] ?? alert[snake] ?? "");
}

/**
 * Parse the /v1/alerts/active.json response into AlertSnapshot[].
 * Uses locationOblastUid (parent oblast) so city/raion alerts bubble up correctly.
 */
export function parseActiveAlerts(raw: unknown): AlertSnapshot[] {
  if (!Array.isArray(raw)) return [];

  const seen = new Set<string>();
  const snapshots: AlertSnapshot[] = [];

  for (const item of raw as RawAlert[]) {
    // Prefer the parent oblast UID so sub-region alerts map to the right oblast.
    const oblastUid =
      getField(item, "locationOblastUid", "location_oblast_uid") ||
      getField(item, "locationUid", "location_uid");

    const uid = parseInt(oblastUid, 10);
    if (!uid) continue;

    const svgId = REGION_UID_TO_SVG[uid];
    if (!svgId || seen.has(svgId)) continue;
    seen.add(svgId);

    const alertType = mapAlertType(
      getField(item, "alertType", "alert_type") || "air_raid",
    );
    const startedAt =
      getField(item, "startedAt", "started_at") || new Date().toISOString();

    snapshots.push({ svgId, alertType, alertStartedAt: startedAt });
  }

  return snapshots;
}

/**
 * Parse a /v1/regions/{uid}/alerts/month_ago.json response into HistoryEntry[].
 * Skips entries without a finishedAt (still-ongoing or malformed).
 */
export function parseHistoryAlerts(raw: unknown, svgId: string): HistoryEntry[] {
  if (!Array.isArray(raw)) return [];

  const entries: HistoryEntry[] = [];

  for (const item of raw as RawAlert[]) {
    const startedAt = getField(item, "startedAt", "started_at");
    const endedAt = getField(item, "finishedAt", "finished_at");
    if (!startedAt || !endedAt) continue;

    const alertType = mapAlertType(
      getField(item, "alertType", "alert_type") || "air_raid",
    );
    const id = str(item.id ?? Math.random().toString(36).slice(2));

    entries.push({
      id,
      regionId: svgId,
      startedAt,
      endedAt,
      alertType,
      specificThreat: null,
    });
  }

  return entries;
}
