"use client";

import { AltitudeMeter } from "@/components/effects/AltitudeMeter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteLogo } from "@/components/layout/SiteLogo";
import { SkipLink } from "@/components/layout/SkipLink";
import { ScrollNarrativeController } from "@/hooks/useScrollNarrative";
import type { SiteSettings } from "@/lib/content/types";
import Link from "next/link";

interface PageShellProps {
  settings: SiteSettings;
  children: React.ReactNode;
}

function SocialIcon({ platform }: { platform: string }) {
  if (platform === "instagram") {
    return (
      <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor" aria-hidden="true">
        <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
      </svg>
    );
  }
  if (platform === "youtube") {
    return (
      <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor" aria-hidden="true">
        <path d="M23.498 6.186a3.016 3.016 0 00-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 00.502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 002.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 002.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
      <path d="M4 4h16v16H4z" strokeLinejoin="round" />
      <path d="M4 8l8 5 8-5" />
    </svg>
  );
}

export function PageShell({ settings, children }: PageShellProps) {
  return (
    <>
      <SkipLink />
      <ScrollNarrativeController />
      <SiteHeader siteName={settings.siteName} tagline={settings.tagline} />
      <AltitudeMeter />
      <main id="main-content">{children}</main>
      <footer className="border-t border-border-light bg-alpine-white px-5 py-10 sm:px-8 sm:py-12 md:px-12 lg:px-20">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-8 text-center md:flex-row md:text-left">
          <div className="flex flex-col items-center gap-3 sm:flex-row">
            <SiteLogo className="h-6 w-6 text-expedition-gold" />
            <p className="text-xs text-text-muted">
              &copy; {new Date().getFullYear()} {settings.siteName}. All rights reserved.
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-4 text-xs text-text-muted sm:gap-6">
            <Link href="#" className="hover:text-expedition-gold">
              Privacy Policy
            </Link>
            <span className="hidden text-border-light sm:inline">|</span>
            <Link href="#" className="hover:text-expedition-gold">
              Terms
            </Link>
            <span className="hidden text-border-light sm:inline">|</span>
            <Link href="#" className="hover:text-expedition-gold">
              Media Kit
            </Link>
          </div>

          <div className="flex items-center gap-4">
            {settings.social.map((link) => (
              <a
                key={link.platform}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-mountain-blue transition-colors hover:text-expedition-gold"
                aria-label={link.label}
              >
                <SocialIcon platform={link.platform} />
              </a>
            ))}
          </div>
        </div>
      </footer>
    </>
  );
}
