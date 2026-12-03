"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import type { RegionRow, SortMode } from "@/lib/types";
import type { FilterStatus } from "@/lib/types";
import { useTimeTick } from "@/lib/useTimeTick";
import { usePreferences } from "@/lib/preferences-context";
import { formatDurationSince } from "@/lib/datetimeFormat";
import { formatThreatTypeForDisplay } from "@/lib/threatType";
import { statusLabelFromMessages } from "@/lib/i18n/messages";

type Props = {
  regions: RegionRow[];
  filterStatus?: FilterStatus;
  onFilterChange?: (f: FilterStatus) => void;
};

const statusOrder: Record<RegionRow["status"], number> = {
  red: 0,
  yellow: 1,
  partial_red: 2,
  partial_yellow: 3,
  clear: 4,
};

function IconWarning({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      aria-hidden
    >
      <path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z" />
      <path d="M12 9v4M12 17h.01" />
    </svg>
  );
}

function IconDroneSmall({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      aria-hidden
    >
      <circle cx="12" cy="12" r="2.5" />
      <path d="M12 4v2M12 18v2M4 12h2M18 12h2" />
    </svg>
  );
}

function IconCheck({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      aria-hidden
    >
      <path d="M20 6 9 17l-5-5" />
    </svg>
  );
}

function SectorHeader({
  dotClass,
  textClass,
  label,
}: {
  dotClass: string;
  textClass: string;
  label: string;
}) {
  return (
    <h3
      className={`mb-2 flex items-center gap-2 font-mono text-[10px] font-medium uppercase tracking-[0.22em] ${textClass}`}
    >
      <span
        className={`h-2 w-2 shrink-0 rounded-full ${dotClass}`}
        aria-hidden
      />
      {label}
    </h3>
  );
}

export function RegionList({ regions, filterStatus = "all", onFilterChange }: Props) {
  useTimeTick(30000);
  const { locale, t } = usePreferences();
  const [sortMode, setSortMode] = useState<SortMode>("status");

  const sorted = useMemo(() => {
    const copy = [...regions];
    const collator = locale === "uk" ? "uk" : "en";
    if (sortMode === "name") {
      copy.sort((a, b) =>
        (locale === "uk" ? a.nameUk : a.nameEn).localeCompare(
          locale === "uk" ? b.nameUk : b.nameEn,
          collator,
        ),
      );
    } else {
      copy.sort((a, b) => {
        const d = statusOrder[a.status] - statusOrder[b.status];
        if (d !== 0) return d;
        return (locale === "uk" ? a.nameUk : a.nameEn).localeCompare(
          locale === "uk" ? b.nameUk : b.nameEn,
          collator,
        );
      });
    }
    return copy;
  }, [regions, sortMode, locale]);

  const activeRows = sorted.filter((r) => r.status === "red" || r.status === "yellow");
  const preRows = sorted.filter((r) => r.status === "partial_red" || r.status === "partial_yellow");
  const clearRows = sorted.filter((r) => r.status === "clear");

  return (
    <div className="glass-panel flex flex-col p-2.5 sm:p-3">
      {/* Filter bar */}
      <div className="mb-3 flex flex-wrap gap-1.5">
        {(["all", "alert", "partial", "clear"] as FilterStatus[]).map((f) => {
          const isActive = filterStatus === f;
          let label = t.showAll;
          let colorClass = "";
          if (f === "alert") { label = t.statActiveLabel; colorClass = "text-[var(--alert-red)] border-[var(--alert-red-border)]"; }
          if (f === "partial") { label = t.statPreLabel; colorClass = "text-[var(--alert-amber)] border-[var(--alert-amber-border)]"; }
          if (f === "clear") { label = t.statClearLabel; colorClass = "text-[var(--safe-green)] border-[var(--safe-green-border)]"; }
          return (
            <button
              key={f}
              type="button"
              onClick={() => onFilterChange?.(f)}
              className={`min-h-[36px] rounded-lg border px-3 py-1.5 font-mono text-[10px] uppercase tracking-widest transition-all duration-300 ${
                isActive
                  ? `border-current ${colorClass || "border-[var(--accent-cyan)] text-[var(--accent-cyan)]"}`
                  : "glass-panel border-transparent text-[var(--text-muted)] hover:border-[var(--glass-border-hover)] hover:text-[var(--text-secondary)]"
              }`}
            >
              {label}
            </button>
          );
        })}
        {/* Sort controls — secondary, right-aligned */}
        <div className="ml-auto flex gap-1.5">
          <button
            type="button"
            onClick={() => setSortMode("status")}
            className={`min-h-[36px] rounded-lg border px-2.5 py-1.5 font-mono text-[10px] uppercase tracking-widest transition-all duration-500 ${
              sortMode === "status"
                ? "border-[var(--accent-cyan)] text-[var(--accent-cyan)]"
                : "glass-panel border-transparent text-[var(--text-muted)] hover:border-[var(--glass-border-hover)] hover:text-[var(--text-secondary)]"
            }`}
          >
            {t.sortByStatus}
          </button>
          <button
            type="button"
            onClick={() => setSortMode("name")}
            className={`min-h-[36px] rounded-lg border px-2.5 py-1.5 font-mono text-[10px] uppercase tracking-widest transition-all duration-500 ${
              sortMode === "name"
                ? "border-[var(--accent-cyan)] text-[var(--accent-cyan)]"
                : "glass-panel border-transparent text-[var(--text-muted)] hover:border-[var(--glass-border-hover)] hover:text-[var(--text-secondary)]"
            }`}
          >
            {t.sortByName}
          </button>
        </div>
      </div>

      <div className="space-y-4">
        {(filterStatus === "all" || filterStatus === "alert") && activeRows.length > 0 ? (
          <section>
            <SectorHeader
              dotClass="bg-[var(--alert-red)] shadow-[0_0_10px_var(--alert-red-glow)]"
              textClass="text-[var(--alert-red)]"
              label={t.sectorActive.replace("{count}", String(activeRows.length))}
            />
            <ul className="grid grid-cols-1 gap-1.5 sm:grid-cols-2 lg:grid-cols-3">
              {activeRows.map((r) => {
                const label = locale === "uk" ? r.nameUk : r.nameEn;
                const threat = formatThreatTypeForDisplay(r.alertType, r.specificThreat, locale);
                return (
                  <li key={r.id}>
                    <Link href={`/region/${r.id}`} className="glass-panel glass-panel--danger block p-2.5 transition-all duration-500 hover:border-[var(--alert-red-border)]">
                      <div className="flex items-start gap-2.5">
                        <IconWarning className="mt-0.5 shrink-0 text-[var(--alert-red)]" />
                        <div className="min-w-0 flex-1">
                          <p className="font-display text-xl leading-none font-normal tracking-wide text-[var(--text-bright)] uppercase">{label}</p>
                          <span className="mt-1.5 inline-block rounded border border-[var(--alert-red-border)] bg-[var(--alert-red-bg)] px-1.5 py-0.5 font-mono text-[9px] uppercase tracking-wider text-[var(--alert-red)]">{threat}</span>
                        </div>
                        {r.alertStartedAt ? (
                          <span className="shrink-0 font-mono text-[10px] uppercase tracking-wider text-[var(--text-secondary)]">
                            {formatDurationSince(r.alertStartedAt, new Date(), locale, t)}
                          </span>
                        ) : null}
                      </div>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </section>
        ) : null}

        {(filterStatus === "all" || filterStatus === "partial") && preRows.length > 0 ? (
          <section>
            <SectorHeader
              dotClass="bg-[var(--alert-amber)] shadow-[0_0_10px_var(--alert-amber-glow)]"
              textClass="text-[var(--alert-amber)]"
              label={t.sectorPre.replace("{count}", String(preRows.length))}
            />
            <ul className="grid grid-cols-1 gap-1.5 sm:grid-cols-2 lg:grid-cols-3">
              {preRows.map((r) => {
                const label = locale === "uk" ? r.nameUk : r.nameEn;
                const threat = formatThreatTypeForDisplay(r.alertType, r.specificThreat, locale);
                return (
                  <li key={r.id}>
                    <Link href={`/region/${r.id}`} className="glass-panel glass-panel--warning block p-2.5 transition-all duration-500">
                      <div className="flex items-start gap-2.5">
                        <IconDroneSmall className="mt-0.5 shrink-0 text-[var(--alert-amber)]" />
                        <div className="min-w-0 flex-1">
                          <p className="font-display text-xl leading-none font-normal tracking-wide text-[var(--text-bright)] uppercase">{label}</p>
                          <p className="mt-1 font-mono text-[9px] uppercase tracking-wider text-[var(--text-muted)]">{statusLabelFromMessages(t, r.status as Parameters<typeof statusLabelFromMessages>[1])} · {threat}</p>
                        </div>
                      </div>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </section>
        ) : null}

        {(filterStatus === "all" || filterStatus === "clear") && clearRows.length > 0 ? (
          <section>
            <SectorHeader
              dotClass="bg-[var(--safe-green)] shadow-[0_0_8px_rgba(34,197,94,0.35)]"
              textClass="text-[var(--safe-green)]"
              label={t.sectorClear.replace("{count}", String(clearRows.length))}
            />
            <ul className="grid grid-cols-3 gap-1.5 sm:grid-cols-4 md:grid-cols-6">
              {clearRows.map((r) => {
                const label = locale === "uk" ? r.nameUk : r.nameEn;
                return (
                  <li key={r.id}>
                    <Link href={`/region/${r.id}`} className="glass-panel glass-panel--safe flex min-h-[44px] items-center gap-1.5 px-2 py-2 transition-all duration-500">
                      <IconCheck className="shrink-0 text-[var(--safe-green)]" />
                      <span className="truncate font-sans text-[11px] font-medium leading-tight text-[var(--text-primary)]">{label}</span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </section>
        ) : null}

        {filterStatus !== "all" && (
          (filterStatus === "alert" && activeRows.length === 0) ||
          (filterStatus === "partial" && preRows.length === 0) ||
          (filterStatus === "clear" && clearRows.length === 0)
        ) ? (
          <p className="py-4 text-center font-mono text-[10px] uppercase tracking-[0.2em] text-[var(--text-muted)]">
            {t.historyEmptyWeek}
          </p>
        ) : null}
      </div>
    </div>
  );
}
