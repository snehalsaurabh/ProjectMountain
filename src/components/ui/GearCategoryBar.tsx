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
    <div className="flex flex-wrap items-center justify-center gap-6 border-y border-border-light py-6">
      {categories.map((cat) => (
        <button
          key={cat.name}
          type="button"
          onClick={() => onCategoryChange(cat.name)}
          className={cn(
            "flex flex-col items-center gap-1 text-center transition-colors",
            activeCategory === cat.name
              ? "text-expedition-gold"
              : "text-text-muted hover:text-slate-charcoal"
          )}
        >
          <span className="text-xs uppercase tracking-[0.15em]">{cat.name}</span>
          <span className="text-[10px] text-text-muted">{cat.count} items</span>
        </button>
      ))}
    </div>
  );
}
