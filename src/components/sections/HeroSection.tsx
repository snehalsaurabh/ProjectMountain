"use client";

import { motion } from "framer-motion";
import type { SiteSettings } from "@/lib/content/types";
import { CtaButton } from "@/components/ui/CtaButton";
import { ParallaxMountains } from "@/components/effects/ParallaxMountains";
import { CloudLayer } from "@/components/effects/CloudLayer";
import { FogLayer } from "@/components/effects/FogLayer";

interface HeroSectionProps {
  settings: SiteSettings;
}

export function HeroSection({ settings }: HeroSectionProps) {
  return (
    <section
      aria-labelledby="hero-heading"
      className="relative flex min-h-screen items-end overflow-hidden"
    >
      <div className="absolute inset-0 bg-gradient-to-b from-mountain-950 via-mountain-900/50 to-mountain-800" />
      <ParallaxMountains />
      <CloudLayer />
      <FogLayer intensity="light" />

      {/* Mountaineer silhouette */}
      <div
        className="absolute bottom-[18%] left-1/2 z-10 -translate-x-1/2 md:bottom-[22%] md:left-[55%]"
        aria-hidden="true"
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/images/silhouette-mountaineer.svg"
          alt=""
          className="h-48 w-auto opacity-60 md:h-72"
        />
      </div>

      <div className="relative z-20 w-full px-6 pb-24 pt-32 md:px-12 md:pb-32 lg:px-20">
        <div className="mx-auto max-w-4xl">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="mb-6 text-xs font-medium uppercase tracking-[0.4em] text-summit-gold"
          >
            {settings.tagline}
          </motion.p>

          <motion.h1
            id="hero-heading"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.4 }}
            className="font-display text-5xl leading-[1.1] text-snow md:text-7xl lg:text-8xl"
          >
            {settings.heroHeadline}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.7 }}
            className="mt-8 max-w-2xl text-lg leading-relaxed text-snow-muted md:text-xl"
          >
            {settings.heroSubheadline}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1 }}
            className="mt-12"
          >
            <CtaButton href="#base-camp">Begin the Ascent</CtaButton>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
