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

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50">
      <button
        type="button"
        className="absolute inset-0 bg-slate-charcoal/40 backdrop-blur-sm"
        onClick={onClose}
        aria-label="Close menu"
      />
      <nav
        aria-label="Mobile navigation"
        className="absolute right-0 top-0 flex h-full w-[min(100%,20rem)] flex-col bg-alpine-white px-8 py-24 shadow-xl"
      >
        <button
          type="button"
          onClick={onClose}
          className="absolute right-6 top-6 flex h-10 w-10 items-center justify-center rounded-full border border-border-light text-slate-charcoal"
          aria-label="Close menu"
        >
          <span className="relative block h-3 w-3">
            <span className="absolute left-0 top-1/2 block h-px w-full rotate-45 bg-current" />
            <span className="absolute left-0 top-1/2 block h-px w-full -rotate-45 bg-current" />
          </span>
        </button>
        <ul className="space-y-6">
          <li>
            <Link
              href="#hero"
              onClick={onClose}
              className="text-sm uppercase tracking-[0.25em] text-slate-charcoal transition-colors hover:text-expedition-gold"
            >
              Home
            </Link>
          </li>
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
