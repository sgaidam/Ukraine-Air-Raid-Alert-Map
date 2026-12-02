"use client";

import type { RegionRow } from "@/lib/types";
import { usePreferences } from "@/lib/preferences-context";
import { useTimeTick } from "@/lib/useTimeTick";
import { formatTimeInZone } from "@/lib/datetimeFormat";
import { formatThreatTypeForDisplay } from "@/lib/threatType";
import { statusLabelFromMessages } from "@/lib/i18n/messages";

type Props = {
  regions: RegionRow[];
};

export function MapTicker({ regions }: Props) {
  useTimeTick(15000);
  const { locale, timeZoneIana, t } = usePreferences();

  const hot = regions.filter(
    (r) => r.status === "red" || r.status === "yellow" || r.status === "partial_red" || r.status === "partial_yellow",
  );
  let line: string;
  if (hot.length === 0) {
    line = t.tickerIdle;
  } else {
    const now = new Date();
    const time = formatTimeInZone(now, timeZoneIana, locale);
    const parts = hot.map((r) => {
      const name = (locale === "uk" ? r.nameUk : r.nameEn).toUpperCase();
      const status = statusLabelFromMessages(t, r.status as Parameters<typeof statusLabelFromMessages>[1]).toUpperCase();
      const threat = formatThreatTypeForDisplay(
        r.alertType,
        r.specificThreat,
        locale,
      ).toUpperCase();
      return `${time} — ${name} — ${status} — ${threat}`;
    });
    line = parts.join("   •   ");
  }

  return (
    <div className="glass-panel ticker-track h-8 overflow-hidden rounded-lg py-1.5 md:h-9">
      <div className="ticker-text font-mono text-xs text-[var(--accent-cyan)]">
        <span className="inline-block pr-16">{line}</span>
        <span className="inline-block pr-16" aria-hidden>
          {line}
        </span>
      </div>
    </div>
  );
}
