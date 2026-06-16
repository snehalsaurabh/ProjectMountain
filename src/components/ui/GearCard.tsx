"use client";

import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import type { Gear } from "@/lib/content/types";
import { getImageUrl } from "@/lib/utils/image";

interface GearCardProps {
  item: Gear;
  isActive: boolean;
}

export function GearCard({ item, isActive }: GearCardProps) {
  return (
    <AnimatePresence mode="wait">
      {isActive && (
        <motion.div
          key={item.slug}
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -40 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="grid items-center gap-12 lg:grid-cols-2"
        >
          <div className="relative mx-auto aspect-square w-full max-w-md">
            <Image
              src={getImageUrl(item.image)}
              alt={`${item.brand} ${item.name}`}
              fill
              className="object-contain"
              sizes="(max-width: 1024px) 80vw, 40vw"
              priority
            />
          </div>
          <div className="editorial-spacing">
            <p className="text-xs uppercase tracking-[0.3em] text-summit-gold">
              {item.category}
            </p>
            <h3 className="font-display text-4xl text-snow md:text-5xl">
              {item.name}
            </h3>
            <p className="text-lg text-summit-gold-light">{item.brand}</p>
            <p className="text-lg leading-relaxed text-snow-muted">
              {item.description}
            </p>
            <p className="border-l-2 border-summit-gold/40 pl-4 text-sm italic text-snow-muted">
              {item.trustNote}
            </p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
