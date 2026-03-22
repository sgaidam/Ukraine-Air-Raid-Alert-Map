import { TZDate, tz } from "@date-fns/tz";
import { endOfWeek } from "date-fns";
import type { AppLocale } from "@/lib/i18n/messages";
import type { Messages } from "@/lib/i18n/messages";
import {
  UK_MONTHS_NOMINATIVE,
  UK_WEEKDAYS_NOMINATIVE,
} from "@/lib/ukCalendarWords";

const localeTag = (l: AppLocale) => (l === "uk" ? "uk-UA" : "en-GB");

function zonedCalendar(
  isoOrDate: string | Date,
  timeZone: string,
): {
  year: number;
  month: number;
  day: number;
  hour: number;
  minute: number;
  second: number;
  weekday: number;
} {
  const d = typeof isoOrDate === "string" ? new Date(isoOrDate) : isoOrDate;
  const z = new TZDate(d.getTime(), timeZone);
  return {
    year: z.getFullYear(),
    month: z.getMonth(),
    day: z.getDate(),
    hour: z.getHours(),
    minute: z.getMinutes(),
    second: z.getSeconds(),
    weekday: z.getDay(),
  };
}

function pad2(n: number): string {
  return String(n).padStart(2, "0");
}

/** Ukrainian: weekday + month in nominative, capitalized lexemes. */
function formatUkDateInZone(isoOrDate: string | Date, timeZone: string): string {
  const { year, month, day } = zonedCalendar(isoOrDate, timeZone);
  const monthWord = UK_MONTHS_NOMINATIVE[month];
  return `${day} ${monthWord} ${year}`;
}

function formatUkDateTimeInZone(
  isoOrDate: string | Date,
  timeZone: string,
): string {
  const { year, month, day, hour, minute, second } = zonedCalendar(
    isoOrDate,
    timeZone,
  );
  const monthWord = UK_MONTHS_NOMINATIVE[month];
  return `${day} ${monthWord} ${year}, ${pad2(hour)}:${pad2(minute)}:${pad2(second)}`;
}

export function formatDateTimeInZone(
  isoOrDate: string | Date,
  timeZone: string,
  locale: AppLocale,
): string {
  if (locale === "uk") {
    return formatUkDateTimeInZone(isoOrDate, timeZone);
  }
  const d = typeof isoOrDate === "string" ? new Date(isoOrDate) : isoOrDate;
  return new Intl.DateTimeFormat(localeTag(locale), {
    timeZone,
    dateStyle: "medium",
    timeStyle: "medium",
  }).format(d);
}

export function formatTimeInZone(
  isoOrDate: string | Date,
  timeZone: string,
  locale: AppLocale,
): string {
  const d = typeof isoOrDate === "string" ? new Date(isoOrDate) : isoOrDate;
  return new Intl.DateTimeFormat(localeTag(locale), {
    timeZone,
    timeStyle: "medium",
  }).format(d);
}

export function formatDateInZone(
  isoOrDate: string | Date,
  timeZone: string,
  locale: AppLocale,
): string {
  if (locale === "uk") {
    return formatUkDateInZone(isoOrDate, timeZone);
  }
  const d = typeof isoOrDate === "string" ? new Date(isoOrDate) : isoOrDate;
  return new Intl.DateTimeFormat(localeTag(locale), {
    timeZone,
    dateStyle: "medium",
  }).format(d);
}

/** Large clock line: weekday, date, time with seconds. */
export function formatClockNow(now: Date, timeZone: string, locale: AppLocale): string {
  if (locale === "uk") {
    const { year, month, day, hour, minute, second, weekday } = zonedCalendar(
      now,
      timeZone,
    );
    const dayName = UK_WEEKDAYS_NOMINATIVE[weekday];
    const monthWord = UK_MONTHS_NOMINATIVE[month];
    return `${dayName}, ${day} ${monthWord} ${year}, ${pad2(hour)}:${pad2(minute)}:${pad2(second)}`;
  }
  return new Intl.DateTimeFormat(localeTag(locale), {
    timeZone,
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: false,
  }).format(now);
}

export function formatDurationSince(
  iso: string,
  now: Date,
  locale: AppLocale,
  m: Messages,
): string {
  const start = new Date(iso).getTime();
  const diffMs = Math.max(0, now.getTime() - start);
  const totalMin = Math.floor(diffMs / 60000);
  if (totalMin < 1) return m.justNow;
  const h = Math.floor(totalMin / 60);
  const min = totalMin % 60;
  if (locale === "uk") {
    if (h === 0) return `${min} хв`;
    if (min === 0) return `${h} год`;
    return `${h} год ${min} хв`;
  }
  if (h === 0) return `${min} min`;
  if (min === 0) return `${h} h`;
  return `${h} h ${min} min`;
}

export function formatWeekRangeLabel(
  weekStart: Date,
  timeZoneIana: string,
  locale: AppLocale,
  m: Messages,
): string {
  const inTz = tz(timeZoneIana);
  const weekEnd = endOfWeek(weekStart, { weekStartsOn: 1, in: inTz });
  const from = formatDateInZone(weekStart, timeZoneIana, locale);
  const to = formatDateInZone(weekEnd, timeZoneIana, locale);
  return m.weekHeading.replace("{from}", from).replace("{to}", to);
}

export function formatDurationSeconds(
  seconds: number,
  locale: AppLocale,
): string {
  const h = Math.floor(seconds / 3600);
  const m = Math.floor((seconds % 3600) / 60);
  if (locale === "uk") {
    if (h === 0) return `${m} хв`;
    if (m === 0) return `${h} год`;
    return `${h} год ${m} хв`;
  }
  if (h === 0) return `${m} min`;
  if (m === 0) return `${h} h`;
  return `${h} h ${m} min`;
}
