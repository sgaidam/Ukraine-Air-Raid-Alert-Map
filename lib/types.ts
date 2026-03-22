export type AlertStatus = "active" | "pre_alert" | "clear";

export type RegionRow = {
  id: string;
  path: string;
  nameUk: string;
  nameEn: string;
  status: AlertStatus;
  alertType: string | null;
  alertStartedAt: string | null;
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
};

export type FilterStatus = "all" | "active" | "pre_alert" | "clear";

export type HistoryEntry = {
  id: string;
  regionId: string;
  startedAt: string;
  endedAt: string;
  alertType: string | null;
  specificThreat?: { uk: string; en: string } | null;
};
