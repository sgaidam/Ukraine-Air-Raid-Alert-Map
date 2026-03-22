"use client";

import { usePreferences } from "@/lib/preferences-context";
import {
  TIMEZONE_OPTIONS,
  type TimeZoneId,
} from "@/lib/timezones";

export function TimeZoneSelector() {
  const { timeZoneId, setTimeZoneId, locale, t } = usePreferences();

  return (
    <div className="glass-panel flex flex-wrap items-center gap-2 rounded-lg px-2 py-1.5">
      <label
        htmlFor="uar-tz"
        className="whitespace-nowrap font-mono text-[10px] uppercase tracking-widest text-[var(--text-muted)]"
      >
        {t.timezoneLabel}
      </label>
      <select
        id="uar-tz"
        value={timeZoneId}
        onChange={(e) => setTimeZoneId(e.target.value as TimeZoneId)}
        className="max-w-[min(100%,200px)] cursor-pointer rounded-md border border-[var(--glass-border)] bg-[var(--bg-secondary)]/80 px-2 py-1 font-mono text-xs text-[var(--text-primary)] transition-all duration-500 focus:border-[var(--accent-cyan)] focus:outline-none"
      >
        {TIMEZONE_OPTIONS.map((opt) => (
          <option key={opt.id} value={opt.id}>
            {locale === "uk" ? opt.labelUk : opt.labelEn}
          </option>
        ))}
      </select>
    </div>
  );
}
