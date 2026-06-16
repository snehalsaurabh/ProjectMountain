import { cn } from "@/lib/utils/cn";

interface EditorialHeadingProps {
  id?: string;
  eyebrow?: string;
  title: string;
  subtitle?: string;
  align?: "left" | "center";
  className?: string;
}

export function EditorialHeading({
  id,
  eyebrow,
  title,
  subtitle,
  align = "left",
  className,
}: EditorialHeadingProps) {
  return (
    <div
      className={cn(
        "editorial-spacing max-w-3xl",
        align === "center" && "mx-auto text-center",
        className
      )}
    >
      {eyebrow && (
        <p className="text-xs font-medium uppercase tracking-[0.3em] text-summit-gold">
          {eyebrow}
        </p>
      )}
      <h2
        id={id}
        className="font-display text-4xl leading-tight text-snow md:text-5xl lg:text-6xl"
      >
        {title}
      </h2>
      {subtitle && (
        <p className="max-w-2xl text-lg leading-relaxed text-snow-muted md:text-xl">
          {subtitle}
        </p>
      )}
    </div>
  );
}
