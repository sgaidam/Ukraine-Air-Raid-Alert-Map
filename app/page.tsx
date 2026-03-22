"use client";

import dynamic from "next/dynamic";
import { LanguageSwitcher } from "@/components/LanguageSwitcher";
import { GetStartedButton } from "@/components/ui/get-started-button";
import { usePreferences } from "@/lib/preferences-context";

const RotatingEarth = dynamic(
  () => import("@/components/ui/wireframe-dotted-globe"),
  { ssr: false },
);

export default function LandingPage() {
  const { t } = usePreferences();

  return (
    <div
      className="relative flex min-h-dvh flex-col overflow-hidden"
      style={{ backgroundColor: "#06090F" }}
    >
      {/* Globe — full-screen background layer */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 flex items-center justify-center"
        style={{ zIndex: 0 }}
      >
        <RotatingEarth width={900} height={900} />
      </div>

      {/* Radial vignette to blend globe edges into the background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          zIndex: 1,
          background:
            "radial-gradient(ellipse 70% 70% at 50% 50%, transparent 30%, #06090F 75%)",
        }}
      />

      {/* Top-right: language switcher */}
      <div className="relative z-20 flex justify-end px-6 pt-6">
        <LanguageSwitcher />
      </div>

      {/* Centered content */}
      <div className="relative z-20 flex flex-1 flex-col items-center justify-center px-6 pb-16 text-center">
        {/* Eyebrow */}
        <p
          className="mb-4 font-mono text-xs uppercase tracking-[0.35em]"
          style={{ color: "var(--accent-cyan)" }}
        >
          Ukraine · Live
        </p>

        {/* Main title */}
        <h1
          className="font-display leading-none tracking-wide"
          style={{
            fontFamily: "var(--font-bebas), 'Bebas Neue', cursive",
            fontSize: "clamp(2.8rem, 10vw, 9rem)",
            color: "var(--text-bright)",
            textShadow:
              "0 0 60px rgba(6,182,212,0.15), 0 2px 40px rgba(0,0,0,0.8)",
          }}
        >
          {t.landingTitle}
        </h1>

        {/* Subtitle */}
        <p
          className="mt-5 max-w-xl font-sans text-base leading-relaxed sm:text-lg"
          style={{ color: "var(--text-secondary)" }}
        >
          {t.landingSubtitle}
        </p>

        {/* CTA */}
        <div className="mt-10">
          <GetStartedButton label={t.viewLiveMap} href="/dashboard" />
        </div>
      </div>

      {/* Bottom drag hint */}
      <div
        className="relative z-20 pb-8 text-center font-mono text-[10px] uppercase tracking-[0.25em]"
        style={{ color: "var(--text-muted)" }}
      >
        Drag globe · Scroll to zoom
      </div>
    </div>
  );
}
