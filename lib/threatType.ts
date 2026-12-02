import type { AppLocale } from "@/lib/i18n/messages";

/** Generic / umbrella codes: no specific weapon disclosed. */
const GENERIC_ALERT_TYPES = new Set([
  "air_raid",
  "artillery_shelling",
  "unknown",
  "general_threat",
]);

/** Built-in labels for specific weapon / vector threats. */
const WEAPON_TYPE_LABELS: Record<string, { uk: string; en: string }> = {
  missile: { uk: "Ракетна загроза", en: "Missile threat" },
  drone: { uk: "БПЛА", en: "UAVs (drones)" },
  cruise_missile: { uk: "Крилаті ракети", en: "Cruise missiles" },
  ballistic_missile: { uk: "Балістичні ракети", en: "Ballistic missiles" },
  shahed: { uk: "БПЛА типу «Шахед»", en: "Shahed-type drones" },
  unspecified_missiles: { uk: "Ракети (тип невідомий)", en: "Missiles (type unspecified)" },
  artillery_shelling: { uk: "Артилерійський обстріл", en: "Artillery shelling" },
  urban_fights: { uk: "Вуличні бої", en: "Urban combat" },
};

function undisclosed(locale: AppLocale): string {
  return locale === "uk" ? "нерозголошено" : "undisclosed";
}

export function formatSecondaryAlertType(
  alertType: string,
  locale: AppLocale,
): string {
  const mapped = WEAPON_TYPE_LABELS[alertType];
  if (mapped) return locale === "uk" ? mapped.uk : mapped.en;
  return alertType;
}

export function formatThreatTypeForDisplay(
  alertType: string | null | undefined,
  specificThreat: { uk: string; en: string } | null | undefined,
  locale: AppLocale,
): string {
  if (specificThreat) {
    return locale === "uk" ? specificThreat.uk : specificThreat.en;
  }
  if (!alertType) return undisclosed(locale);
  if (GENERIC_ALERT_TYPES.has(alertType)) {
    return undisclosed(locale);
  }
  const mapped = WEAPON_TYPE_LABELS[alertType];
  if (mapped) {
    return locale === "uk" ? mapped.uk : mapped.en;
  }
  return undisclosed(locale);
}
