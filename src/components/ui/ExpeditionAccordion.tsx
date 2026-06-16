"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import type { Expedition } from "@/lib/content/types";
import { cn } from "@/lib/utils/cn";
import { getImageUrl } from "@/lib/utils/image";

type FilterType = "all" | "summit" | "trek" | "winter";

interface ExpeditionAccordionProps {
  expeditions: Expedition[];
}

export function ExpeditionAccordion({ expeditions }: ExpeditionAccordionProps) {
  const [expandedSlug, setExpandedSlug] = useState(
    expeditions.find((e) => e.featured)?.slug ?? expeditions[0]?.slug
  );
  const [hoveredSlug, setHoveredSlug] = useState<string | null>(null);
  const [filter, setFilter] = useState<FilterType>("all");

  const filters: { key: FilterType; label: string }[] = [
    { key: "all", label: "All" },
    { key: "summit", label: "Summits" },
    { key: "trek", label: "Treks" },
    { key: "winter", label: "Winter" },
  ];

  const filtered =
    filter === "all"
      ? expeditions
      : expeditions.filter((e) => e.type === filter);

  const previewImage =
    hoveredSlug
      ? filtered.find((e) => e.slug === hoveredSlug)?.coverImage
      : filtered.find((e) => e.slug === expandedSlug)?.coverImage;

  return (
    <div>
      <div className="mb-8 flex flex-wrap items-center gap-4">
        {filters.map((f) => (
          <button
            key={f.key}
            type="button"
            onClick={() => setFilter(f.key)}
            className={cn(
              "text-xs uppercase tracking-[0.2em] transition-colors",
              filter === f.key
                ? "text-expedition-gold"
                : "text-text-muted hover:text-slate-charcoal"
            )}
          >
            {f.label}
          </button>
        ))}
      </div>

      <div className="divide-y divide-border-light border-y border-border-light">
        {filtered.map((expedition, index) => {
          const isExpanded = expandedSlug === expedition.slug;

          return (
            <div key={expedition.slug}>
              <button
                type="button"
                onClick={() =>
                  setExpandedSlug(isExpanded ? "" : expedition.slug)
                }
                onMouseEnter={() => setHoveredSlug(expedition.slug)}
                onMouseLeave={() => setHoveredSlug(null)}
                className="group flex w-full items-center gap-6 py-6 text-left transition-colors hover:bg-alpine-white/50"
                aria-expanded={isExpanded}
              >
                <span className="w-8 font-display text-2xl text-expedition-gold">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <div className="flex-1">
                  <h3 className="font-display text-2xl text-slate-charcoal md:text-3xl">
                    {expedition.title}
                  </h3>
                  <p className="mt-1 text-sm text-text-muted">
                    {expedition.elevation.toLocaleString()} M · {expedition.country}
                  </p>
                </div>
                <div className="relative hidden h-16 w-32 overflow-hidden md:block">
                  <Image
                    src={getImageUrl(expedition.coverImage)}
                    alt=""
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-110"
                    sizes="128px"
                  />
                </div>
                <span className="text-2xl text-text-muted transition-transform group-hover:rotate-45">
                  {isExpanded ? "−" : "+"}
                </span>
              </button>

              <AnimatePresence>
                {isExpanded && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                    className="overflow-hidden"
                  >
                    <div className="pb-8 pl-14 pr-4">
                      <div className="relative mb-6 aspect-[21/9] overflow-hidden">
                        <Image
                          src={getImageUrl(
                            previewImage ?? expedition.coverImage
                          )}
                          alt={expedition.title}
                          fill
                          className="object-cover"
                          sizes="(max-width: 768px) 100vw, 80vw"
                        />
                        <div className="absolute inset-0 flex items-center justify-center bg-slate-charcoal/20 opacity-0 transition-opacity hover:opacity-100">
                          <Link
                            href={`/expeditions/${expedition.slug}`}
                            className="rounded-full bg-snow-white/90 px-6 py-3 text-xs uppercase tracking-[0.2em] text-slate-charcoal"
                          >
                            View Expedition
                          </Link>
                        </div>
                      </div>
                      <p className="max-w-3xl leading-relaxed text-mountain-blue">
                        {expedition.story}
                      </p>
                      <div className="mt-4 flex flex-wrap gap-6 text-xs uppercase tracking-[0.2em] text-text-muted">
                        <span>{expedition.dates}</span>
                        <span>{expedition.type}</span>
                        <span>{expedition.status}</span>
                        <span>{expedition.difficulty}</span>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>
    </div>
  );
}
