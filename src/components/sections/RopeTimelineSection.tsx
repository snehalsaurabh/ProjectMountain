"use client";

import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import type { TimelineMilestone } from "@/lib/content/types";
import { SectionShell } from "@/components/ui/SectionShell";
import { EditorialHeading } from "@/components/ui/EditorialHeading";
import { gsap, registerGsapPlugins } from "@/lib/animations/gsap";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { useRevealVariants } from "@/hooks/useInViewReveal";

interface RopeTimelineSectionProps {
  milestones: TimelineMilestone[];
}

export function RopeTimelineSection({ milestones }: RopeTimelineSectionProps) {
  const sectionRef = useRef<HTMLDivElement>(null);
  const ropeRef = useRef<SVGPathElement>(null);
  const reducedMotion = useReducedMotion();
  const variants = useRevealVariants();

  useEffect(() => {
    if (reducedMotion || !sectionRef.current || !ropeRef.current) return;

    registerGsapPlugins();

    const path = ropeRef.current;
    const length = path.getTotalLength();
    path.style.strokeDasharray = String(length);
    path.style.strokeDashoffset = String(length);

    const ctx = gsap.context(() => {
      gsap.to(path, {
        strokeDashoffset: 0,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 60%",
          end: "bottom 40%",
          scrub: 0.5,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion, milestones]);

  return (
    <SectionShell id="timeline" ariaLabelledBy="timeline-heading">
      <div ref={sectionRef} className="mx-auto max-w-4xl">
        <EditorialHeading
          id="timeline-heading"
          eyebrow="The Ascent"
          title="Expedition Timeline"
          subtitle="Each knot in the rope marks a moment that changed everything."
          align="center"
          className="mb-20"
        />

        <div className="relative">
          {/* Rope SVG */}
          <svg
            className="absolute left-4 top-0 hidden h-full w-8 md:left-1/2 md:block md:-translate-x-1/2"
            viewBox="0 0 8 800"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <path
              ref={ropeRef}
              d="M4 0 Q6 100 4 200 Q2 300 4 400 Q6 500 4 600 Q2 700 4 800"
              fill="none"
              stroke="rgba(212, 168, 83, 0.4)"
              strokeWidth="2"
              strokeLinecap="round"
            />
          </svg>

          <div className="space-y-16 md:space-y-24">
            {milestones.map((milestone, index) => (
              <motion.div
                key={milestone.year}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-10%" }}
                variants={variants}
                transition={{ delay: index * 0.1 }}
                className={`relative flex flex-col gap-4 md:w-[calc(50%-2rem)] ${
                  index % 2 === 0
                    ? "md:mr-auto md:pr-12 md:text-right"
                    : "md:ml-auto md:pl-12 md:text-left"
                }`}
              >
                <div
                  className={`absolute top-2 hidden h-3 w-3 rounded-full border-2 border-summit-gold bg-mountain-950 md:block ${
                    index % 2 === 0 ? "right-0 translate-x-[calc(50%+1rem)]" : "left-0 -translate-x-[calc(50%+1rem)]"
                  }`}
                  aria-hidden="true"
                />
                <span className="font-display text-3xl text-summit-gold">
                  {milestone.year}
                </span>
                <h3 className="font-display text-2xl text-snow">
                  {milestone.title}
                </h3>
                {milestone.elevation > 0 && (
                  <p className="text-sm uppercase tracking-[0.2em] text-snow-muted">
                    {milestone.elevation.toLocaleString()}m
                  </p>
                )}
                <p className="text-snow-muted leading-relaxed">
                  {milestone.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </SectionShell>
  );
}
