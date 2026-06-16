import Link from "next/link";
import { cn } from "@/lib/utils/cn";

interface CtaButtonProps {
  href: string;
  children: React.ReactNode;
  variant?: "primary" | "ghost";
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
        "inline-flex items-center gap-3 px-8 py-4 text-sm font-medium uppercase tracking-[0.2em] transition-all duration-300",
        variant === "primary" &&
          "border border-summit-gold/60 bg-summit-gold/10 text-summit-gold hover:border-summit-gold hover:bg-summit-gold/20",
        variant === "ghost" &&
          "border border-snow/20 text-snow hover:border-snow/40 hover:bg-snow/5",
        className
      )}
    >
      {children}
      <span aria-hidden="true" className="text-summit-gold">
        →
      </span>
    </Link>
  );
}
