"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { cn } from "@/lib/utils/cn";

const NAV_LINKS = [
  { href: "#base-camp", label: "Base Camp" },
  { href: "#timeline", label: "Timeline" },
  { href: "#logbook", label: "Logbook" },
  { href: "#gear", label: "Gear" },
  { href: "#contact", label: "Contact" },
];

export function SiteHeader({ siteName }: { siteName: string }) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setVisible(window.scrollY > window.innerHeight * 0.6);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed left-0 right-0 top-0 z-40 transition-all duration-500",
        visible
          ? "translate-y-0 border-b border-snow/5 bg-mountain-950/80 backdrop-blur-md"
          : "-translate-y-full"
      )}
    >
      <nav
        aria-label="Main navigation"
        className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 md:px-12"
      >
        <Link
          href="#"
          className="font-display text-lg text-snow transition-colors hover:text-summit-gold"
        >
          {siteName}
        </Link>
        <ul className="hidden items-center gap-8 md:flex">
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                className="text-xs uppercase tracking-[0.2em] text-snow-muted transition-colors hover:text-summit-gold"
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
