"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import type { AppLocale } from "@/lib/i18n/messages";
import { messages } from "@/lib/i18n/messages";
import {
  STORAGE_LOCALE_KEY,
  STORAGE_TIMEZONE_KEY,
  TIMEZONE_BY_ID,
  type TimeZoneId,
} from "@/lib/timezones";

type PreferencesContextValue = {
  locale: AppLocale;
  setLocale: (l: AppLocale) => void;
  timeZoneId: TimeZoneId;
  setTimeZoneId: (id: TimeZoneId) => void;
  /** Resolved IANA zone for Intl / date-fns. */
  timeZoneIana: string;
  t: (typeof messages)["uk"];
};

const PreferencesContext = createContext<PreferencesContextValue | null>(null);

function readStoredLocale(): AppLocale {
  if (typeof window === "undefined") return "uk";
  const v = window.localStorage.getItem(STORAGE_LOCALE_KEY);
  return v === "en" ? "en" : "uk";
}

function readStoredTimeZoneId(): TimeZoneId {
  if (typeof window === "undefined") return "EET";
  const v = window.localStorage.getItem(STORAGE_TIMEZONE_KEY);
  if (v && v in TIMEZONE_BY_ID) return v as TimeZoneId;
  return "EET";
}

export function PreferencesProvider({ children }: { children: React.ReactNode }) {
  const [locale, setLocaleState] = useState<AppLocale>("uk");
  const [timeZoneId, setTimeZoneIdState] = useState<TimeZoneId>("EET");
  const [hydrated, setHydrated] = useState(false);

  /* eslint-disable react-hooks/set-state-in-effect -- apply persisted locale/TZ after SSR (localStorage). */
  useEffect(() => {
    setLocaleState(readStoredLocale());
    setTimeZoneIdState(readStoredTimeZoneId());
    setHydrated(true);
  }, []);
  /* eslint-enable react-hooks/set-state-in-effect */

  const setLocale = useCallback((l: AppLocale) => {
    setLocaleState(l);
    window.localStorage.setItem(STORAGE_LOCALE_KEY, l);
    document.documentElement.lang = l;
  }, []);

  const setTimeZoneId = useCallback((id: TimeZoneId) => {
    setTimeZoneIdState(id);
    window.localStorage.setItem(STORAGE_TIMEZONE_KEY, id);
  }, []);

  useEffect(() => {
    if (hydrated) {
      document.documentElement.lang = locale;
    }
  }, [locale, hydrated]);

  const value = useMemo<PreferencesContextValue>(() => {
    const timeZoneIana = TIMEZONE_BY_ID[timeZoneId].iana;
    return {
      locale,
      setLocale,
      timeZoneId,
      setTimeZoneId,
      timeZoneIana,
      t: messages[locale],
    };
  }, [locale, setLocale, timeZoneId, setTimeZoneId]);

  return (
    <PreferencesContext.Provider value={value}>
      {children}
    </PreferencesContext.Provider>
  );
}

export function usePreferences(): PreferencesContextValue {
  const ctx = useContext(PreferencesContext);
  if (!ctx) {
    throw new Error("usePreferences must be used within PreferencesProvider");
  }
  return ctx;
}
