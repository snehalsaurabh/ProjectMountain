import Link from "next/link";
import { cn } from "@/lib/utils/cn";

interface CtaButtonProps {
  href: string;
  children: React.ReactNode;
  variant?: "primary" | "ghost" | "text";
  className?: string;
}

export function CtaButton({
  href,
  children,
  variant = "primary",
  className,
}: CtaButtonProps) {
  return (
    <Link
      href={href}
      className={cn(
        "inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.18em] transition-all duration-300 sm:gap-3 sm:text-sm sm:tracking-[0.2em]",
        variant === "primary" &&
          "bg-expedition-gold px-6 py-3.5 text-snow-white hover:bg-expedition-gold-light sm:px-8 sm:py-4",
        variant === "ghost" &&
          "border border-border-light px-6 py-3.5 text-slate-charcoal hover:border-expedition-gold hover:text-expedition-gold sm:px-8 sm:py-4",
        variant === "text" &&
          "text-expedition-gold hover:text-expedition-gold-light",
        className
      )}
    >
      {children}
      <span aria-hidden="true">→</span>
    </Link>
  );
}
