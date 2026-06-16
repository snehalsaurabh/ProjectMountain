"use client";

import { useScrollNarrativeState } from "@/hooks/useScrollNarrative";
import { cn } from "@/lib/utils/cn";

export function AltitudeMeter() {
  const { progress, altitude, camp } = useScrollNarrativeState();

  return (
    <>
      {/* Desktop — right rail */}
      <aside
        aria-live="polite"
        aria-label={`Current altitude: ${altitude} meters, ${camp}`}
        className="fixed right-6 top-1/2 z-50 hidden -translate-y-1/2 flex-col items-center gap-4 md:flex lg:right-10"
      >
        <div className="flex flex-col items-center gap-1">
          <span className="text-[10px] uppercase tracking-[0.3em] text-snow-muted">
            Altitude
          </span>
          <span className="font-display text-2xl text-summit-gold">
            {altitude.toLocaleString()}
            <span className="text-sm text-summit-gold-light">m</span>
          </span>
        </div>

        <div className="relative h-48 w-px bg-snow/10">
          <div
            className="absolute bottom-0 left-0 w-full bg-gradient-to-t from-summit-gold to-summit-gold/30 transition-all duration-300"
            style={{ height: `${progress * 100}%` }}
          />
          <div
            className="absolute left-1/2 h-2 w-2 -translate-x-1/2 rounded-full bg-summit-gold shadow-[0_0_12px_rgba(212,168,83,0.6)] transition-all duration-300"
            style={{ bottom: `calc(${progress * 100}% - 4px)` }}
          />
        </div>

        <span className="text-[10px] uppercase tracking-[0.2em] text-snow-muted">
          {camp}
        </span>
      </aside>

      {/* Mobile — bottom chip */}
      <div
        aria-live="polite"
        className={cn(
          "fixed bottom-4 left-1/2 z-50 flex -translate-x-1/2 items-center gap-4 rounded-full",
          "border border-snow/10 bg-mountain-900/80 px-5 py-2.5 backdrop-blur-md md:hidden"
        )}
      >
        <span className="text-[10px] uppercase tracking-[0.2em] text-snow-muted">
          {camp}
        </span>
        <span className="h-3 w-px bg-snow/20" />
        <span className="font-display text-sm text-summit-gold">
          {altitude.toLocaleString()}m
        </span>
      </div>
    </>
  );
}
