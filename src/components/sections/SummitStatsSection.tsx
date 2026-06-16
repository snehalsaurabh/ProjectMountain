"use client";

import type { Achievement } from "@/lib/content/types";
import { SectionShell } from "@/components/ui/SectionShell";
import { EditorialHeading } from "@/components/ui/EditorialHeading";
import { AnimatedCounter } from "@/components/ui/AnimatedCounter";

interface SummitStatsSectionProps {
  achievements: Achievement[];
}

export function SummitStatsSection({ achievements }: SummitStatsSectionProps) {
  return (
    <SectionShell id="stats" ariaLabelledBy="stats-heading">
      <div className="mx-auto max-w-7xl">
        <EditorialHeading
          id="stats-heading"
          eyebrow="By the Numbers"
          title="Summit Statistics"
          subtitle="Measured in meters climbed, countries explored, and years above the clouds."
          align="center"
          className="mb-20"
        />

        <div className="grid gap-16 sm:grid-cols-2 lg:grid-cols-3">
          {achievements.map((achievement) => (
            <AnimatedCounter
              key={achievement.label}
              achievement={achievement}
            />
          ))}
        </div>
      </div>
    </SectionShell>
  );
}
