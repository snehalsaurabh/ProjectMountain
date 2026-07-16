"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import type { LogbookEntry } from "@/lib/content/types";
import { SectionShell } from "@/components/ui/SectionShell";
import { EditorialHeading } from "@/components/ui/EditorialHeading";
import { useRevealVariants } from "@/hooks/useInViewReveal";

interface LogbookSectionProps {
  entries: LogbookEntry[];
}

export function LogbookSection({ entries }: LogbookSectionProps) {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [readProgress, setReadProgress] = useState(0);
  const variants = useRevealVariants();

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const handleScroll = () => {
      const rect = section.getBoundingClientRect();
      const sectionHeight = section.offsetHeight;
      const viewportHeight = window.innerHeight;
      const scrolled = -rect.top;
      const total = sectionHeight - viewportHeight;
      setReadProgress(total > 0 ? Math.min(1, Math.max(0, scrolled / total)) : 0);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <SectionShell id="logbook" ariaLabelledBy="logbook-heading">
      <div ref={sectionRef} className="relative mx-auto max-w-7xl">
        <div
          className="absolute left-0 top-0 hidden h-full w-px bg-border-light md:block"
          aria-hidden="true"
        >
          <div
            className="w-full bg-expedition-gold transition-all duration-150"
            style={{ height: `${readProgress * 100}%` }}
          />
        </div>

        <EditorialHeading
          id="logbook-heading"
          eyebrow="Logbook"
          title="Field notes from the ascent"
          subtitle="Personal stories, lessons, and memories from life above the clouds."
          className="mb-10 sm:mb-12 md:mb-16 md:pl-8"
        />

        <div className="space-y-12 sm:space-y-16 md:space-y-20 md:pl-8">
          {entries.map((entry, index) => (
            <motion.article
              key={entry.slug}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-10%" }}
              variants={variants}
              transition={{ delay: index * 0.05 }}
              className="grid gap-8 sm:gap-10 lg:grid-cols-2 lg:gap-16"
            >
              <div className="relative">
                <div className="relative aspect-[4/3] overflow-hidden">
                  <Image
                    src={entry.image}
                    alt={entry.title}
                    fill
                    className="object-cover"
                    sizes="(max-width: 1024px) 100vw, 50vw"
                  />
                </div>
              </div>

              <div className="relative">
                <div
                  className="absolute -left-4 top-0 bottom-0 hidden w-px bg-border-light opacity-50 sm:block"
                  style={{
                    backgroundImage:
                      "repeating-linear-gradient(to bottom, transparent, transparent 8px, #e8e4de 8px, #e8e4de 9px)",
                  }}
                  aria-hidden="true"
                />
                <p className="text-[10px] uppercase tracking-[0.25em] text-expedition-gold sm:text-xs">
                  {entry.date}
                </p>
                <h3 className="mt-3 font-display text-2xl text-slate-charcoal sm:mt-4 sm:text-3xl md:text-4xl">
                  {entry.title}
                </h3>
                <p className="mt-3 text-base leading-relaxed text-mountain-blue sm:mt-4 sm:text-lg">
                  {entry.excerpt}
                </p>
                <p className="mt-4 text-sm leading-relaxed text-mountain-blue sm:mt-6 sm:text-base">
                  {entry.body}
                </p>
                {entry.handwrittenNote && (
                  <p className="mt-6 font-handwritten text-xl text-expedition-gold sm:mt-8 sm:text-2xl">
                    {entry.handwrittenNote}
                  </p>
                )}
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </SectionShell>
  );
}
