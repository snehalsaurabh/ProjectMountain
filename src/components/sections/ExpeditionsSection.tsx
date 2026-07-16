"use client";

import type { Achievement, Expedition } from "@/lib/content/types";
import { SectionHero } from "@/components/ui/SectionHero";
import { SectionShell } from "@/components/ui/SectionShell";
import { EditorialHeading } from "@/components/ui/EditorialHeading";
import { AnimatedCounter } from "@/components/ui/AnimatedCounter";
import { ExpeditionAccordion } from "@/components/ui/ExpeditionAccordion";
import { CtaButton } from "@/components/ui/CtaButton";

interface ExpeditionsSectionProps {
  expeditions: Expedition[];
  achievements: Achievement[];
}

export function ExpeditionsSection({
  expeditions,
  achievements,
}: ExpeditionsSectionProps) {
  const statsBar = achievements.slice(0, 4);
  const bgImage = "/images/design/Expeditions.png";

  return (
    <>
      <SectionHero imageSrc={bgImage} minHeight="min-h-[50vh]">
        <div className="w-full max-w-2xl pb-4 md:max-w-3xl md:pb-8">
          <EditorialHeading
            eyebrow="Expeditions"
            title="The places that shaped the journey."
            subtitle="Each expedition is a chapter — written in ice, rock, and the thin air above 6,000 meters."
            size="large"
          />
          <div className="mt-6 sm:mt-8">
            <CtaButton href="#expeditions-list" variant="text">
              Explore all expeditions
            </CtaButton>
          </div>
        </div>
      </SectionHero>

      <div className="border-y border-border-light bg-snow-white/50 py-8 sm:py-10 md:py-12">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-6 px-5 sm:gap-8 sm:px-8 md:grid-cols-4 md:px-12 lg:px-20">
          {statsBar.map((stat) => (
            <AnimatedCounter key={stat.label} achievement={stat} />
          ))}
        </div>
      </div>

      <SectionShell id="expeditions" ariaLabelledBy="expeditions-heading">
        <div id="expeditions-list" className="mx-auto max-w-7xl">
          <EditorialHeading
            id="expeditions-heading"
            eyebrow="All Expeditions"
            title="All Expeditions"
            className="mb-12"
          />
          <ExpeditionAccordion expeditions={expeditions} />
        </div>
      </SectionShell>

      <div className="relative overflow-hidden py-16 sm:py-20">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${bgImage})` }}
        />
        <div className="absolute inset-0 bg-alpine-white/85" />
        <div className="relative z-10 mx-auto max-w-3xl px-6 text-center">
          <p className="eyebrow mb-4">More to explore</p>
          <h3 className="font-display text-3xl text-slate-charcoal md:text-4xl">
            Every summit is a lesson. Every journey continues.
          </h3>
          <div className="mt-8">
            <CtaButton href="#logbook" variant="text">
              Explore the logbook
            </CtaButton>
          </div>
        </div>
      </div>
    </>
  );
}
