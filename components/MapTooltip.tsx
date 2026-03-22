"use client";

import { useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import type { RegionRow } from "@/lib/types";
import { useTimeTick } from "@/lib/useTimeTick";
import { usePreferences } from "@/lib/preferences-context";
import {
  formatDateTimeInZone,
  formatDurationSince,
} from "@/lib/datetimeFormat";
import { formatThreatTypeForDisplay } from "@/lib/threatType";
import { statusLabelFromMessages } from "@/lib/i18n/messages";

type Props = {
  region: RegionRow;
  x: number;
  y: number;
};

function statusColor(status: RegionRow["status"]): string {
  switch (status) {
    case "active":
      return "var(--alert-red)";
    case "pre_alert":
      return "var(--alert-amber)";
    default:
      return "var(--safe-green)";
  }
}

/**
 * Tooltip rendered into a dedicated <div> appended to document.body via
 * createPortal. The portal container is created once on mount and removed on
 * unmount, so it is never part of the map section's DOM subtree and can never
 * cause a layout reflow there.
 */
export function MapTooltip({ region, x, y }: Props) {
  useTimeTick(30000);
  const { locale, timeZoneIana, t } = usePreferences();

  // Stable portal container — created once, lives as long as this component
  const containerRef = useRef<HTMLDivElement | null>(null);
  if (!containerRef.current && typeof document !== "undefined") {
    containerRef.current = document.createElement("div");
  }

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    document.body.appendChild(el);
    return () => {
      document.body.removeChild(el);
    };
  }, []);

  if (!containerRef.current) return null;

  // Clamp position so the tooltip stays inside the viewport
  const offsetX = 15;
  const offsetY = 15;
  const tooltipW = 268;
  const tooltipH = 180;
  const vw = typeof window !== "undefined" ? window.innerWidth : 1200;
  const vh = typeof window !== "undefined" ? window.innerHeight : 800;
  const left = Math.min(Math.max(x + offsetX, 8), vw - tooltipW - 8);
  const top = Math.min(Math.max(y + offsetY, 8), vh - tooltipH - 8);

  const name = locale === "uk" ? region.nameUk : region.nameEn;
  const statusText = statusLabelFromMessages(t, region.status);
  const threat = formatThreatTypeForDisplay(
    region.alertType,
    region.specificThreat,
    locale,
  );

  return createPortal(
    <div
      role="tooltip"
      style={{
        position: "fixed",
        left,
        top,
        zIndex: 9999,
        pointerEvents: "none",
        width: tooltipW,
        // glass-panel styles inline so they're guaranteed even at body level
        background: "rgba(15, 20, 32, 0.85)",
        backdropFilter: "blur(16px)",
        WebkitBackdropFilter: "blur(16px)",
        border: "1px solid rgba(255,255,255,0.10)",
        borderRadius: "10px",
        boxShadow: "0 8px 32px rgba(0,0,0,0.55)",
        padding: "10px 14px",
      }}
    >
      <p
        style={{
          margin: 0,
          fontFamily: "var(--font-sans)",
          fontSize: "0.875rem",
          fontWeight: 600,
          color: "var(--text-bright)",
        }}
      >
        {name}
      </p>

      <p
        style={{
          margin: "6px 0 0",
          fontFamily: "var(--font-mono)",
          fontSize: "0.7rem",
          fontWeight: 500,
          textTransform: "uppercase",
          letterSpacing: "0.08em",
          color: statusColor(region.status),
        }}
      >
        {statusText}
      </p>

      {region.status === "active" && region.alertStartedAt ? (
        <>
          <p
            style={{
              margin: "6px 0 0",
              fontFamily: "var(--font-mono)",
              fontSize: "0.625rem",
              color: "var(--text-secondary)",
              lineHeight: 1.6,
            }}
          >
            {t.alertStartLabel}{" "}
            {formatDateTimeInZone(region.alertStartedAt, timeZoneIana, locale)}
          </p>
          <p
            style={{
              margin: "2px 0 0",
              fontFamily: "var(--font-mono)",
              fontSize: "0.625rem",
              color: "var(--text-secondary)",
            }}
          >
            {t.ongoingLabel}{" "}
            {formatDurationSince(region.alertStartedAt, new Date(), locale, t)}
          </p>
          <p
            style={{
              margin: "6px 0 0",
              fontFamily: "var(--font-mono)",
              fontSize: "0.625rem",
              color: "var(--text-muted)",
            }}
          >
            {t.typeLabel} {threat}
          </p>
        </>
      ) : null}

      {region.status === "pre_alert" ? (
        <p
          style={{
            margin: "6px 0 0",
            fontFamily: "var(--font-mono)",
            fontSize: "0.625rem",
            color: "var(--text-muted)",
          }}
        >
          {t.probableTypeLabel} {threat}
        </p>
      ) : null}
    </div>,
    containerRef.current,
  );
}
