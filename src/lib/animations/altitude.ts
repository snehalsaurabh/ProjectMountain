export interface CampStage {
  label: string;
  minProgress: number;
  altitude: number;
}

export const CAMP_STAGES: CampStage[] = [
  { label: "Base Camp", minProgress: 0, altitude: 0 },
  { label: "Camp I", minProgress: 0.15, altitude: 1800 },
  { label: "Camp II", minProgress: 0.3, altitude: 3600 },
  { label: "Camp III", minProgress: 0.5, altitude: 5400 },
  { label: "Camp IV", minProgress: 0.7, altitude: 7200 },
  { label: "Death Zone", minProgress: 0.85, altitude: 8000 },
  { label: "Summit", minProgress: 0.95, altitude: 8849 },
];

const MAX_ALTITUDE = 8849;

export function getScrollProgress(): number {
  if (typeof window === "undefined") return 0;

  const scrollHeight = document.documentElement.scrollHeight - window.innerHeight;
  if (scrollHeight <= 0) return 0;

  return Math.min(1, Math.max(0, window.scrollY / scrollHeight));
}

export function progressToAltitude(progress: number): number {
  return Math.round(progress * MAX_ALTITUDE);
}

export function progressToCamp(progress: number): string {
  let current = CAMP_STAGES[0].label;

  for (const stage of CAMP_STAGES) {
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

  const blue1 = lerpColor("#0a0f1a", "#1a1520", progress);
  const blue2 = lerpColor("#152238", "#2a1f18", progress * 0.8);
  const blue3 = lerpColor("#1c2f4a", "#3d2a14", progress);
  const glow = progress > 0.75 ? (progress - 0.75) * 4 : 0;

  root.style.setProperty("--sky-color-1", blue1);
  root.style.setProperty("--sky-color-2", blue2);
  root.style.setProperty("--sky-color-3", blue3);
  root.style.setProperty(
    "--atmosphere-glow",
    `rgba(212, 168, 83, ${glow * 0.25})`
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
