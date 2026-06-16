"use client";

import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import type { SiteSettings } from "@/lib/content/types";
import { SectionShell } from "@/components/ui/SectionShell";
import { gsap, registerGsapPlugins } from "@/lib/animations/gsap";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { FogLayer } from "@/components/effects/FogLayer";

interface SummitSectionProps {
  settings: SiteSettings;
}

export function SummitSection({ settings }: SummitSectionProps) {
  const sectionRef = useRef<HTMLDivElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (reducedMotion || !sectionRef.current || !glowRef.current) return;

    registerGsapPlugins();

    const ctx = gsap.context(() => {
      gsap.fromTo(
        glowRef.current,
        { opacity: 0 },
        {
          opacity: 1,
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 70%",
            end: "center center",
            scrub: 0.5,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <SectionShell
      id="summit"
      ariaLabelledBy="summit-heading"
      className="relative min-h-[80vh] overflow-hidden"
    >
      <div ref={sectionRef}>
      <div
        ref={glowRef}
        className="pointer-events-none absolute inset-0"
        aria-hidden="true"
        style={{
          background:
            "radial-gradient(ellipse at 50% 80%, rgba(212, 168, 83, 0.2) 0%, rgba(196, 120, 42, 0.08) 40%, transparent 70%)",
        }}
      />
      <FogLayer intensity="heavy" />

      <div className="relative z-10 mx-auto flex min-h-[60vh] max-w-4xl flex-col items-center justify-center text-center">
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="mb-8 text-xs uppercase tracking-[0.4em] text-summit-gold"
        >
          The Summit
        </motion.p>

        <motion.blockquote
          id="summit-heading"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1.2, delay: 0.2 }}
          className="font-display text-3xl leading-relaxed text-snow md:text-5xl lg:text-6xl"
        >
          &ldquo;{settings.summitStatement}&rdquo;
        </motion.blockquote>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="mt-10 text-sm uppercase tracking-[0.3em] text-snow-muted"
        >
          — {settings.siteName}
        </motion.p>
      </div>
      </div>
    </SectionShell>
  );
}
