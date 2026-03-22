"use client";

import type { RegionRow } from "@/lib/types";
import { usePreferences } from "@/lib/preferences-context";

type Props = {
  viewBox: string;
  regions: RegionRow[];
  onHover: (
    region: RegionRow | null,
    coords?: { x: number; y: number },
  ) => void;
  onRegionClick?: (regionId: string) => void;
  activeRegionId?: string | null;
};

function regionShapeClass(status: RegionRow["status"]): string {
  switch (status) {
    case "active":
      return "map-region map-region--active";
    case "pre_alert":
      return "map-region map-region--pre";
    default:
      return "map-region map-region--clear";
  }
}

export function UkraineMap({ viewBox, regions, onHover, onRegionClick, activeRegionId }: Props) {
  const { t } = usePreferences();

  return (
    <svg
      viewBox={viewBox}
      className="relative z-[1] h-full w-full touch-manipulation select-none"
      preserveAspectRatio="xMidYMid meet"
      xmlns="http://www.w3.org/2000/svg"
      aria-label={t.mapAriaLabel}
      onTouchEnd={() => onHover(null)}
    >
      {regions.map((region) => (
        <path
          key={region.id}
          id={region.id}
          d={region.path}
          role="link"
          tabIndex={0}
          className={`cursor-pointer ${regionShapeClass(region.status)}`}
          onMouseEnter={(e) => {
            onHover(region, { x: e.clientX, y: e.clientY });
          }}
          onMouseMove={(e) => {
            onHover(region, { x: e.clientX, y: e.clientY });
          }}
          onMouseLeave={() => {
            onHover(null);
          }}
          onFocus={(e) => {
            onHover(region, {
              x: e.currentTarget.getBoundingClientRect().left,
              y: e.currentTarget.getBoundingClientRect().top,
            });
          }}
          onBlur={() => onHover(null)}
          onTouchEnd={(e) => {
            e.preventDefault();
            e.stopPropagation();
            const touch = e.changedTouches[0];
            if (!touch) return;
            if (activeRegionId === region.id) {
              onRegionClick?.(region.id);
            } else {
              onHover(region, { x: touch.clientX, y: touch.clientY });
            }
          }}
          onClick={() => onRegionClick?.(region.id)}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              onRegionClick?.(region.id);
            }
          }}
        />
      ))}
    </svg>
  );
}
