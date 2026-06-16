"use client";

import { useEffect } from "react";
import Link from "next/link";
import { cn } from "@/lib/utils/cn";

const NAV_LINKS = [
  { href: "#journey", label: "Journey" },
  { href: "#expeditions", label: "Expeditions" },
  { href: "#logbook", label: "Logbook" },
  { href: "#gear", label: "Gear" },
  { href: "#contact", label: "Contact" },
];

interface MobileNavProps {
  open: boolean;
  onClose: () => void;
  activeSection: string;
}

export function MobileNav({ open, onClose, activeSection }: MobileNavProps) {
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 md:hidden">
      <button
        type="button"
        className="absolute inset-0 bg-slate-charcoal/40 backdrop-blur-sm"
        onClick={onClose}
        aria-label="Close menu"
      />
      <nav
        aria-label="Mobile navigation"
        className="absolute right-0 top-0 flex h-full w-72 flex-col bg-alpine-white px-8 py-24 shadow-xl"
      >
        <ul className="space-y-6">
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                onClick={onClose}
                className={cn(
                  "text-sm uppercase tracking-[0.25em] transition-colors",
                  activeSection === link.href.slice(1)
                    ? "text-expedition-gold"
                    : "text-slate-charcoal hover:text-expedition-gold"
                )}
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  );
}

export { NAV_LINKS };
