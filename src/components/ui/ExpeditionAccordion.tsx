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
      <div className="-mx-1 mb-6 flex gap-1 overflow-x-auto px-1 pb-2 sm:mb-8 sm:flex-wrap sm:gap-4 sm:overflow-visible sm:pb-0">
        {filters.map((f) => (
          <button
            key={f.key}
            type="button"
            onClick={() => setFilter(f.key)}
            className={cn(
              "shrink-0 px-3 py-1.5 text-xs uppercase tracking-[0.2em] transition-colors",
              filter === f.key
                ? "border-b border-expedition-gold text-expedition-gold"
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
                className="group flex w-full items-center gap-3 py-4 text-left transition-colors hover:bg-alpine-white/50 sm:gap-6 sm:py-6"
                aria-expanded={isExpanded}
              >
                <span className="w-7 shrink-0 font-display text-xl text-expedition-gold sm:w-8 sm:text-2xl">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <div className="min-w-0 flex-1">
                  <h3 className="font-display text-xl text-slate-charcoal sm:text-2xl md:text-3xl">
                    {expedition.title}
                  </h3>
                  <p className="mt-1 text-xs text-text-muted sm:text-sm">
                    {expedition.elevation.toLocaleString()} M · {expedition.country}
                  </p>
                </div>
                <div className="relative hidden h-16 w-32 shrink-0 overflow-hidden md:block">
                  <Image
                    src={getImageUrl(expedition.coverImage)}
                    alt=""
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-110"
                    sizes="128px"
                  />
                </div>
                <span className="shrink-0 text-xl text-text-muted transition-transform group-hover:rotate-45 sm:text-2xl">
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
                    <div className="pb-6 pl-0 pr-0 sm:pb-8 sm:pl-14 sm:pr-4">
                      <div className="relative mb-5 aspect-[16/9] overflow-hidden sm:mb-6 sm:aspect-[21/9]">
                        <Image
                          src={getImageUrl(
                            previewImage ?? expedition.coverImage
                          )}
                          alt={expedition.title}
                          fill
                          className="object-cover"
                          sizes="(max-width: 768px) 100vw, 80vw"
                        />
                        <div className="absolute inset-0 flex items-center justify-center bg-slate-charcoal/20">
                          <Link
                            href={`/expeditions/${expedition.slug}`}
                            className="rounded-full bg-snow-white/90 px-5 py-2.5 text-[10px] uppercase tracking-[0.2em] text-slate-charcoal sm:px-6 sm:py-3 sm:text-xs"
                          >
                            View Expedition
                          </Link>
                        </div>
                      </div>
                      <p className="max-w-3xl text-sm leading-relaxed text-mountain-blue sm:text-base">
                        {expedition.story}
                      </p>
                      <div className="mt-4 flex flex-wrap gap-3 text-[10px] uppercase tracking-[0.2em] text-text-muted sm:gap-6 sm:text-xs">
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
