"use client";

import { useEffect, useState } from "react";
import { usePreferences } from "@/lib/preferences-context";
import { formatClockNow } from "@/lib/datetimeFormat";

export function GlobalClock() {
  const { locale, timeZoneIana } = usePreferences();
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    const id = window.setInterval(() => setNow(new Date()), 1000);
    return () => window.clearInterval(id);
  }, []);

  return (
    <div className="text-center">
      <p
        className="font-mono text-xl font-medium tracking-tight text-[var(--accent-cyan)] sm:text-2xl md:text-3xl [text-shadow:0_0_24px_var(--accent-cyan-dim)]"
        suppressHydrationWarning
      >
        {formatClockNow(now, timeZoneIana, locale)}
      </p>
    </div>
  );
}
