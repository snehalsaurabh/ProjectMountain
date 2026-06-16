"use client";

import { useScrollNarrativeState } from "@/hooks/useScrollNarrative";
import { ALTITUDE_MARKERS } from "@/lib/animations/altitude";
import { cn } from "@/lib/utils/cn";

export function AltitudeMeter() {
  const { progress, altitude } = useScrollNarrativeState();

  return (
    <>
      {/* Desktop — left rail */}
      <aside
        aria-live="polite"
        aria-label={`Current altitude: ${altitude} meters`}
        className="fixed left-4 top-1/2 z-30 hidden -translate-y-1/2 md:block lg:left-8"
      >
        <div className="relative flex h-64 flex-col items-start">
          <div className="absolute bottom-0 left-2 top-0 w-px bg-border-light" />
          <div
            className="absolute bottom-0 left-2 w-px bg-expedition-gold transition-all duration-300"
            style={{ height: `${progress * 100}%` }}
          />

          {ALTITUDE_MARKERS.map((marker) => {
            const position = 1 - marker.minProgress;
            return (
              <div
                key={marker.shortLabel}
                className="absolute left-0 flex items-center gap-2"
                style={{ top: `${position * 100}%`, transform: "translateY(-50%)" }}
              >
                <div
                  className={cn(
                    "h-1.5 w-1.5 rounded-full transition-colors",
                    progress >= marker.minProgress
                      ? "bg-expedition-gold"
                      : "bg-border-light"
                  )}
                />
                <span
                  className={cn(
                    "whitespace-nowrap text-[9px] uppercase tracking-[0.15em]",
                    progress >= marker.minProgress
                      ? "text-expedition-gold"
                      : "text-text-muted"
                  )}
                >
                  {marker.shortLabel === "0M" ? "0M (BASE CAMP)" : marker.shortLabel}
                </span>
              </div>
            );
          })}

          <div
            className="absolute left-0 flex items-center gap-2 transition-all duration-300"
            style={{
              top: `${(1 - progress) * 100}%`,
              transform: "translateY(-50%)",
            }}
          >
            <div className="h-2.5 w-2.5 rounded-full bg-expedition-gold shadow-[0_0_8px_rgba(201,162,77,0.5)]" />
            <div className="flex flex-col">
              <span className="font-display text-sm text-expedition-gold">
                {altitude.toLocaleString()} M
              </span>
              <span className="text-[8px] uppercase tracking-[0.2em] text-text-muted">
                Current Altitude
              </span>
            </div>
          </div>
        </div>
      </aside>

      {/* Mobile — bottom chip */}
      <div
        aria-live="polite"
        className={cn(
          "fixed bottom-4 left-1/2 z-50 flex -translate-x-1/2 items-center gap-3 rounded-full",
          "border border-border-light bg-snow-white/90 px-5 py-2.5 shadow-sm backdrop-blur-md md:hidden"
        )}
      >
        <span className="text-[10px] uppercase tracking-[0.2em] text-text-muted">
          Altitude
        </span>
        <span className="h-3 w-px bg-border-light" />
        <span className="font-display text-sm text-expedition-gold">
          {altitude.toLocaleString()}m
        </span>
      </div>
    </>
  );
}
