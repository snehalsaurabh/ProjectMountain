"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import type { SiteSettings } from "@/lib/content/types";
import { HeroParallax } from "@/components/effects/HeroParallax";
import { CloudLayer } from "@/components/effects/CloudLayer";
import { FogLayer } from "@/components/effects/FogLayer";
import { CtaButton } from "@/components/ui/CtaButton";

interface HeroSectionProps {
  settings: SiteSettings;
}

function SocialIcon({ platform }: { platform: string }) {
  if (platform === "instagram") {
    return (
      <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor" aria-hidden="true">
        <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
      </svg>
    );
  }
  if (platform === "youtube") {
    return (
      <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor" aria-hidden="true">
        <path d="M23.498 6.186a3.016 3.016 0 00-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 00.502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 002.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 002.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
      <path d="M4 4h16v16H4z" strokeLinejoin="round" />
      <path d="M4 8l8 5 8-5" />
    </svg>
  );
}

export function HeroSection({ settings }: HeroSectionProps) {
  const bgImage = "/images/coolestphoto.png";

  return (
    <section
      id="hero"
      aria-labelledby="hero-heading"
      className="relative flex min-h-[100svh] items-center overflow-hidden pt-20"
    >
      <HeroParallax imageSrc={bgImage} />
      <CloudLayer />
      <FogLayer intensity="light" />

      <div className="relative z-20 w-full px-5 pb-28 pt-10 sm:px-8 sm:pb-24 md:px-12 md:pt-16 md:pr-36 lg:px-20 lg:pr-40 xl:px-28 xl:pr-44">
        <div className="max-w-xl md:max-w-2xl lg:max-w-3xl">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="eyebrow mb-5 sm:mb-6"
          >
            The journey is the summit
          </motion.p>

          <motion.h1
            id="hero-heading"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.4 }}
            className="font-display text-[2.75rem] leading-[1.05] text-slate-charcoal sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl"
          >
            {settings.heroHeadline}
            {settings.heroHeadlineLine2 && (
              <>
                <br />
                {settings.heroHeadlineLine2}
              </>
            )}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.7 }}
            className="mt-5 max-w-md text-base leading-relaxed text-mountain-blue sm:mt-6 sm:text-lg md:mt-8 md:max-w-xl md:text-xl"
          >
            {settings.heroSubheadline}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1 }}
            className="mt-8 sm:mt-10 md:mt-12"
          >
            <CtaButton href="#journey">Begin the Ascent</CtaButton>
          </motion.div>
        </div>
      </div>

      <div className="absolute bottom-20 left-5 z-20 flex flex-wrap items-center gap-3 sm:bottom-8 sm:left-8 sm:gap-6 md:left-12 lg:left-20 xl:left-28">
        <span className="text-[10px] uppercase tracking-[0.25em] text-text-muted">
          Follow the journey
        </span>
        <div className="flex items-center gap-4">
          {settings.social.map((link) => (
            <Link
              key={link.platform}
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-mountain-blue transition-colors hover:text-expedition-gold"
              aria-label={link.label}
            >
              <SocialIcon platform={link.platform} />
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
