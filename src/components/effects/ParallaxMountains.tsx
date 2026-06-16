"use client";

import { useEffect, useRef } from "react";
import { gsap, registerGsapPlugins } from "@/lib/animations/gsap";
import { useReducedMotion } from "@/hooks/useReducedMotion";

const LAYERS = [
  { src: "/images/mountain-layer-1.svg", speed: 0.15, opacity: 0.4 },
  { src: "/images/mountain-layer-2.svg", speed: 0.3, opacity: 0.6 },
  { src: "/images/mountain-layer-3.svg", speed: 0.5, opacity: 0.8 },
  { src: "/images/mountain-layer-4.svg", speed: 0.7, opacity: 1 },
];

export function ParallaxMountains() {
  const containerRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (reducedMotion || !containerRef.current) return;

    registerGsapPlugins();

    const ctx = gsap.context(() => {
      const layers = containerRef.current?.querySelectorAll("[data-layer]");
      layers?.forEach((layer) => {
        const speed = Number(layer.getAttribute("data-speed") ?? 0.3);
        gsap.to(layer, {
          y: () => speed * 200,
          ease: "none",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top top",
            end: "bottom top",
            scrub: true,
          },
        });
      });
    }, containerRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <div
      ref={containerRef}
      className="absolute inset-0 overflow-hidden"
      aria-hidden="true"
    >
      {LAYERS.map((layer, i) => (
        <div
          key={i}
          data-layer
          data-speed={layer.speed}
          className="absolute bottom-0 left-0 right-0"
          style={{ opacity: layer.opacity }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={layer.src}
            alt=""
            className="w-full object-cover object-bottom"
            style={{ minHeight: `${30 + i * 10}vh` }}
          />
        </div>
      ))}
    </div>
  );
}
