import Image from "next/image";
import { cn } from "@/lib/utils/cn";

interface SectionHeroProps {
  imageSrc: string;
  children: React.ReactNode;
  className?: string;
  imageClassName?: string;
  minHeight?: string;
}

export function SectionHero({
  imageSrc,
  children,
  className,
  imageClassName,
  minHeight = "min-h-[48vh]",
}: SectionHeroProps) {
  return (
    <div
      className={cn(
        "relative overflow-hidden",
        minHeight,
        "min-h-[320px] sm:min-h-[42vh] md:min-h-[48vh]",
        className
      )}
    >
      <div className="absolute inset-0">
        <Image
          src={imageSrc}
          alt=""
          fill
          className={cn("object-cover object-center", imageClassName)}
          sizes="100vw"
          priority={false}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-alpine-white/95 via-alpine-white/70 to-alpine-white/20 sm:via-alpine-white/55 sm:to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-alpine-white/40 via-transparent to-transparent sm:hidden" />
      </div>

      <div className="relative z-10 flex h-full min-h-[inherit] items-end section-padding !pb-8 !pt-24 sm:!pb-10 sm:!pt-28 md:!pb-12">
        {children}
      </div>
    </div>
  );
}
