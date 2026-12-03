/**
 * Map fill states.
 * red / yellow      = oblast-level air_raid alert (solid fill)
 * partial_red / _yellow = sub-region air_raid alerts only (striped fill)
 * clear             = no air_raid alerts
 */
export type AlertStatus =
  | "red"
  | "yellow"
  | "partial_red"
  | "partial_yellow"
  | "clear";

/** A non-air_raid alert (artillery_shelling, urban_fights) shown only in the tooltip. */
export type SecondaryAlert = {
  alertType: string;
  locationTitleEn: string;
  startedAt: string;
};

export type RegionRow = {
  id: string;
  path: string;
  nameUk: string;
  nameEn: string;
  status: AlertStatus;
  alertType: string | null;
  alertStartedAt: string | null;
  /** English names of affected sub-regions (for partial states). */
  affectedDistricts: string[];
  /** artillery_shelling / urban_fights alerts — tooltip only, no map color. */
  secondaryAlerts: SecondaryAlert[];
  /** Optional explicit threat wording when known (shown instead of generic `alertType`). */
  specificThreat?: { uk: string; en: string } | null;
};

export type SortMode = "name" | "status";

/**
 * Shape returned by the /api/alerts proxy route and used for client-side polling.
 * Contains only the live-status fields — path data stays in RegionRow.
 */
export type AlertSnapshot = {
  svgId: string;
  alertType: string;
  alertStartedAt: string;
  status: AlertStatus;
  affectedDistricts: string[];
  secondaryAlerts: SecondaryAlert[];
};

export type FilterStatus = "all" | "alert" | "partial" | "clear";

export type HistoryEntry = {
  id: string;
  regionId: string;
  startedAt: string;
  endedAt: string;
  alertType: string | null;
  specificThreat?: { uk: string; en: string } | null;
};
