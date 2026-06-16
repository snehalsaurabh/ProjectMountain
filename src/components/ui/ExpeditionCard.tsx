"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import type { Expedition } from "@/lib/content/types";
import { getImageUrl } from "@/lib/utils/image";
import { cn } from "@/lib/utils/cn";

interface ExpeditionCardProps {
  expedition: Expedition;
  index: number;
  onSelect: (expedition: Expedition) => void;
  className?: string;
}

export function ExpeditionCard({
  expedition,
  index,
  onSelect,
  className,
}: ExpeditionCardProps) {
  return (
    <motion.button
      type="button"
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-10%" }}
      transition={{ duration: 0.7, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
      onClick={() => onSelect(expedition)}
      className={cn(
        "group relative w-full overflow-hidden rounded-xl text-left transition-transform duration-500 hover:scale-[1.02] focus-visible:outline-none",
        className
      )}
    >
      <div className="relative aspect-[4/5] overflow-hidden">
        <Image
          src={getImageUrl(expedition.coverImage)}
          alt={`${expedition.title} expedition`}
          fill
          className="object-cover transition-transform duration-700 group-hover:scale-105"
          sizes="(max-width: 768px) 100vw, 33vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-mountain-950 via-mountain-950/40 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 p-6">
          <p className="text-xs uppercase tracking-[0.2em] text-summit-gold">
            {expedition.region}
          </p>
          <h3 className="mt-2 font-display text-2xl text-snow">
            {expedition.title}
          </h3>
          <p className="mt-1 text-sm text-snow-muted">{expedition.dates}</p>
        </div>
      </div>
    </motion.button>
  );
}
