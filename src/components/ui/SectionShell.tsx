import { cn } from "@/lib/utils/cn";

interface SectionShellProps {
  id?: string;
  children: React.ReactNode;
  className?: string;
  ariaLabelledBy?: string;
}

export function SectionShell({
  id,
  children,
  className,
  ariaLabelledBy,
}: SectionShellProps) {
  return (
    <section
      id={id}
      aria-labelledby={ariaLabelledBy}
      className={cn("section-padding relative", className)}
    >
      {children}
    </section>
  );
}
