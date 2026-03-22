"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { GlobalClock } from "@/components/GlobalClock";
import { LanguageSwitcher } from "@/components/LanguageSwitcher";
import { TimeZoneSelector } from "@/components/TimeZoneSelector";
import { usePreferences } from "@/lib/preferences-context";

function MobileBottomNav() {
  const pathname = usePathname();
  const { t } = usePreferences();
  const [hash, setHash] = useState("");

  useEffect(() => {
    const sync = () => setHash(window.location.hash);
    sync();
    window.addEventListener("hashchange", sync);
    return () => window.removeEventListener("hashchange", sync);
  }, [pathname]);

  const onDashboard = pathname === "/dashboard";
  const mapActive =
    onDashboard &&
    hash !== "#alerts-section" &&
    hash !== "#header-controls";
  const alertsActive = onDashboard && hash === "#alerts-section";
  const settingsActive = hash === "#header-controls";

  const tabClass = (active: boolean) =>
    `flex flex-1 flex-col items-center justify-center gap-0.5 py-2 font-mono text-[9px] uppercase tracking-[0.2em] transition-colors ${
      active
        ? "text-[var(--accent-cyan)] [text-shadow:0_0_12px_var(--accent-cyan-dim)]"
        : "text-[var(--text-muted)]"
    }`;

  return (
    <nav
      className="glass-panel fixed right-0 bottom-0 left-0 z-40 rounded-t-xl border-b-0 pb-[env(safe-area-inset-bottom)] md:hidden"
      aria-label="Mobile navigation"
    >
      <div className="flex h-14">
        <Link href="/dashboard#map-section" className={tabClass(mapActive)} scroll={false}>
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            aria-hidden
          >
            <path d="M3 3h7v7H3V3zM14 3h7v7h-7V3zM14 14h7v7h-7v-7zM3 14h7v7H3v-7z" />
          </svg>
          {t.bottomNavMap}
        </Link>
        <Link
          href="/dashboard#alerts-section"
          className={tabClass(alertsActive)}
          scroll={false}
        >
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            aria-hidden
          >
            <path d="M10.268 21a2 2 0 0 0 3.464 0" />
            <path d="M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326" />
          </svg>
          {t.bottomNavAlerts}
        </Link>
        <a href="#header-controls" className={tabClass(settingsActive)}>
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            aria-hidden
          >
            <path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z" />
            <circle cx="12" cy="12" r="3" />
          </svg>
          {t.bottomNavSettings}
        </a>
      </div>
    </nav>
  );
}

export function AppChrome({ children }: { children: React.ReactNode }) {
  return (
    <>
      <header className="relative z-10 shrink-0 px-4 py-3 sm:px-6">
        <div className="glass-panel mx-auto max-w-7xl px-4 py-3 sm:px-5">
          <GlobalClock />
          <div
            id="header-controls"
            className="mt-3 flex scroll-mt-28 flex-wrap items-center justify-center gap-3 border-t border-[var(--glass-border)] pt-3 sm:justify-between"
          >
            <LanguageSwitcher />
            <TimeZoneSelector />
          </div>
        </div>
      </header>
      <div className="relative z-[1] mx-auto flex min-h-0 w-full max-w-7xl flex-1 flex-col px-4 pb-20 sm:px-5 md:pb-4">
        {children}
      </div>
      <MobileBottomNav />
    </>
  );
}
