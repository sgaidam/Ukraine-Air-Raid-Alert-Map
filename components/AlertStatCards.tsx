"use client";

import type { Messages } from "@/lib/i18n/messages";

type Props = {
  active: number;
  preAlert: number;
  clear: number;
  t: Messages;
  onActiveClick?: () => void;
  onPreAlertClick?: () => void;
  onClearClick?: () => void;
};

function IconRocket({ className }: { className?: string }) {
  return (
    <svg className={className} width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden>
      <path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z" />
      <path d="m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z" />
      <path d="M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0" />
      <path d="M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5" />
    </svg>
  );
}

function IconDrone({ className }: { className?: string }) {
  return (
    <svg className={className} width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden>
      <circle cx="12" cy="12" r="3" />
      <path d="M12 2v3M12 19v3M2 12h3M19 12h3" />
      <path d="m5 5 2 2M17 17l2 2M17 7l2-2M5 19l2-2" />
    </svg>
  );
}

function IconShield({ className }: { className?: string }) {
  return (
    <svg className={className} width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden>
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
      <path d="m9 12 2 2 4-4" />
    </svg>
  );
}

function StatCard({
  icon,
  label,
  value,
  panelClass,
  onClick,
}: {
  icon: React.ReactNode;
  label: string;
  value: number;
  panelClass: string;
  onClick?: () => void;
}) {
  const Tag = onClick ? "button" : "div";
  return (
    <Tag
      type={onClick ? "button" : undefined}
      onClick={onClick}
      className={`glass-panel ${panelClass} flex min-h-[44px] w-full items-center gap-2.5 px-3 py-2.5 text-left sm:gap-3 sm:px-4 ${onClick ? "cursor-pointer transition-transform duration-150 hover:scale-[1.02] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-cyan)]" : ""}`}
    >
      {icon}
      <div className="min-w-0">
        <p className="font-mono text-[9px] font-medium uppercase tracking-[0.15em]" style={{ color: "inherit" }}>
          {label}
        </p>
        <p className="font-display text-3xl leading-none tracking-wide text-[var(--text-bright)] sm:text-4xl">
          {value}
        </p>
      </div>
    </Tag>
  );
}

export function AlertStatCards({ active, preAlert, clear, t, onActiveClick, onPreAlertClick, onClearClick }: Props) {
  return (
    <div className="grid grid-cols-1 gap-2 sm:grid-cols-3 sm:gap-3">
      <StatCard
        icon={<IconRocket className="shrink-0 text-[var(--alert-red)]" />}
        label={t.statActiveLabel}
        value={active}
        panelClass="glass-panel--danger text-[var(--alert-red)]"
        onClick={onActiveClick}
      />
      <StatCard
        icon={<IconDrone className="shrink-0 text-[var(--alert-amber)]" />}
        label={t.statPreLabel}
        value={preAlert}
        panelClass="glass-panel--warning text-[var(--alert-amber)]"
        onClick={onPreAlertClick}
      />
      <StatCard
        icon={<IconShield className="shrink-0 text-[var(--safe-green)]" />}
        label={t.statClearLabel}
        value={clear}
        panelClass="glass-panel--safe text-[var(--safe-green)]"
        onClick={onClearClick}
      />
    </div>
  );
}
