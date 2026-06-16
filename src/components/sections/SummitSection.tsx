"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import type { SiteSettings } from "@/lib/content/types";
import { SectionShell } from "@/components/ui/SectionShell";
import { WindParticles } from "@/components/effects/WindParticles";
import { FogLayer } from "@/components/effects/FogLayer";
import { gsap, registerGsapPlugins } from "@/lib/animations/gsap";
import { useReducedMotion } from "@/hooks/useReducedMotion";

interface SummitSectionProps {
  settings: SiteSettings;
}

export function SummitSection({ settings }: SummitSectionProps) {
  const sectionRef = useRef<HTMLDivElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();
  const bgImage = "/images/design/background_light_1.png";

  useEffect(() => {
    if (reducedMotion || !sectionRef.current || !glowRef.current) return;

    registerGsapPlugins();

    const ctx = gsap.context(() => {
      gsap.fromTo(
        glowRef.current,
        { opacity: 0.3 },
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
      className="relative min-h-[90vh] overflow-hidden !py-0"
    >
      <div ref={sectionRef} className="relative min-h-[90vh]">
        <div className="absolute inset-0">
          <Image
            src={bgImage}
            alt=""
            fill
            className="object-cover"
            sizes="100vw"
          />
          <div
            ref={glowRef}
            className="absolute inset-0"
            style={{
              background:
                "radial-gradient(ellipse at 50% 80%, rgba(212, 165, 116, 0.35) 0%, rgba(201, 162, 77, 0.15) 40%, transparent 70%)",
            }}
          />
        </div>
        <FogLayer intensity="light" />
        <WindParticles />

        <div className="relative z-10 flex min-h-[90vh] flex-col items-center justify-center px-6 text-center">
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
            className="eyebrow mb-8"
          >
            The Summit
          </motion.p>

          <motion.blockquote
            id="summit-heading"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1.2, delay: 0.2 }}
            className="max-w-4xl font-display text-3xl leading-relaxed text-slate-charcoal md:text-5xl lg:text-6xl"
          >
            &ldquo;{settings.summitStatement}&rdquo;
          </motion.blockquote>

          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="mt-10 font-handwritten text-2xl text-expedition-gold"
          >
            — {settings.siteName}
          </motion.p>
        </div>
      </div>
    </SectionShell>
  );
}
