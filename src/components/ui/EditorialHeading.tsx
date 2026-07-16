import { cn } from "@/lib/utils/cn";

interface EditorialHeadingProps {
  id?: string;
  eyebrow?: string;
  title: string;
  subtitle?: string;
  align?: "left" | "center";
  size?: "default" | "hero" | "large";
  className?: string;
}

export function EditorialHeading({
  id,
  eyebrow,
  title,
  subtitle,
  align = "left",
  size = "default",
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
      {eyebrow && <p className="eyebrow">{eyebrow}</p>}
      <h2
        id={id}
        className={cn(
          "font-display leading-[1.05] text-slate-charcoal",
          size === "default" && "text-3xl md:text-5xl lg:text-6xl",
          size === "large" && "text-3xl sm:text-4xl md:text-6xl lg:text-7xl",
          size === "hero" && "text-4xl sm:text-5xl md:text-7xl lg:text-8xl"
        )}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className={cn(
            "max-w-2xl text-base leading-relaxed text-mountain-blue sm:text-lg md:text-xl",
            align === "center" && "mx-auto"
          )}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}
