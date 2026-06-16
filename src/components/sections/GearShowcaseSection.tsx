"use client";

import { useState } from "react";
import type { Gear } from "@/lib/content/types";
import { SectionShell } from "@/components/ui/SectionShell";
import { EditorialHeading } from "@/components/ui/EditorialHeading";
import { GearCard } from "@/components/ui/GearCard";
import { cn } from "@/lib/utils/cn";

interface GearShowcaseSectionProps {
  gear: Gear[];
}

export function GearShowcaseSection({ gear }: GearShowcaseSectionProps) {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <SectionShell id="gear" ariaLabelledBy="gear-heading">
      <div className="mx-auto max-w-7xl">
        <EditorialHeading
          id="gear-heading"
          eyebrow="Trusted Equipment"
          title="Gear I Trust"
          subtitle="Tested above 6,000 meters. The tools that bring teams home."
          align="center"
          className="mb-16"
        />

        <div className="min-h-[500px]">
          {gear.map((item, index) => (
            <GearCard key={item.slug} item={item} isActive={index === activeIndex} />
          ))}
        </div>

        <div className="mt-12 flex items-center justify-center gap-3">
          {gear.map((item, index) => (
            <button
              key={item.slug}
              type="button"
              onClick={() => setActiveIndex(index)}
              aria-label={`View ${item.name}`}
              aria-current={index === activeIndex ? "true" : undefined}
              className={cn(
                "h-2.5 rounded-full transition-all duration-300",
                index === activeIndex
                  ? "w-8 bg-summit-gold"
                  : "w-2.5 bg-snow/20 hover:bg-snow/40"
              )}
            />
          ))}
        </div>
      </div>
    </SectionShell>
  );
}
