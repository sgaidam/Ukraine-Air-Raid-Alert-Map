import mapData from "@/data/ukraine-map-data.js";
import { REGIONS_BY_ID } from "@/data/regions";
import { parseActiveAlerts } from "@/lib/alertsParser";
import type { RegionRow, AlertSnapshot } from "@/lib/types";

export type MapMeta = {
  label: string;
  viewBox: string;
};

export function getMapMeta(): MapMeta {
  return {
    label: mapData.label,
    viewBox: mapData.viewBox,
  };
}

function buildFromSnapshots(snapshots: AlertSnapshot[]): RegionRow[] {
  const map = new Map(snapshots.map((s) => [s.svgId, s]));
  return mapData.locations.map((loc: { id: string; path: string }) => {
    const meta = REGIONS_BY_ID[loc.id];
    if (!meta) throw new Error(`Missing region metadata for SVG id: ${loc.id}`);
    const snap = map.get(loc.id);
    return {
      id: loc.id,
      path: loc.path,
      nameUk: meta.nameUk,
      nameEn: meta.nameEn,
      status: snap?.status ?? "clear",
      alertType: snap?.alertType ?? null,
      alertStartedAt: snap?.alertStartedAt ?? null,
      affectedDistricts: snap?.affectedDistricts ?? [],
      secondaryAlerts: snap?.secondaryAlerts ?? [],
      specificThreat: null,
    };
  });
}

/** All regions clear with empty alert data — used when the API is unreachable. */
function buildEmpty(): RegionRow[] {
  return mapData.locations.map((loc: { id: string; path: string }) => {
    const meta = REGIONS_BY_ID[loc.id];
    if (!meta) throw new Error(`Missing region metadata for SVG id: ${loc.id}`);
    return {
      id: loc.id,
      path: loc.path,
      nameUk: meta.nameUk,
      nameEn: meta.nameEn,
      status: "clear" as const,
      alertType: null,
      alertStartedAt: null,
      affectedDistricts: [],
      secondaryAlerts: [],
      specificThreat: null,
    };
  });
}

export type LiveRegionResult =
  | { ok: true; rows: RegionRow[] }
  | { ok: false; rows: RegionRow[] };

/**
 * Fetch live region rows from the alerts.in.ua API (server-side only).
 * Never falls back to mock data.
 * Returns ok:false (with empty rows) when the token is missing or the API fails,
 * so the UI can show an explicit "data unavailable" message instead of silent all-clear.
 */
export async function getLiveRegionRows(): Promise<LiveRegionResult> {
  const token = process.env.ALERTS_API_TOKEN;
  if (!token) return { ok: false, rows: buildEmpty() };

  try {
    const res = await fetch("https://api.alerts.in.ua/v1/alerts/active.json", {
      headers: {
        Authorization: `Bearer ${token}`,
        Accept: "application/json",
      },
      cache: "no-store",
    });

    if (!res.ok) return { ok: false, rows: buildEmpty() };

    const raw = await res.json();
    return { ok: true, rows: buildFromSnapshots(parseActiveAlerts(raw?.alerts ?? raw)) };
  } catch {
    return { ok: false, rows: buildEmpty() };
  }
}
