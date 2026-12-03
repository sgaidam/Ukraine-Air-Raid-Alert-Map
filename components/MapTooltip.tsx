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
import { formatThreatTypeForDisplay, formatSecondaryAlertType } from "@/lib/threatType";
import { statusLabelFromMessages } from "@/lib/i18n/messages";

type Props = {
  region: RegionRow;
  x: number;
  y: number;
};

function statusColor(status: RegionRow["status"]): string {
  switch (status) {
    case "red":
      return "var(--alert-red)";
    case "yellow":
      return "var(--alert-amber)";
    case "partial_red":
      return "var(--alert-red)";
    case "partial_yellow":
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

      {region.status !== "clear" && region.alertStartedAt ? (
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
        </>
      ) : null}

      {/* District list for partial states */}
      {(region.status === "partial_red" || region.status === "partial_yellow") &&
      region.affectedDistricts && region.affectedDistricts.length > 0 ? (
        <div style={{ margin: "6px 0 0" }}>
          <p
            style={{
              fontFamily: "var(--font-mono)",
              fontSize: "0.575rem",
              color: "var(--text-muted)",
              textTransform: "uppercase",
              letterSpacing: "0.08em",
              marginBottom: "2px",
            }}
          >
            {t.affectedDistricts}
          </p>
          {region.affectedDistricts.slice(0, 5).map((d) => (
            <p
              key={d}
              style={{
                fontFamily: "var(--font-mono)",
                fontSize: "0.575rem",
                color: "var(--text-secondary)",
                margin: "1px 0",
                lineHeight: 1.4,
              }}
            >
              · {d}
            </p>
          ))}
          {region.affectedDistricts.length > 5 ? (
            <p
              style={{
                fontFamily: "var(--font-mono)",
                fontSize: "0.575rem",
                color: "var(--text-muted)",
                margin: "1px 0",
              }}
            >
              {t.andNMore.replace("{n}", String(region.affectedDistricts.length - 5))}
            </p>
          ) : null}
        </div>
      ) : null}

      {/* Secondary alerts (artillery / urban_fights) — tooltip only */}
      {region.secondaryAlerts && region.secondaryAlerts.length > 0 ? (
        <div
          style={{
            margin: "6px 0 0",
            paddingTop: "5px",
            borderTop: "1px solid rgba(255,255,255,0.07)",
          }}
        >
          <p
            style={{
              fontFamily: "var(--font-mono)",
              fontSize: "0.575rem",
              color: "var(--text-muted)",
              textTransform: "uppercase",
              letterSpacing: "0.08em",
              marginBottom: "2px",
            }}
          >
            {t.alsoLabel}
          </p>
          {region.secondaryAlerts.map((sa, i) => (
            <p
              key={i}
              style={{
                fontFamily: "var(--font-mono)",
                fontSize: "0.575rem",
                color: "var(--text-secondary)",
                margin: "1px 0",
                lineHeight: 1.4,
              }}
            >
              · {formatSecondaryAlertType(sa.alertType, locale)}
              {sa.locationTitleEn ? ` — ${sa.locationTitleEn}` : ""}
            </p>
          ))}
        </div>
      ) : null}
    </div>,
    containerRef.current,
  );
}
