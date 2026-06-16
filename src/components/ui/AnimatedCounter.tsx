"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import type { Achievement } from "@/lib/content/types";
import { cn } from "@/lib/utils/cn";

interface AnimatedCounterProps {
  achievement: Achievement;
  className?: string;
}

export function AnimatedCounter({ achievement, className }: AnimatedCounterProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-10%" });
  const reducedMotion = useReducedMotion();
  const [displayValue, setDisplayValue] = useState(0);

  useEffect(() => {
    if (!isInView) return;

    if (reducedMotion) {
      setDisplayValue(achievement.value);
      return;
    }

    const duration = 2000;
    const start = performance.now();

    const animate = (now: number) => {
      const elapsed = now - start;
      const progress = Math.min(1, elapsed / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplayValue(Math.round(achievement.value * eased));

      if (progress < 1) {
        requestAnimationFrame(animate);
      }
    };

    requestAnimationFrame(animate);
  }, [isInView, achievement.value, reducedMotion]);

  const formatted =
    achievement.value >= 1000
      ? displayValue.toLocaleString()
      : String(displayValue);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 24 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className={cn("text-center", className)}
    >
      <p className="font-display text-5xl text-summit-gold md:text-6xl lg:text-7xl">
        {formatted}
        {achievement.suffix && (
          <span className="text-3xl text-summit-gold-light md:text-4xl">
            {achievement.suffix}
          </span>
        )}
      </p>
      <p className="mt-3 text-sm uppercase tracking-[0.2em] text-snow-muted">
        {achievement.label}
      </p>
    </motion.div>
  );
}
