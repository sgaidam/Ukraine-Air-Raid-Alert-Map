"use client";

import { usePathname } from "next/navigation";
import { AppChrome } from "@/components/AppChrome";
import { PreferencesProvider } from "@/lib/preferences-context";

function ConditionalChrome({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  if (pathname === "/") return <>{children}</>;
  return <AppChrome>{children}</AppChrome>;
}

export function ClientRoot({ children }: { children: React.ReactNode }) {
  return (
    <PreferencesProvider>
      <ConditionalChrome>{children}</ConditionalChrome>
    </PreferencesProvider>
  );
}
