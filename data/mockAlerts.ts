import type { AlertStatus } from "@/lib/types";

export type MockRegionAlert = {
  status: AlertStatus;
  alertType?: string | null;
  /** ISO 8601 — demo times; live duration uses browser clock. */
  alertStartedAt?: string | null;
  specificThreat?: { uk: string; en: string } | null;
};

/**
 * Demo-mode current alert snapshot. Regions omitted here are treated as `clear`.
 * Swap this layer later for API/Supabase without changing UI components.
 */
export const MOCK_REGION_ALERTS: Record<string, MockRegionAlert> = {
  kharkiv: {
    status: "active",
    alertType: "air_raid",
    alertStartedAt: "2026-03-21T16:20:00+02:00",
  },
  "kyiv-city": {
    status: "active",
    alertType: "missile",
    alertStartedAt: "2026-03-21T16:45:00+02:00",
  },
  sumy: {
    status: "active",
    alertType: "drone",
    alertStartedAt: "2026-03-21T15:10:00+02:00",
  },
  odessa: {
    status: "active",
    alertType: "air_raid",
    specificThreat: { uk: "Крилаті ракети", en: "Cruise missiles" },
    alertStartedAt: "2026-03-21T14:00:00+02:00",
  },
  zaporizhia: {
    status: "active",
    alertType: "air_raid",
    alertStartedAt: "2026-03-21T13:30:00+02:00",
  },
  dnipropetrovsk: {
    status: "pre_alert",
    alertType: "artillery_shelling",
    alertStartedAt: null,
  },
  mykolaiv: {
    status: "pre_alert",
    alertType: "drone",
    alertStartedAt: null,
  },
  kherson: {
    status: "pre_alert",
    alertType: "missile",
    alertStartedAt: null,
  },
};
