"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import type { JourneyChapter, SiteSettings } from "@/lib/content/types";
import { SectionHero } from "@/components/ui/SectionHero";
import { SectionShell } from "@/components/ui/SectionShell";
import { EditorialHeading } from "@/components/ui/EditorialHeading";
import { CtaButton } from "@/components/ui/CtaButton";
import { useRevealVariants } from "@/hooks/useInViewReveal";

interface JourneySectionProps {
  settings: SiteSettings;
  chapters: JourneyChapter[];
}

export function JourneySection({ settings, chapters }: JourneySectionProps) {
  const variants = useRevealVariants();
  const bgImage = "/images/design/background_light_1.png";

  return (
    <>
      <SectionHero imageSrc={bgImage} minHeight="min-h-[52vh]">
        <div className="w-full max-w-2xl pb-4 md:max-w-3xl md:pb-8">
          <EditorialHeading
            eyebrow="The Journey"
            title="Every step has shaped the ascent."
            subtitle={settings.journeyIntro}
            size="large"
          />
          <div className="mt-6 sm:mt-8">
            <CtaButton href="#journey-chapters" variant="text">
              Explore the story
            </CtaButton>
          </div>
        </div>
      </SectionHero>

      <SectionShell id="journey" ariaLabelledBy="journey-heading">
        <div id="journey-chapters" className="mx-auto max-w-7xl">
          <div className="relative">
            <div
              className="absolute left-0 top-0 hidden h-full w-px bg-border-light lg:left-4 lg:block xl:left-8"
              aria-hidden="true"
            />

            <div className="space-y-12 sm:space-y-16 md:space-y-20 lg:space-y-24">
              {chapters.map((chapter, index) => (
                <motion.article
                  key={chapter.slug}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, margin: "-10%" }}
                  variants={variants}
                  transition={{ delay: index * 0.05 }}
                  className="relative grid items-center gap-8 sm:gap-10 lg:grid-cols-2 lg:gap-16 xl:gap-20"
                >
                  <div
                    className="absolute left-0 top-8 hidden h-3 w-3 rounded-full border-2 border-expedition-gold bg-alpine-white lg:left-4 lg:block xl:left-8"
                    aria-hidden="true"
                  />

                  <div
                    className={
                      chapter.imagePosition === "left"
                        ? "order-2 lg:order-1"
                        : "order-2"
                    }
                  >
                    <Link
                      href={`/journey/${chapter.slug}`}
                      className="group relative block aspect-[4/3] overflow-hidden"
                    >
                      <Image
                        src={chapter.image}
                        alt={chapter.title}
                        fill
                        className="object-cover transition-transform duration-700 group-hover:scale-105"
                        sizes="(max-width: 1024px) 100vw, 50vw"
                      />
                      <div className="absolute inset-0 flex items-center justify-center bg-slate-charcoal/0 transition-colors duration-300 group-hover:bg-slate-charcoal/25">
                        <span className="rounded-full bg-snow-white/90 px-5 py-2.5 text-[10px] uppercase tracking-[0.2em] text-slate-charcoal opacity-0 transition-opacity duration-300 group-hover:opacity-100 sm:px-6 sm:py-3 sm:text-xs">
                          Read Chapter
                        </span>
                      </div>
                    </Link>
                  </div>

                  <div
                    className={
                      chapter.imagePosition === "left"
                        ? "order-1 lg:order-2 lg:pl-10 xl:pl-16"
                        : "order-1 lg:pl-10 xl:pl-16"
                    }
                  >
                    <span className="font-display text-3xl text-expedition-gold sm:text-4xl">
                      {String(chapter.index).padStart(2, "0")}
                    </span>
                    <h3
                      id={index === 0 ? "journey-heading" : undefined}
                      className="mt-3 font-display text-2xl text-slate-charcoal sm:mt-4 sm:text-3xl md:text-4xl lg:text-5xl"
                    >
                      <Link
                        href={`/journey/${chapter.slug}`}
                        className="transition-colors hover:text-expedition-gold"
                      >
                        {chapter.title}
                      </Link>
                    </h3>
                    <p className="mt-2 text-[10px] uppercase tracking-[0.25em] text-expedition-gold sm:text-xs">
                      {chapter.subheading}
                    </p>
                    <p className="mt-4 text-sm leading-relaxed text-mountain-blue sm:mt-6 sm:text-base">
                      {chapter.excerpt}
                    </p>
                    <Link
                      href={`/journey/${chapter.slug}`}
                      className="mt-5 inline-block text-xs uppercase tracking-[0.2em] text-expedition-gold transition-colors hover:text-expedition-gold-light sm:mt-6"
                    >
                      Read full story →
                    </Link>
                  </div>
                </motion.article>
              ))}
            </div>
          </div>
        </div>
      </SectionShell>

      <div className="relative overflow-hidden py-16 sm:py-20 md:py-24">
        <div className="absolute inset-0">
          <Image
            src={bgImage}
            alt=""
            fill
            className="object-cover"
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-alpine-white/80" />
        </div>
        <div className="relative z-10 mx-auto max-w-4xl px-5 text-center sm:px-8 md:px-12">
          <span className="font-display text-5xl text-expedition-gold/30 sm:text-6xl" aria-hidden="true">
            &ldquo;
          </span>
          <blockquote className="font-display text-xl leading-relaxed text-slate-charcoal sm:text-2xl md:text-4xl lg:text-5xl">
            {settings.journeyQuote}
          </blockquote>
          <p className="mt-6 font-handwritten text-xl text-expedition-gold sm:mt-8 sm:text-2xl">
            — {settings.siteName}
          </p>
        </div>
      </div>

      <div className="section-padding text-center">
        <p className="eyebrow mb-4">The journey continues</p>
        <CtaButton href="#expeditions" variant="text" className="font-display text-xl normal-case tracking-normal">
          Explore my expeditions
        </CtaButton>
      </div>
    </>
  );
}
