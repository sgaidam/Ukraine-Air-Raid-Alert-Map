/**
 * Parsing logic for the alerts.in.ua API v1 responses.
 * Shared between the Next.js API routes and the server-side data layer.
 * No browser or Next.js globals — safe to import anywhere.
 */

import { REGION_UID_TO_SVG, OBLAST_NAME_UK_TO_SVG } from "@/data/regionMapping";
import type { AlertSnapshot, AlertStatus, SecondaryAlert } from "@/lib/types";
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

function resolveSvgId(item: RawAlert): string | null {
  const oblastUid =
    getField(item, "locationOblastUid", "location_oblast_uid") ||
    getField(item, "locationUid", "location_uid");
  const uid = parseInt(oblastUid, 10);
  if (uid && REGION_UID_TO_SVG[uid]) return REGION_UID_TO_SVG[uid];
  const oblastName = getField(item, "locationOblast", "location_oblast");
  return OBLAST_NAME_UK_TO_SVG[oblastName] ?? null;
}

type OblastAccum = {
  hasOblastLevel: boolean;
  highestLevel: "red" | "yellow";
  earliestStart: string;
  districts: string[];
  secondaryAlerts: SecondaryAlert[];
};

/**
 * Parse the /v1/alerts/active.json response into AlertSnapshot[].
 *
 * Rules:
 * - Only alert_type "air_raid" determines map color.
 * - artillery_shelling / urban_fights are stored as secondaryAlerts (tooltip only).
 * - Oblast-level air_raid  → solid "red" or "yellow".
 * - Sub-region air_raid only → "partial_red" or "partial_yellow" (striped fill).
 * - Highest alert_level among all sub-region alerts determines partial color.
 */
export function parseActiveAlerts(raw: unknown): AlertSnapshot[] {
  if (!Array.isArray(raw)) return [];

  const accum = new Map<string, OblastAccum>();

  for (const item of raw as RawAlert[]) {
    const svgId = resolveSvgId(item);
    if (!svgId) continue;

    const alertType = mapAlertType(
      getField(item, "alertType", "alert_type") || "air_raid",
    );
    const locType = getField(item, "locationType", "location_type");
    const alertLevel =
      getField(item, "alertLevel", "alert_level") === "yellow"
        ? ("yellow" as const)
        : ("red" as const);
    const startedAt =
      getField(item, "startedAt", "started_at") || new Date().toISOString();
    const titleEn =
      getField(item, "locationTitleEn", "location_title_en") ||
      getField(item, "locationTitle", "location_title");

    if (!accum.has(svgId)) {
      accum.set(svgId, {
        hasOblastLevel: false,
        highestLevel: "yellow",
        earliestStart: startedAt,
        districts: [],
        secondaryAlerts: [],
      });
    }
    const entry = accum.get(svgId)!;

    if (alertType === "air_raid") {
      if (locType === "oblast") entry.hasOblastLevel = true;
      if (alertLevel === "red") entry.highestLevel = "red";
      if (startedAt < entry.earliestStart) entry.earliestStart = startedAt;
      if (locType !== "oblast" && titleEn) entry.districts.push(titleEn);
    } else {
      entry.secondaryAlerts.push({ alertType, locationTitleEn: titleEn, startedAt });
    }
  }

  const snapshots: AlertSnapshot[] = [];

  for (const [svgId, e] of accum) {
    const hasAirRaid = e.hasOblastLevel || e.districts.length > 0;

    let status: AlertStatus;
    if (!hasAirRaid) {
      status = "clear";
    } else if (e.hasOblastLevel) {
      status = e.highestLevel === "red" ? "red" : "yellow";
    } else {
      status = e.highestLevel === "red" ? "partial_red" : "partial_yellow";
    }

    snapshots.push({
      svgId,
      alertType: "air_raid",
      alertStartedAt: e.earliestStart,
      status,
      affectedDistricts: e.districts,
      secondaryAlerts: e.secondaryAlerts,
    });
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
