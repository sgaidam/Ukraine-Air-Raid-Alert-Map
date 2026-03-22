"use client";

import type { AppLocale } from "@/lib/i18n/messages";
import { usePreferences } from "@/lib/preferences-context";

export function LanguageSwitcher() {
  const { locale, setLocale } = usePreferences();

  const btn = (l: AppLocale, short: string) => (
    <button
      key={l}
      type="button"
      onClick={() => setLocale(l)}
      className={`rounded-md border px-3 py-1.5 font-mono text-xs font-medium uppercase tracking-widest transition-all duration-500 ${
        locale === l
          ? "border-[var(--accent-cyan)] text-[var(--accent-cyan)]"
          : "border-transparent text-[var(--text-muted)] hover:text-[var(--text-secondary)]"
      }`}
    >
      {short}
    </button>
  );

  return (
    <div className="flex flex-wrap items-center gap-2">
      <div className="glass-panel flex rounded-lg p-0.5">
        {btn("en", "EN")}
        {btn("uk", "UA")}
      </div>
    </div>
  );
}
