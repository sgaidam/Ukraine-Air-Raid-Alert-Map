"use client";

import { useRouter } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import type { RegionRow, AlertSnapshot } from "@/lib/types";
import type { FilterStatus } from "@/lib/types";
import { summarizeAlerts } from "@/lib/alertSummary";
import { usePreferences } from "@/lib/preferences-context";
import { AlertStatCards } from "@/components/AlertStatCards";
import { MapTicker } from "@/components/MapTicker";
import { UkraineMap } from "@/components/UkraineMap";
import { RegionList } from "@/components/RegionList";
import { MapTooltip } from "@/components/MapTooltip";

const POLL_INTERVAL_MS = 30_000;

type Props = {
  viewBox: string;
  initialRegions: RegionRow[];
  initialDataOk: boolean;
};

function ScrollHint({ onClick }: { onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label="Scroll to alerts"
      className="mx-auto flex shrink-0 flex-col items-center gap-1 pb-1 pt-0.5 transition-opacity duration-300 hover:opacity-60 active:opacity-40"
    >
      <span
        className="font-mono text-[8px] uppercase tracking-[0.3em]"
        style={{ color: "var(--text-muted)" }}
      >
        alerts
      </span>
      <svg
        className="animate-bounce"
        style={{ color: "var(--text-muted)" }}
        width="18"
        height="18"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        aria-hidden
      >
        <path d="m6 9 6 6 6-6" />
      </svg>
    </button>
  );
}

function ApiErrorBanner({ message }: { message: string }) {
  return (
    <div
      className="shrink-0 rounded-lg border px-3 py-2 font-mono text-[9px] uppercase tracking-[0.18em]"
      style={{
        borderColor: "var(--alert-amber-border)",
        background: "var(--alert-amber-bg)",
        color: "var(--alert-amber)",
      }}
    >
      ⚠ {message}
    </div>
  );
}

export function MapDashboard({ viewBox, initialRegions, initialDataOk }: Props) {
  const router = useRouter();
  const { t } = usePreferences();
  const [regions, setRegions] = useState<RegionRow[]>(initialRegions);
  const [apiError, setApiError] = useState(!initialDataOk);
  const [hovered, setHovered] = useState<{
    region: RegionRow;
    x: number;
    y: number;
  } | null>(null);
  const [filterStatus, setFilterStatus] = useState<FilterStatus>("all");

  // Keep a ref to latest regions so the polling closure can merge correctly
  // without depending on the state variable (avoids stale closure).
  const regionsRef = useRef(initialRegions);
  useEffect(() => {
    regionsRef.current = regions;
  }, [regions]);

  // Client-side polling — merges snapshot data onto existing RegionRow array
  // so SVG path data (from SSR) is never lost.
  useEffect(() => {
    let cancelled = false;

    async function poll() {
      try {
        const res = await fetch("/api/alerts");
        if (!res.ok) {
          if (!cancelled) setApiError(true);
          return;
        }
        const snapshots: AlertSnapshot[] = await res.json();
        if (cancelled) return;

        const snapshotMap = new Map(snapshots.map((s) => [s.svgId, s]));
        setRegions((prev) =>
          prev.map((r) => {
            const snap = snapshotMap.get(r.id);
            return {
              ...r,
              status: snap?.status ?? "clear",
              alertType: snap?.alertType ?? null,
              alertStartedAt: snap?.alertStartedAt ?? null,
              affectedDistricts: snap?.affectedDistricts ?? [],
              secondaryAlerts: snap?.secondaryAlerts ?? [],
              specificThreat: null,
            };
          }),
        );
        setApiError(false);
      } catch {
        if (!cancelled) setApiError(true);
      }
    }

    // First poll immediately, then on interval
    poll();
    const id = setInterval(poll, POLL_INTERVAL_MS);
    return () => {
      cancelled = true;
      clearInterval(id);
    };
  }, []);

  const onHover = useCallback(
    (region: RegionRow | null, coords?: { x: number; y: number }) => {
      if (!region || !coords) {
        setHovered(null);
        return;
      }
      setHovered({ region, x: coords.x, y: coords.y });
    },
    [],
  );

  const onRegionClick = useCallback(
    (id: string) => {
      router.push(`/region/${id}`);
    },
    [router],
  );

  const scrollToAlerts = useCallback((filter?: FilterStatus) => {
    if (filter) setFilterStatus(filter);
    requestAnimationFrame(() => {
      document
        .getElementById("alerts-section")
        ?.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  }, []);

  const { active, preAlert, clear } = summarizeAlerts(regions);

  return (
    <>
      {/* Tooltip portal — fully outside layout tree */}
      {hovered ? (
        <MapTooltip region={hovered.region} x={hovered.x} y={hovered.y} />
      ) : null}

      {/* Flex-col flex-1 so Section 1 fills viewport minus header */}
      <div className="flex min-h-0 flex-1 flex-col">

        {/* ── SECTION 1: fills available viewport height ── */}
        <div
          className="flex min-h-0 flex-1 flex-col gap-2"
          onTouchEnd={() => setHovered(null)}
        >
          {/* API error banner — only shown when polling fails */}
          {apiError ? <ApiErrorBanner message={t.apiError} /> : null}

          {/* Map hint */}
          <p className="shrink-0 font-mono text-[9px] uppercase tracking-[0.2em] text-[var(--text-muted)]">
            {t.mapHint}
          </p>

          {/* Map — flex-1 so it fills remaining Section 1 space */}
          <section
            id="map-section"
            className="map-container glass-panel relative min-h-0 flex-1 scroll-mt-28 overflow-hidden p-2 sm:p-3 md:scroll-mt-32"
          >
            <div
              className="map-dot-grid pointer-events-none absolute inset-0 rounded-lg"
              aria-hidden
            />
            <UkraineMap
              viewBox={viewBox}
              regions={regions}
              onHover={onHover}
              onRegionClick={onRegionClick}
              activeRegionId={hovered?.region.id ?? null}
            />
            {apiError ? (
              <div
                className="pointer-events-none absolute inset-0 flex items-center justify-center rounded-lg"
                style={{ background: "rgba(6, 9, 15, 0.72)", backdropFilter: "blur(2px)" }}
                aria-live="polite"
              >
                <p
                  className="rounded-lg border px-5 py-3 text-center font-mono text-xs uppercase tracking-widest"
                  style={{
                    borderColor: "var(--alert-amber-border)",
                    background: "var(--alert-amber-bg)",
                    color: "var(--alert-amber)",
                  }}
                >
                  ⚠ {t.apiUnavailable}
                </p>
              </div>
            ) : null}
          </section>

          {/* Stat cards — clickable: scroll to Section 2 + set filter */}
          <div className="shrink-0">
            <AlertStatCards
              active={active}
              preAlert={preAlert}
              clear={clear}
              t={t}
              onActiveClick={() => scrollToAlerts("alert")}
              onPreAlertClick={() => scrollToAlerts("partial")}
              onClearClick={() => scrollToAlerts("clear")}
            />
          </div>

          {/* Scroll hint arrow */}
          <ScrollHint onClick={() => scrollToAlerts()} />
        </div>

        {/* ── TICKER: between the two sections ── */}
        <div className="shrink-0 py-2">
          <MapTicker regions={regions} />
        </div>

        {/* ── SECTION 2: region list (reached by scrolling) ── */}
        <section
          id="alerts-section"
          className="scroll-mt-4 pb-4"
        >
          <RegionList
            regions={regions}
            filterStatus={filterStatus}
            onFilterChange={setFilterStatus}
          />
        </section>
      </div>
    </>
  );
}
