"use client";

import Image from "next/image";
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
      <SectionHero imageSrc={bgImage} minHeight="min-h-[80vh]">
        <div className="mx-auto w-full max-w-7xl pb-8">
          <EditorialHeading
            eyebrow="The Journey"
            title="Every step has shaped the ascent."
            subtitle={settings.journeyIntro}
            size="large"
          />
          <div className="mt-8">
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
              className="absolute left-0 top-0 hidden h-full w-px bg-border-light md:left-8 md:block"
              aria-hidden="true"
            />

            <div className="space-y-24 md:space-y-32">
              {chapters.map((chapter, index) => (
                <motion.article
                  key={chapter.index}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, margin: "-10%" }}
                  variants={variants}
                  transition={{ delay: index * 0.05 }}
                  className={`relative grid items-center gap-12 lg:grid-cols-2 lg:gap-20 ${
                    chapter.imagePosition === "left" ? "" : ""
                  }`}
                >
                  <div
                    className={`absolute left-0 top-8 hidden h-3 w-3 rounded-full border-2 border-expedition-gold bg-alpine-white md:left-8 md:block ${
                      index % 2 === 0 ? "" : ""
                    }`}
                    aria-hidden="true"
                  />

                  <div
                    className={
                      chapter.imagePosition === "left"
                        ? "order-2 lg:order-1"
                        : "order-2"
                    }
                  >
                    <div className="relative aspect-[4/3] overflow-hidden">
                      <Image
                        src={chapter.image}
                        alt={chapter.title}
                        fill
                        className="object-cover"
                        sizes="(max-width: 1024px) 100vw, 50vw"
                      />
                    </div>
                  </div>

                  <div
                    className={
                      chapter.imagePosition === "left"
                        ? "order-1 lg:order-2 md:pl-16"
                        : "md:pl-16"
                    }
                  >
                    <span className="font-display text-4xl text-expedition-gold">
                      {String(chapter.index).padStart(2, "0")}
                    </span>
                    <h3
                      id={index === 0 ? "journey-heading" : undefined}
                      className="mt-4 font-display text-3xl text-slate-charcoal md:text-4xl lg:text-5xl"
                    >
                      {chapter.title}
                    </h3>
                    <p className="mt-2 text-xs uppercase tracking-[0.25em] text-expedition-gold">
                      {chapter.subheading}
                    </p>
                    <p className="mt-6 leading-relaxed text-mountain-blue">
                      {chapter.body}
                    </p>
                  </div>
                </motion.article>
              ))}
            </div>
          </div>
        </div>
      </SectionShell>

      <div className="relative overflow-hidden py-32">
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
        <div className="relative z-10 mx-auto max-w-4xl px-6 text-center md:px-12">
          <span className="font-display text-6xl text-expedition-gold/30" aria-hidden="true">
            &ldquo;
          </span>
          <blockquote className="font-display text-2xl leading-relaxed text-slate-charcoal md:text-4xl lg:text-5xl">
            {settings.journeyQuote}
          </blockquote>
          <p className="mt-8 font-handwritten text-2xl text-expedition-gold">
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
