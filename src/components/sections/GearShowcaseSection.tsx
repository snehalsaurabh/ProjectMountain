"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import type { Gear } from "@/lib/content/types";
import { SectionHero } from "@/components/ui/SectionHero";
import { SectionShell } from "@/components/ui/SectionShell";
import { EditorialHeading } from "@/components/ui/EditorialHeading";
import { GearCategoryBar } from "@/components/ui/GearCategoryBar";
import { GearSelector } from "@/components/ui/GearSelector";
import { CtaButton } from "@/components/ui/CtaButton";

interface GearShowcaseSectionProps {
  gear: Gear[];
}

export function GearShowcaseSection({ gear }: GearShowcaseSectionProps) {
  const categories = useMemo(
    () => [...new Set(gear.map((g) => g.category))],
    [gear]
  );
  const [activeCategory, setActiveCategory] = useState(categories[0] ?? "");
  const [activeIndex, setActiveIndex] = useState(0);

  const filteredGear = useMemo(
    () => gear.filter((g) => g.category === activeCategory),
    [gear, activeCategory]
  );

  const handleCategoryChange = (category: string) => {
    setActiveCategory(category);
    setActiveIndex(0);
  };

  const bgImage = "/images/design/gear_page.png";

  return (
    <>
      <SectionHero imageSrc={bgImage} minHeight="min-h-[50vh]">
        <div className="w-full max-w-2xl pb-4 md:max-w-3xl md:pb-8">
          <EditorialHeading
            eyebrow="Gear"
            title="The right gear. For the right moments."
            subtitle="Every piece of equipment has been tested above 6,000 meters. This is the gear I trust with my life — and the lives of those who climb with me."
            size="large"
          />
          <div className="mt-6 sm:mt-8">
            <CtaButton href="#gear-list" variant="text">
              Explore my gear
            </CtaButton>
          </div>
        </div>
      </SectionHero>

      <GearCategoryBar
        gear={gear}
        activeCategory={activeCategory}
        onCategoryChange={handleCategoryChange}
      />

      <SectionShell id="gear" ariaLabelledBy="gear-heading">
        <div id="gear-list" className="mx-auto max-w-7xl">
          <div className="mb-10 flex flex-col justify-between gap-4 sm:mb-12 sm:gap-6 md:mb-16 md:flex-row md:items-end">
            <EditorialHeading
              id="gear-heading"
              eyebrow="My Selection"
              title="Gear I Trust"
            />
            <p className="max-w-md text-sm text-mountain-blue sm:text-base">
              Tested in the harshest conditions on earth. Selected for reliability,
              weight, and the confidence they inspire at altitude.
            </p>
          </div>

          <GearSelector
            items={filteredGear}
            activeIndex={activeIndex}
            onSelect={setActiveIndex}
          />
        </div>
      </SectionShell>

      <div className="relative overflow-hidden py-16 sm:py-20 md:py-24">
        <div className="absolute inset-0">
          <Image src={bgImage} alt="" fill className="object-cover" sizes="100vw" />
          <div className="absolute inset-0 bg-alpine-white/80" />
        </div>
        <div className="relative z-10 mx-auto max-w-4xl px-5 text-center sm:px-8">
          <blockquote className="font-display text-xl leading-relaxed text-slate-charcoal sm:text-2xl md:text-4xl">
            &ldquo;Great gear doesn&apos;t just help you reach the summit. It helps you come back.&rdquo;
          </blockquote>
          <p className="mt-6 font-handwritten text-xl text-expedition-gold sm:mt-8 sm:text-2xl">
            — Shudhanshu Singh
          </p>
        </div>
      </div>

      <div className="section-padding text-center">
        <p className="eyebrow mb-4">Prepare. Equip. Ascend.</p>
        <CtaButton href="#logbook" variant="text">
          Explore the logbook
        </CtaButton>
      </div>
    </>
  );
}
