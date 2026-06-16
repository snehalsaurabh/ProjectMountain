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
      <header className="fixed left-0 right-0 top-0 z-40 border-b border-border-light/60 bg-alpine-white/90 backdrop-blur-md">
        <nav
          aria-label="Main navigation"
          className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 md:px-12 lg:px-20"
        >
          <Link href="#" className="group flex items-center gap-3">
            <SiteLogo className="h-7 w-7 text-expedition-gold transition-transform group-hover:scale-105" />
            <div>
              <span className="block font-sans text-sm font-semibold uppercase tracking-[0.15em] text-slate-charcoal">
                {siteName}
              </span>
              <span className="hidden text-[10px] uppercase tracking-[0.2em] text-text-muted sm:block">
                {tagline}
              </span>
            </div>
          </Link>

          <ul className="hidden items-center gap-8 md:flex">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className={cn(
                    "text-[11px] uppercase tracking-[0.2em] transition-colors",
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
            className="flex h-10 w-10 items-center justify-center rounded-full border border-border-light text-slate-charcoal md:hidden"
            aria-label="Open menu"
          >
            <span className="flex flex-col gap-1">
              <span className="block h-px w-4 bg-current" />
              <span className="block h-px w-4 bg-current" />
            </span>
          </button>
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
