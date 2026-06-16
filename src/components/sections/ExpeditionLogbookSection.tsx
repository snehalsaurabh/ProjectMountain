"use client";

import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import type { Expedition } from "@/lib/content/types";
import { SectionShell } from "@/components/ui/SectionShell";
import { EditorialHeading } from "@/components/ui/EditorialHeading";
import { ExpeditionCard } from "@/components/ui/ExpeditionCard";
import { getImageUrl } from "@/lib/utils/image";

interface ExpeditionLogbookSectionProps {
  expeditions: Expedition[];
}

export function ExpeditionLogbookSection({
  expeditions,
}: ExpeditionLogbookSectionProps) {
  const [selected, setSelected] = useState<Expedition | null>(null);

  return (
    <SectionShell id="logbook" ariaLabelledBy="logbook-heading">
      <div className="mx-auto max-w-7xl">
        <EditorialHeading
          id="logbook-heading"
          eyebrow="Expedition Logbook"
          title="Stories Written in Ice and Stone"
          subtitle="Field notes from the world's highest and most remote ranges."
          className="mb-16"
        />

        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {expeditions.map((expedition, index) => (
            <ExpeditionCard
              key={expedition.slug}
              expedition={expedition}
              index={index}
              onSelect={setSelected}
            />
          ))}
        </div>
      </div>

      {/* Detail modal */}
      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] flex items-center justify-center bg-mountain-950/90 p-6 backdrop-blur-sm"
            onClick={() => setSelected(null)}
            role="dialog"
            aria-modal="true"
            aria-labelledby="expedition-detail-title"
          >
            <motion.div
              initial={{ opacity: 0, y: 40, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20, scale: 0.95 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-snow/10 bg-mountain-900 p-8 md:p-12"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                onClick={() => setSelected(null)}
                className="absolute right-6 top-6 text-snow-muted transition-colors hover:text-snow"
                aria-label="Close expedition detail"
              >
                ✕
              </button>

              <div className="relative mb-8 aspect-video overflow-hidden rounded-xl">
                <Image
                  src={getImageUrl(selected.coverImage)}
                  alt={selected.title}
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 768px"
                />
              </div>

              <p className="text-xs uppercase tracking-[0.3em] text-summit-gold">
                {selected.region} · {selected.dates}
              </p>
              <h3
                id="expedition-detail-title"
                className="mt-3 font-display text-3xl text-snow md:text-4xl"
              >
                {selected.title}
              </h3>
              <p className="mt-2 text-sm text-snow-muted">
                {selected.elevation.toLocaleString()}m
              </p>
              <p className="mt-6 leading-relaxed text-snow-muted">
                {selected.story}
              </p>

              {selected.gallery.length > 1 && (
                <div className="mt-8 grid grid-cols-2 gap-4">
                  {selected.gallery.slice(1).map((img, i) => (
                    <div key={i} className="relative aspect-video overflow-hidden rounded-lg">
                      <Image
                        src={getImageUrl(img)}
                        alt={`${selected.title} gallery image ${i + 1}`}
                        fill
                        className="object-cover"
                        sizes="(max-width: 768px) 50vw, 384px"
                      />
                    </div>
                  ))}
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </SectionShell>
  );
}
