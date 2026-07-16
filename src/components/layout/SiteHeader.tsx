"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { SiteLogo } from "@/components/layout/SiteLogo";
import { MobileNav, NAV_LINKS } from "@/components/layout/MobileNav";
import { cn } from "@/lib/utils/cn";

interface SiteHeaderProps {
  siteName: string;
  tagline: string;
}

export function SiteHeader({ siteName, tagline }: SiteHeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("");
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sectionIds = NAV_LINKS.map((l) => l.href.slice(1));
    const observers: IntersectionObserver[] = [];

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (!el) return;

      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            setActiveSection(id);
          }
        },
        { rootMargin: "-40% 0px -50% 0px", threshold: 0 }
      );

      observer.observe(el);
      observers.push(observer);
    });

    return () => observers.forEach((o) => o.disconnect());
  }, []);

  return (
    <>
      <header
        className={cn(
          "fixed left-0 right-0 top-0 z-40 transition-all duration-300",
          scrolled
            ? "border-b border-border-light/60 bg-alpine-white/90 backdrop-blur-md"
            : "border-b border-transparent bg-alpine-white/55 backdrop-blur-sm"
        )}
      >
        <nav
          aria-label="Main navigation"
          className="flex w-full items-center justify-between gap-3 px-4 py-3.5 sm:gap-4 sm:px-6 md:px-8 lg:px-12 xl:px-16"
        >
          <Link href="#hero" className="group flex min-w-0 shrink items-center gap-2 sm:gap-2.5">
            <SiteLogo className="h-6 w-6 shrink-0 text-expedition-gold transition-transform group-hover:scale-105 sm:h-7 sm:w-7" />
            <div className="min-w-0">
              <span className="block truncate font-sans text-[11px] font-semibold uppercase tracking-[0.1em] text-slate-charcoal sm:text-xs md:text-sm md:tracking-[0.12em]">
                {siteName}
              </span>
              <span className="hidden truncate text-[9px] uppercase tracking-[0.14em] text-text-muted sm:block sm:text-[10px]">
                {tagline}
              </span>
            </div>
          </Link>

          <div className="flex shrink-0 items-center gap-3 md:gap-4 lg:gap-6">
            <ul className="hidden items-center gap-3 md:flex lg:gap-5 xl:gap-7">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className={cn(
                      "whitespace-nowrap text-[9px] uppercase tracking-[0.14em] transition-colors lg:text-[10px] lg:tracking-[0.18em] xl:text-[11px]",
                      activeSection === link.href.slice(1)
                        ? "text-expedition-gold"
                        : "text-mountain-blue hover:text-expedition-gold"
                    )}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>

            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-border-light text-slate-charcoal transition-colors hover:border-expedition-gold hover:text-expedition-gold sm:h-10 sm:w-10"
              aria-label="Open menu"
            >
              <span className="flex flex-col gap-1">
                <span className="block h-px w-4 bg-current" />
                <span className="block h-px w-4 bg-current" />
                <span className="block h-px w-4 bg-current" />
              </span>
            </button>
          </div>
        </nav>
      </header>

      <MobileNav
        open={mobileOpen}
        onClose={() => setMobileOpen(false)}
        activeSection={activeSection}
      />
    </>
  );
}
