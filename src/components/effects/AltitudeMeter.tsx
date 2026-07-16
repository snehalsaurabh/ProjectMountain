"use client";

import { useEffect, useState } from "react";
import { useScrollNarrativeState } from "@/hooks/useScrollNarrative";
import { ALTITUDE_MARKERS } from "@/lib/animations/altitude";
import { cn } from "@/lib/utils/cn";

type MeterSide = "left" | "right";

function BaseCampIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 16 14"
      className={className}
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M8 0L15.5 13.5H0.5L8 0Z" />
    </svg>
  );
}

/**
 * Single fixed altitude rail for the whole page.
 * - Landing (hero in view): right edge over the photo
 * - All other sections: left gutter (main content is padded so it never sits under the rail)
 * - Gold marker climbs with scroll progress
 */
export function AltitudeMeter() {
  const { progress, altitude } = useScrollNarrativeState();
  const [side, setSide] = useState<MeterSide>("right");

  useEffect(() => {
    const hero = document.getElementById("hero");
    if (!hero) return;

    const syncSide = () => {
      const rect = hero.getBoundingClientRect();
      // Stay on the right while the landing hero still fills most of the viewport
      const onLanding = rect.bottom > window.innerHeight * 0.45;
      setSide(onLanding ? "right" : "left");
    };

    syncSide();
    window.addEventListener("scroll", syncSide, { passive: true });
    window.addEventListener("resize", syncSide);
    return () => {
      window.removeEventListener("scroll", syncSide);
      window.removeEventListener("resize", syncSide);
    };
  }, []);

  useEffect(() => {
    document.documentElement.dataset.altitudeSide = side;
  }, [side]);

  const isRight = side === "right";

  return (
    <>
      <aside
        aria-live="polite"
        aria-label={`Current altitude: ${altitude} meters`}
        className={cn(
          "pointer-events-none fixed top-1/2 z-30 hidden h-[min(62vh,420px)] w-[7.25rem] -translate-y-1/2 md:block",
          isRight ? "right-4 lg:right-8" : "left-3 lg:left-5"
        )}
      >
        <div className="relative h-full">
          {/* Track */}
          <div
            className={cn(
              "absolute top-0 h-full w-px bg-border-light",
              isRight ? "right-3.5" : "left-3.5"
            )}
          />
          {/* Climbed portion */}
          <div
            className={cn(
              "absolute bottom-0 w-px bg-expedition-gold",
              isRight ? "right-3.5" : "left-3.5"
            )}
            style={{ height: `${Math.max(0, Math.min(1, progress)) * 100}%` }}
          />

          {ALTITUDE_MARKERS.map((marker) => {
            const position = 1 - marker.minProgress;
            const isBase = marker.altitude === 0;
            const isSummit = marker.altitude >= 8848;
            const nearCurrent = Math.abs(progress - marker.minProgress) < 0.055;

            return (
              <div
                key={marker.shortLabel}
                className={cn(
                  "absolute flex items-center gap-1.5 transition-opacity duration-150",
                  isRight ? "right-0 flex-row-reverse" : "left-0",
                  nearCurrent && "opacity-0"
                )}
                style={{
                  top: `${position * 100}%`,
                  transform: "translateY(-50%)",
                }}
              >
                {isBase ? (
                  <BaseCampIcon className="h-2.5 w-2.5 text-text-muted" />
                ) : (
                  <span
                    className={cn(
                      "block h-px w-2",
                      progress >= marker.minProgress
                        ? "bg-expedition-gold"
                        : "bg-border-light"
                    )}
                  />
                )}
                <span
                  className={cn(
                    "whitespace-nowrap text-[8px] uppercase tracking-[0.12em] lg:text-[9px]",
                    progress >= marker.minProgress
                      ? "text-slate-charcoal/65"
                      : "text-text-muted",
                    isRight ? "text-right" : "text-left"
                  )}
                >
                  {isBase
                    ? "BASE CAMP 0 M"
                    : isSummit
                      ? "8,848 M"
                      : marker.shortLabel}
                </span>
              </div>
            );
          })}

          {/* Live indicator — climbs from base camp toward summit */}
          <div
            className={cn(
              "absolute flex items-center gap-2",
              isRight ? "right-0 flex-row-reverse" : "left-0"
            )}
            style={{
              top: `${(1 - Math.max(0, Math.min(1, progress))) * 100}%`,
              transform: "translateY(-50%)",
            }}
          >
            <div className="h-2.5 w-2.5 shrink-0 rounded-full bg-expedition-gold shadow-[0_0_10px_rgba(201,162,77,0.55)]" />
            <div
              className={cn(
                "flex flex-col",
                isRight ? "items-end text-right" : "items-start text-left"
              )}
            >
              <span className="font-display text-[13px] leading-none text-expedition-gold lg:text-sm">
                {altitude.toLocaleString()} M
              </span>
              <span className="mt-0.5 text-[7px] uppercase tracking-[0.16em] text-expedition-gold/85">
                Current Altitude
              </span>
            </div>
          </div>
        </div>
      </aside>

      {/* Mobile chip */}
      <div
        aria-live="polite"
        className={cn(
          "fixed bottom-4 left-1/2 z-50 flex -translate-x-1/2 items-center gap-3 rounded-full md:hidden",
          "border border-border-light bg-snow-white/90 px-4 py-2 shadow-sm backdrop-blur-md"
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
