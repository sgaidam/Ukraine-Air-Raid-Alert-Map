"use client";

import type { RegionRow } from "@/lib/types";
import { usePreferences } from "@/lib/preferences-context";

type Props = {
  viewBox: string;
  regions: RegionRow[];
  highlightId: string;
};

function thumbHiClass(status: RegionRow["status"]): string {
  switch (status) {
    case "red":
      return "map-thumb-hi--active";
    case "yellow":
      return "map-thumb-hi--pre";
    case "partial_red":
      return "map-thumb-hi--active";
    case "partial_yellow":
      return "map-thumb-hi--pre";
    default:
      return "map-thumb-hi--clear";
  }
}

export function RegionMiniMap({ viewBox, regions, highlightId }: Props) {
  const { t, locale } = usePreferences();
  const others = regions.filter((r) => r.id !== highlightId);
  const hi = regions.find((r) => r.id === highlightId);
  const title =
    hi && (locale === "uk" ? hi.nameUk : hi.nameEn);

  return (
    <div className="glass-panel p-3">
      {title ? (
        <p className="mb-2 text-center font-mono text-[10px] uppercase tracking-widest text-[var(--text-muted)]">
          {title}
        </p>
      ) : null}
      <svg
        viewBox={viewBox}
        className="mx-auto h-auto w-full max-w-[220px]"
        xmlns="http://www.w3.org/2000/svg"
        aria-label={t.mapAriaLabel}
      >
        {others.map((r) => (
          <path key={r.id} d={r.path} className="map-thumb-dim" />
        ))}
        {hi ? (
          <path d={hi.path} className={thumbHiClass(hi.status)} />
        ) : null}
      </svg>
    </div>
  );
}
