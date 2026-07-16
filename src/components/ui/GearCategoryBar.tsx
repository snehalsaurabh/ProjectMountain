"use client";

import type { Gear } from "@/lib/content/types";
import { cn } from "@/lib/utils/cn";

const CATEGORIES = [
  "Clothing",
  "Footwear",
  "Climbing",
  "Safety",
  "Camping",
  "Photo & Tech",
  "Essentials",
];

interface GearCategoryBarProps {
  gear: Gear[];
  activeCategory: string;
  onCategoryChange: (category: string) => void;
}

export function GearCategoryBar({
  gear,
  activeCategory,
  onCategoryChange,
}: GearCategoryBarProps) {
  const categories = CATEGORIES.map((cat) => ({
    name: cat,
    count: gear.filter((g) => g.category === cat).length,
  })).filter((c) => c.count > 0);

  return (
    <div className="border-y border-border-light">
      <div className="flex gap-4 overflow-x-auto px-5 py-5 sm:gap-6 sm:px-8 sm:py-6 md:flex-wrap md:justify-center md:overflow-visible md:px-12 lg:px-20">
        {categories.map((cat) => (
          <button
            key={cat.name}
            type="button"
            onClick={() => onCategoryChange(cat.name)}
            className={cn(
              "flex shrink-0 flex-col items-center gap-1 text-center transition-colors",
              activeCategory === cat.name
                ? "text-expedition-gold"
                : "text-text-muted hover:text-slate-charcoal"
            )}
          >
            <span className="whitespace-nowrap text-[11px] uppercase tracking-[0.15em] sm:text-xs">
              {cat.name}
            </span>
            <span className="text-[10px] text-text-muted">{cat.count} items</span>
          </button>
        ))}
      </div>
    </div>
  );
}
