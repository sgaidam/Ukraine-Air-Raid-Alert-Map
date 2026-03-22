import { tz } from "@date-fns/tz";
import { TZDate } from "@date-fns/tz";
import { endOfWeek, startOfWeek, subWeeks } from "date-fns";
import type { HistoryEntry } from "@/lib/types";

/**
 * Week starts (Monday 00:00 in `timeZoneIana`), most recent first,
 * down to and including the week that contains 2026-01-01.
 */
export function listCalendarWeeksRecentFirst(
  timeZoneIana: string,
  nowMs: number = Date.now(),
): TZDate[] {
  const inTz = tz(timeZoneIana);
  const now = new TZDate(nowMs, timeZoneIana);
  const jan1 = new TZDate("2026-01-01", timeZoneIana);
  const earliestWeekStart = startOfWeek(jan1, { weekStartsOn: 1, in: inTz });
  let ws = startOfWeek(now, { weekStartsOn: 1, in: inTz });
  const list: TZDate[] = [];
  while (ws.getTime() >= earliestWeekStart.getTime()) {
    list.push(ws);
    ws = subWeeks(ws, 1, { in: inTz });
  }
  return list;
}

export function filterHistoryInWeek(
  entries: HistoryEntry[],
  weekStart: TZDate,
  timeZoneIana: string,
): HistoryEntry[] {
  const inTz = tz(timeZoneIana);
  const weekEnd = endOfWeek(weekStart, { weekStartsOn: 1, in: inTz });
  const a = weekStart.getTime();
  const b = weekEnd.getTime();
  return entries.filter((e) => {
    const t = new Date(e.startedAt).getTime();
    return t >= a && t <= b;
  });
}
