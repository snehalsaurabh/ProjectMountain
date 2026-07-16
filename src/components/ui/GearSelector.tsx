"use client";

import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import type { Gear } from "@/lib/content/types";
import { cn } from "@/lib/utils/cn";
import { getImageUrl } from "@/lib/utils/image";

interface GearSelectorProps {
  items: Gear[];
  activeIndex: number;
  onSelect: (index: number) => void;
}

export function GearSelector({ items, activeIndex, onSelect }: GearSelectorProps) {
  const activeItem = items[activeIndex];

  return (
    <div className="grid gap-8 sm:gap-10 lg:grid-cols-[280px_1fr] lg:gap-12 xl:grid-cols-[320px_1fr]">
      <div className="-mx-1 flex gap-2 overflow-x-auto px-1 pb-2 lg:mx-0 lg:block lg:space-y-2 lg:overflow-visible lg:px-0 lg:pb-0">
        {items.map((item, index) => (
          <button
            key={item.slug}
            type="button"
            onClick={() => onSelect(index)}
            className={cn(
              "flex w-[min(100%,18rem)] shrink-0 items-center gap-3 rounded-lg p-3 text-left transition-all sm:gap-4 sm:p-4 lg:w-full",
              index === activeIndex
                ? "bg-snow-white shadow-sm ring-1 ring-expedition-gold/30 lg:ring-0 lg:border-l-2 lg:border-expedition-gold lg:pl-[14px]"
                : "hover:bg-snow-white/50"
            )}
          >
            <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded">
              <Image
                src={getImageUrl(item.image)}
                alt=""
                fill
                className="object-cover"
                sizes="48px"
              />
            </div>
            <div className="min-w-0 flex-1">
              <p className="text-xs text-text-muted">{item.brand}</p>
              <p className="truncate text-sm font-medium text-slate-charcoal">
                {item.name}
              </p>
            </div>
            {index === activeIndex && (
              <span className="text-expedition-gold" aria-hidden="true">
                →
              </span>
            )}
          </button>
        ))}
      </div>

      <AnimatePresence mode="wait">
        {activeItem && (
          <motion.div
            key={activeItem.slug}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="grid gap-8 lg:grid-cols-2"
          >
            <div className="relative aspect-square overflow-hidden bg-snow-white">
              <Image
                src={getImageUrl(activeItem.image)}
                alt={`${activeItem.brand} ${activeItem.name}`}
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 40vw"
                priority
              />
            </div>
            <div className="editorial-spacing">
              <span className="font-display text-5xl text-expedition-gold/30">
                {String(activeIndex + 1).padStart(2, "0")}
              </span>
              <p className="text-xs uppercase tracking-[0.3em] text-expedition-gold">
                {activeItem.category}
              </p>
              <h3 className="font-display text-3xl text-slate-charcoal md:text-4xl">
                {activeItem.name}
              </h3>
              <p className="text-lg text-expedition-gold">{activeItem.brand}</p>
              <p className="leading-relaxed text-mountain-blue">
                {activeItem.description}
              </p>
              <ul className="space-y-2">
                {activeItem.specs.map((spec) => (
                  <li
                    key={spec.label}
                    className="flex justify-between border-b border-border-light py-2 text-sm"
                  >
                    <span className="text-text-muted">{spec.label}</span>
                    <span className="text-slate-charcoal">{spec.value}</span>
                  </li>
                ))}
              </ul>
              <p className="border-l-2 border-expedition-gold/40 pl-4 text-sm italic text-text-muted">
                {activeItem.trustNote}
              </p>
              <div className="flex gap-3">
                {activeItem.detailImages.slice(0, 3).map((img, i) => (
                  <div
                    key={i}
                    className="relative h-16 w-16 overflow-hidden rounded"
                  >
                    <Image
                      src={getImageUrl(img)}
                      alt={`${activeItem.name} detail ${i + 1}`}
                      fill
                      className="object-cover"
                      sizes="64px"
                    />
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
