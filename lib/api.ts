import mapData from "@/data/ukraine-map-data.js";
import { MOCK_REGION_ALERTS } from "@/data/mockAlerts";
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
      status: snap ? ("active" as const) : ("clear" as const),
      alertType: snap?.alertType ?? null,
      alertStartedAt: snap?.alertStartedAt ?? null,
      specificThreat: null,
    };
  });
}

function buildFromMock(): RegionRow[] {
  return mapData.locations.map((loc: { id: string; path: string }) => {
    const meta = REGIONS_BY_ID[loc.id];
    if (!meta) throw new Error(`Missing region metadata for SVG id: ${loc.id}`);
    const mock = MOCK_REGION_ALERTS[loc.id];
    return {
      id: loc.id,
      path: loc.path,
      nameUk: meta.nameUk,
      nameEn: meta.nameEn,
      status: mock?.status ?? "clear",
      alertType: mock?.alertType ?? null,
      alertStartedAt: mock?.alertStartedAt ?? null,
      specificThreat: mock?.specificThreat ?? null,
    };
  });
}

/**
 * Fetch live region rows from the alerts.in.ua API (server-side only).
 * Falls back to mock data if the token is missing or the API is unreachable.
 */
export async function getLiveRegionRows(): Promise<RegionRow[]> {
  const token = process.env.ALERTS_API_TOKEN;
  if (!token) return buildFromMock();

  try {
    const res = await fetch("https://api.alerts.in.ua/v1/alerts/active.json", {
      headers: {
        Authorization: `Bearer ${token}`,
        Accept: "application/json",
      },
      cache: "no-store",
    });

    if (!res.ok) return buildFromMock();

    const raw = await res.json();
    return buildFromSnapshots(parseActiveAlerts(raw));
  } catch {
    return buildFromMock();
  }
}

/** Synchronous mock-only accessor — kept for any non-async callers. */
export function getRegionRows(): RegionRow[] {
  return buildFromMock();
}

export function getRegionRowById(id: string): RegionRow | undefined {
  return getRegionRows().find((r) => r.id === id);
}
