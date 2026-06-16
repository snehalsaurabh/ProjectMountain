"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { gsap, registerGsapPlugins } from "@/lib/animations/gsap";
import { useReducedMotion } from "@/hooks/useReducedMotion";

interface HeroParallaxProps {
  imageSrc: string;
}

export function HeroParallax({ imageSrc }: HeroParallaxProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const layer1Ref = useRef<HTMLDivElement>(null);
  const layer2Ref = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (reducedMotion || !containerRef.current) return;

    registerGsapPlugins();

    const ctx = gsap.context(() => {
      if (layer1Ref.current) {
        gsap.to(layer1Ref.current, {
          y: -80,
          ease: "none",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top top",
            end: "bottom top",
            scrub: 0.5,
          },
        });
      }
      if (layer2Ref.current) {
        gsap.to(layer2Ref.current, {
          y: -40,
          ease: "none",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top top",
            end: "bottom top",
            scrub: 0.5,
          },
        });
      }
    }, containerRef);

    const handleMouse = (e: MouseEvent) => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;

      if (layer1Ref.current) {
        gsap.to(layer1Ref.current, {
          x: x * 20,
          y: y * 10,
          duration: 1,
          ease: "power2.out",
        });
      }
    };

    window.addEventListener("mousemove", handleMouse, { passive: true });

    return () => {
      ctx.revert();
      window.removeEventListener("mousemove", handleMouse);
    };
  }, [reducedMotion]);

  return (
    <div ref={containerRef} className="absolute inset-0 overflow-hidden" aria-hidden="true">
      <div ref={layer2Ref} className="absolute inset-0 scale-105">
        <Image
          src={imageSrc}
          alt=""
          fill
          priority
          className="object-cover object-center"
          sizes="100vw"
        />
      </div>
      <div
        ref={layer1Ref}
        className="absolute inset-0 scale-110 opacity-30 mix-blend-overlay"
      >
        <Image
          src={imageSrc}
          alt=""
          fill
          priority
          className="object-cover object-[center_30%]"
          sizes="100vw"
        />
      </div>
      {/* <div className="absolute inset-0 bg-gradient-to-r from-alpine-white via-alpine-white/70 to-transparent" />
      <div className="absolute inset-0 bg-gradient-to-t from-alpine-white/30 via-transparent to-transparent" /> */}
    </div>
  );
}
