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
        "inline-flex items-center gap-3 text-sm font-medium uppercase tracking-[0.2em] transition-all duration-300",
        variant === "primary" &&
          "bg-expedition-gold px-8 py-4 text-snow-white hover:bg-expedition-gold-light",
        variant === "ghost" &&
          "border border-border-light px-8 py-4 text-slate-charcoal hover:border-expedition-gold hover:text-expedition-gold",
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
