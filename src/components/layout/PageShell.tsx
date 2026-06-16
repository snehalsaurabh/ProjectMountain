"use client";

import { AltitudeMeter } from "@/components/effects/AltitudeMeter";
import { FogLayer } from "@/components/effects/FogLayer";
import { WindParticles } from "@/components/effects/WindParticles";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SkipLink } from "@/components/layout/SkipLink";
import { ScrollNarrativeController } from "@/hooks/useScrollNarrative";
import type { SiteSettings } from "@/lib/content/types";

interface PageShellProps {
  settings: SiteSettings;
  children: React.ReactNode;
}

export function PageShell({ settings, children }: PageShellProps) {
  return (
    <>
      <SkipLink />
      <ScrollNarrativeController />
      <SiteHeader siteName={settings.siteName} />
      <AltitudeMeter />
      <WindParticles />
      <div className="pointer-events-none fixed inset-0 z-[5]" aria-hidden="true">
        <FogLayer intensity="light" />
      </div>
      <main id="main-content">{children}</main>
      <footer className="border-t border-snow/5 px-6 py-8 text-center text-xs text-snow-muted md:px-12">
        <p>
          &copy; {new Date().getFullYear()} {settings.siteName}. All rights reserved.
        </p>
      </footer>
    </>
  );
}
