"use client";

export function FogLayer({ intensity = "medium" }: { intensity?: "light" | "medium" | "heavy" }) {
  const opacityMap = { light: 0.08, medium: 0.12, heavy: 0.18 };

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      <div
        className="absolute inset-0"
        style={{
          background: `radial-gradient(ellipse at 50% 100%, rgba(250, 248, 245, ${opacityMap[intensity]}) 0%, transparent 70%)`,
        }}
      />
      <div
        className="absolute inset-0 hidden md:block"
        style={{
          background: `radial-gradient(ellipse at 20% 80%, rgba(255, 255, 255, ${opacityMap[intensity] * 0.8}) 0%, transparent 50%)`,
        }}
      />
    </div>
  );
}
