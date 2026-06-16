"use client";

export function FogLayer({ intensity = "medium" }: { intensity?: "light" | "medium" | "heavy" }) {
  const opacityMap = { light: 0.04, medium: 0.07, heavy: 0.12 };

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      <div
        className="absolute inset-0"
        style={{
          background: `radial-gradient(ellipse at 50% 100%, rgba(200, 215, 230, ${opacityMap[intensity]}) 0%, transparent 70%)`,
        }}
      />
      <div
        className="absolute inset-0 hidden md:block"
        style={{
          background: `radial-gradient(ellipse at 20% 80%, rgba(200, 215, 230, ${opacityMap[intensity] * 0.6}) 0%, transparent 50%)`,
          mixBlendMode: "screen",
        }}
      />
      <div
        className="absolute inset-0 hidden md:block"
        style={{
          background: `radial-gradient(ellipse at 80% 60%, rgba(200, 215, 230, ${opacityMap[intensity] * 0.5}) 0%, transparent 50%)`,
          mixBlendMode: "screen",
        }}
      />
    </div>
  );
}
