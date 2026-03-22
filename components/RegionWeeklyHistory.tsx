"use client";

import { useEffect, useMemo, useState } from "react";
import type { HistoryEntry } from "@/lib/types";
import type { AppLocale, Messages } from "@/lib/i18n/messages";
import {
  formatDateInZone,
  formatDurationSeconds,
  formatTimeInZone,
  formatWeekRangeLabel,
} from "@/lib/datetimeFormat";
import { formatThreatTypeForDisplay } from "@/lib/threatType";
import { filterHistoryInWeek, listCalendarWeeksRecentFirst } from "@/lib/historyWeeks";
import { getMockHistoryForRegion } from "@/lib/mockHistory";
import { SVG_TO_REGION_UID } from "@/data/regionMapping";
import { Timeline } from "@/components/ui/timeline";
import type { TimelineEntry } from "@/components/ui/timeline";

function sortEntriesDesc(rows: HistoryEntry[]): HistoryEntry[] {
  return [...rows].sort((a, b) => b.startedAt.localeCompare(a.startedAt));
}

type Props = {
  regionId: string;
  timeZoneIana: string;
  locale: AppLocale;
  t: Messages;
};

export function RegionWeeklyHistory({
  regionId,
  timeZoneIana,
  locale,
  t,
}: Props) {
  const [loadedWeeks, setLoadedWeeks] = useState(1);

  // Start with mock data immediately (no loading flash), replace with live data
  // once the fetch completes. Fall back silently to mock on any error.
  const [history, setHistory] = useState<HistoryEntry[]>(() =>
    getMockHistoryForRegion(regionId),
  );

  useEffect(() => {
    const uid = SVG_TO_REGION_UID[regionId];
    if (!uid) return; // no mapping — keep mock data

    let cancelled = false;

    fetch(`/api/alerts/history/${uid}`)
      .then((r) => (r.ok ? r.json() : Promise.reject(r.status)))
      .then((entries: HistoryEntry[]) => {
        if (!cancelled && entries.length > 0) {
          setHistory(entries);
        }
      })
      .catch(() => {
        // Keep mock data on any error — no visible failure
      });

    return () => {
      cancelled = true;
    };
  }, [regionId]);

  const weeks = useMemo(
    () => listCalendarWeeksRecentFirst(timeZoneIana),
    [timeZoneIana],
  );

  const visibleWeeks = weeks.slice(0, loadedWeeks);
  const canLoadMore = loadedWeeks < weeks.length;

  const entries: TimelineEntry[] = visibleWeeks.map((ws) => {
    const rows = sortEntriesDesc(
      filterHistoryInWeek(history, ws, timeZoneIana),
    );
    const heading = formatWeekRangeLabel(ws, timeZoneIana, locale, t);

    return {
      title: heading,
      content:
        rows.length === 0 ? (
          <p className="font-sans text-sm" style={{ color: "var(--text-muted)" }}>
            {t.historyEmptyWeek}
          </p>
        ) : (
          <div
            className="overflow-x-auto rounded-lg"
            style={{ border: "1px solid var(--glass-border)" }}
          >
            <table className="w-full min-w-[560px] text-left text-sm">
              <thead>
                <tr
                  className="text-[10px] uppercase tracking-wider"
                  style={{
                    borderBottom: "1px solid var(--glass-border)",
                    background: "rgba(15,20,32,0.6)",
                    color: "var(--text-muted)",
                  }}
                >
                  <th className="px-3 py-2 font-mono font-medium">{t.historyColDate}</th>
                  <th className="px-3 py-2 font-mono font-medium">{t.historyColStart}</th>
                  <th className="px-3 py-2 font-mono font-medium">{t.historyColEnd}</th>
                  <th className="px-3 py-2 font-mono font-medium">{t.historyColDuration}</th>
                  <th className="px-3 py-2 font-mono font-medium">{t.historyColType}</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((row, i) => {
                  const sec = Math.round(
                    (new Date(row.endedAt).getTime() -
                      new Date(row.startedAt).getTime()) /
                      1000,
                  );
                  return (
                    <tr
                      key={row.id}
                      style={{
                        borderBottom:
                          i < rows.length - 1
                            ? "1px solid rgba(255,255,255,0.05)"
                            : undefined,
                        background:
                          i % 2 === 1 ? "rgba(255,255,255,0.02)" : undefined,
                      }}
                    >
                      <td
                        className="px-3 py-2 font-sans text-xs"
                        style={{ color: "var(--text-secondary)" }}
                      >
                        {formatDateInZone(row.startedAt, timeZoneIana, locale)}
                      </td>
                      <td
                        className="px-3 py-2 font-mono text-xs"
                        style={{ color: "var(--text-secondary)" }}
                      >
                        {formatTimeInZone(row.startedAt, timeZoneIana, locale)}
                      </td>
                      <td
                        className="px-3 py-2 font-mono text-xs"
                        style={{ color: "var(--text-secondary)" }}
                      >
                        {formatTimeInZone(row.endedAt, timeZoneIana, locale)}
                      </td>
                      <td
                        className="px-3 py-2 font-mono text-xs font-medium"
                        style={{ color: "var(--text-primary)" }}
                      >
                        {formatDurationSeconds(sec, locale)}
                      </td>
                      <td
                        className="px-3 py-2 font-mono text-xs"
                        style={{ color: "var(--text-primary)" }}
                      >
                        {formatThreatTypeForDisplay(
                          row.alertType,
                          row.specificThreat,
                          locale,
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        ),
    };
  });

  return (
    <section className="mt-10">
      <h2 className="font-mono text-xs font-semibold uppercase tracking-[0.3em] text-[var(--text-muted)]">
        {t.historyTitle}
      </h2>

      <div className="mt-6">
        <Timeline data={entries} />
      </div>

      {canLoadMore ? (
        <button
          type="button"
          className="glass-panel mx-auto mt-8 block px-6 py-3 font-mono text-xs font-medium uppercase tracking-[0.2em] text-[var(--text-bright)] transition-all duration-500 hover:border-[var(--glass-border-hover)]"
          onClick={() => setLoadedWeeks((n) => Math.min(n + 1, weeks.length))}
        >
          {t.loadMoreWeeks}
        </button>
      ) : null}
    </section>
  );
}
