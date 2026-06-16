"use client";

import { useEffect, useRef } from "react";
import { gsap } from "@/lib/animations/gsap";
import { useReducedMotion } from "@/hooks/useReducedMotion";

export function CloudLayer() {
  const cloud1Ref = useRef<HTMLDivElement>(null);
  const cloud2Ref = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (reducedMotion) return;

    const tl = gsap.timeline({ repeat: -1, yoyo: true });
    if (cloud1Ref.current) {
      tl.to(cloud1Ref.current, { x: 60, duration: 30, ease: "sine.inOut" }, 0);
    }
    if (cloud2Ref.current) {
      tl.to(cloud2Ref.current, { x: -40, duration: 25, ease: "sine.inOut" }, 0);
    }

    return () => {
      tl.kill();
    };
  }, [reducedMotion]);

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      <div
        ref={cloud1Ref}
        className="absolute left-[10%] top-[15%] h-32 w-64 rounded-full bg-snow-white/40 blur-3xl"
      />
      <div
        ref={cloud2Ref}
        className="absolute right-[15%] top-[25%] h-24 w-48 rounded-full bg-snow-white/30 blur-2xl"
      />
      <div className="absolute left-[40%] top-[10%] h-20 w-40 rounded-full bg-snow-white/25 blur-2xl" />
    </div>
  );
}
