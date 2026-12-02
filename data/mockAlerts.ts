import type { AlertStatus } from "@/lib/types";

export type MockRegionAlert = {
  status: AlertStatus;
  alertType?: string | null;
  /** ISO 8601 — demo times; live duration uses browser clock. */
  alertStartedAt?: string | null;
  specificThreat?: { uk: string; en: string } | null;
};

/**
 * DEV ONLY — never imported in production code paths.
 * Used only for local UI development when ALERTS_API_TOKEN is absent.
 * Production always uses getLiveRegionRows() which never falls back here.
 */
export const MOCK_REGION_ALERTS: Record<string, MockRegionAlert> = {
  kharkiv: {
    status: "red",
    alertType: "air_raid",
    alertStartedAt: "2026-03-21T16:20:00+02:00",
  },
  "kyiv-city": {
    status: "red",
    alertType: "air_raid",
    alertStartedAt: "2026-03-21T16:45:00+02:00",
  },
  sumy: {
    status: "partial_red",
    alertType: "air_raid",
    alertStartedAt: "2026-03-21T15:10:00+02:00",
  },
  odessa: {
    status: "red",
    alertType: "air_raid",
    specificThreat: { uk: "Крилаті ракети", en: "Cruise missiles" },
    alertStartedAt: "2026-03-21T14:00:00+02:00",
  },
  zaporizhia: {
    status: "partial_yellow",
    alertType: "air_raid",
    alertStartedAt: "2026-03-21T13:30:00+02:00",
  },
  dnipropetrovsk: {
    status: "yellow",
    alertType: "air_raid",
    alertStartedAt: null,
  },
  mykolaiv: {
    status: "partial_yellow",
    alertType: "air_raid",
    alertStartedAt: null,
  },
  kherson: {
    status: "yellow",
    alertType: "air_raid",
    alertStartedAt: null,
  },
};
