"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import type { SiteSettings } from "@/lib/content/types";
import { SectionShell } from "@/components/ui/SectionShell";
import { EditorialHeading } from "@/components/ui/EditorialHeading";
import { getImageUrl } from "@/lib/utils/image";
import { useRevealVariants } from "@/hooks/useInViewReveal";

interface BaseCampSectionProps {
  settings: SiteSettings;
}

export function BaseCampSection({ settings }: BaseCampSectionProps) {
  const variants = useRevealVariants();

  return (
    <SectionShell id="base-camp" ariaLabelledBy="base-camp-heading">
      <div className="mx-auto grid max-w-7xl items-center gap-16 lg:grid-cols-2 lg:gap-24">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-10%" }}
          variants={variants}
          className="relative aspect-[3/4] overflow-hidden rounded-2xl"
        >
          <Image
            src={getImageUrl(settings.baseCampPortrait)}
            alt={`Portrait of ${settings.siteName}`}
            fill
            className="object-cover"
            sizes="(max-width: 1024px) 100vw, 50vw"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-mountain-950/60 to-transparent" />
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-10%" }}
          variants={variants}
          transition={{ delay: 0.2 }}
        >
          <EditorialHeading
            id="base-camp-heading"
            eyebrow="Base Camp"
            title="Every Ascent Begins Here"
            subtitle={settings.baseCampIntro}
          />
        </motion.div>
      </div>
    </SectionShell>
  );
}
