"use client";

import Link from "next/link";
import { usePreferences } from "@/lib/preferences-context";
import { useTimeTick } from "@/lib/useTimeTick";
import { statusLabelFromMessages } from "@/lib/i18n/messages";
import {
  formatDateTimeInZone,
  formatDurationSince,
} from "@/lib/datetimeFormat";
import { formatThreatTypeForDisplay } from "@/lib/threatType";
import type { RegionRow } from "@/lib/types";
import { RegionMiniMap } from "@/components/RegionMiniMap";
import { RegionWeeklyHistory } from "@/components/RegionWeeklyHistory";

type Props = {
  region: RegionRow;
  viewBox: string;
  allRegions: RegionRow[];
};

function statusBadgeClass(status: RegionRow["status"]): string {
  const base =
    "glass-panel mt-4 inline-block rounded-full border px-4 py-2 font-mono text-sm font-medium uppercase tracking-widest ";
  switch (status) {
    case "active":
      return `${base} glass-panel--danger text-[var(--alert-red)]`;
    case "pre_alert":
      return `${base} glass-panel--warning text-[var(--alert-amber)]`;
    default:
      return `${base} glass-panel--safe text-[var(--safe-green)]`;
  }
}

export function RegionDetailClient({
  region,
  viewBox,
  allRegions,
}: Props) {
  const { locale, timeZoneIana, t } = usePreferences();
  useTimeTick(1000);

  const name = locale === "uk" ? region.nameUk : region.nameEn;

  return (
    <div className="flex min-h-0 flex-1 flex-col py-6 sm:py-8">
      <Link
        href="/"
        className="glass-panel mb-6 inline-flex w-fit items-center gap-2 px-4 py-2 font-mono text-xs uppercase tracking-widest text-[var(--text-secondary)] transition-all duration-500 hover:border-[var(--glass-border-hover)] hover:text-[var(--text-bright)]"
      >
        <span aria-hidden>←</span>
        {t.backToMap}
      </Link>

      <div className="glass-panel flex flex-col gap-8 p-4 sm:p-8 lg:flex-row lg:gap-10">
        <div className="min-w-0 flex-1">
          <h1 className="font-display text-5xl font-normal tracking-wide text-[var(--text-bright)] uppercase sm:text-6xl md:text-7xl">
            {name}
          </h1>
          <p className="mt-2 font-mono text-[10px] uppercase tracking-[0.25em] text-[var(--text-muted)]">
            {t.currentStatus}
          </p>
          <span className={statusBadgeClass(region.status)}>
            {statusLabelFromMessages(t, region.status)}
          </span>
          {region.status === "active" && region.alertStartedAt ? (
            <p className="mt-4 font-mono text-2xl font-medium tracking-tight text-[var(--text-bright)] sm:text-3xl">
              <span className="text-sm text-[var(--text-muted)]">
                {t.activeDurationLabel}
              </span>
              <br />
              {formatDurationSince(
                region.alertStartedAt,
                new Date(),
                locale,
                t,
              )}
            </p>
          ) : null}
          {region.status === "active" ? (
            <p className="mt-3 font-sans text-sm text-[var(--text-secondary)]">
              <span className="font-mono text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
                {t.typeLabel}
              </span>{" "}
              {formatThreatTypeForDisplay(
                region.alertType,
                region.specificThreat,
                locale,
              )}
            </p>
          ) : null}
          {region.status === "pre_alert" ? (
            <p className="mt-3 font-sans text-sm text-[var(--text-secondary)]">
              <span className="font-mono text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
                {t.probableTypeLabel}
              </span>{" "}
              {formatThreatTypeForDisplay(
                region.alertType,
                region.specificThreat,
                locale,
              )}
            </p>
          ) : null}
          {region.status === "active" && region.alertStartedAt ? (
            <p className="mt-2 font-mono text-xs text-[var(--text-muted)]">
              {t.alertStartLabel}{" "}
              {formatDateTimeInZone(
                region.alertStartedAt,
                timeZoneIana,
                locale,
              )}
            </p>
          ) : null}

          <RegionWeeklyHistory
            key={`${region.id}-${timeZoneIana}`}
            regionId={region.id}
            timeZoneIana={timeZoneIana}
            locale={locale}
            t={t}
          />
        </div>

        <aside className="shrink-0 lg:sticky lg:top-28 lg:self-start">
          <RegionMiniMap
            viewBox={viewBox}
            regions={allRegions}
            highlightId={region.id}
          />
        </aside>
      </div>
    </div>
  );
}
