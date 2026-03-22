export type TimeZoneId = "EET" | "CET" | "UTC" | "ET" | "EST" | "PT";

export type TimeZoneOption = {
  id: TimeZoneId;
  labelUk: string;
  labelEn: string;
  /** IANA time zone for `Intl` and date-fns `tz()`. */
  iana: string;
};

/**
 * EST uses fixed UTC−5 (`Etc/GMT+5` per tzdb sign convention).
 * ET and PT follow US DST via IANA cities.
 */
export const TIMEZONE_OPTIONS: TimeZoneOption[] = [
  { id: "EET", labelUk: "EET (Київ)", labelEn: "EET (Kyiv)", iana: "Europe/Kyiv" },
  { id: "CET", labelUk: "CET", labelEn: "CET", iana: "Europe/Warsaw" },
  { id: "UTC", labelUk: "UTC", labelEn: "UTC", iana: "UTC" },
  { id: "ET", labelUk: "ET (Схід США)", labelEn: "ET (US Eastern)", iana: "America/New_York" },
  { id: "EST", labelUk: "EST (UTC−5)", labelEn: "EST (UTC−5)", iana: "Etc/GMT+5" },
  { id: "PT", labelUk: "PT (Тихоокеанський)", labelEn: "PT (US Pacific)", iana: "America/Los_Angeles" },
];

export const TIMEZONE_BY_ID: Record<TimeZoneId, TimeZoneOption> =
  Object.fromEntries(TIMEZONE_OPTIONS.map((o) => [o.id, o])) as Record<
    TimeZoneId,
    TimeZoneOption
  >;

export const STORAGE_LOCALE_KEY = "uar.locale";
export const STORAGE_TIMEZONE_KEY = "uar.timezone";
