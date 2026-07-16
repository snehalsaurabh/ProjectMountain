export interface AltitudeMarker {
  label: string;
  shortLabel: string;
  minProgress: number;
  altitude: number;
}

/** Visual rail markers aligned to the design system (landing + inner pages). */
export const ALTITUDE_MARKERS: AltitudeMarker[] = [
  { label: "Base Camp", shortLabel: "0 M", minProgress: 0, altitude: 0 },
  { label: "1,000M", shortLabel: "1,000 M", minProgress: 0.12, altitude: 1000 },
  { label: "3,000M", shortLabel: "3,000 M", minProgress: 0.34, altitude: 3000 },
  { label: "7,000M", shortLabel: "7,000 M", minProgress: 0.79, altitude: 7000 },
  { label: "Summit", shortLabel: "SUMMIT", minProgress: 1, altitude: 8848 },
];

export const CAMP_STAGES = ALTITUDE_MARKERS;

const MAX_ALTITUDE = 8848;

export function getScrollProgress(): number {
  if (typeof window === "undefined") return 0;

  const scrollHeight =
    document.documentElement.scrollHeight - window.innerHeight;
  if (scrollHeight <= 0) return 0;

  return Math.min(1, Math.max(0, window.scrollY / scrollHeight));
}

export function progressToAltitude(progress: number): number {
  return Math.round(progress * MAX_ALTITUDE);
}

export function progressToCamp(progress: number): string {
  let current = ALTITUDE_MARKERS[0].label;

  for (const stage of ALTITUDE_MARKERS) {
    if (progress >= stage.minProgress) {
      current = stage.label;
    }
  }

  return current;
}

export function progressToAtmosphere(progress: number): void {
  if (typeof document === "undefined") return;

  const root = document.documentElement;
  root.style.setProperty("--scroll-phase", String(progress));

  const sky1 = lerpColor("#faf8f5", "#f8f0e4", progress);
  const sky2 = lerpColor("#f5f0e8", "#f0e4d4", progress * 0.8);
  const sky3 = lerpColor("#ede6da", "#e8d4b8", progress);
  const glow = progress > 0.7 ? (progress - 0.7) * 3.33 : 0;

  root.style.setProperty("--sky-color-1", sky1);
  root.style.setProperty("--sky-color-2", sky2);
  root.style.setProperty("--sky-color-3", sky3);
  root.style.setProperty(
    "--atmosphere-glow",
    `rgba(201, 162, 77, ${glow * 0.15})`
  );
}

function lerpColor(from: string, to: string, t: number): string {
  const f = hexToRgb(from);
  const tRgb = hexToRgb(to);
  const clamped = Math.min(1, Math.max(0, t));

  const r = Math.round(f.r + (tRgb.r - f.r) * clamped);
  const g = Math.round(f.g + (tRgb.g - f.g) * clamped);
  const b = Math.round(f.b + (tRgb.b - f.b) * clamped);

  return `rgb(${r}, ${g}, ${b})`;
}

function hexToRgb(hex: string): { r: number; g: number; b: number } {
  const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
  return result
    ? {
        r: parseInt(result[1], 16),
        g: parseInt(result[2], 16),
        b: parseInt(result[3], 16),
      }
    : { r: 0, g: 0, b: 0 };
}
