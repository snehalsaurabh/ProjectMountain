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
  minHeight = "min-h-[70vh]",
}: SectionHeroProps) {
  return (
    <div className={cn("relative overflow-hidden", minHeight, className)}>
      <div className="absolute inset-0">
        <Image
          src={imageSrc}
          alt=""
          fill
          className={cn("object-cover", imageClassName)}
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-alpine-white/90 via-alpine-white/60 to-transparent" />
      </div>
      <div className="relative z-10 flex h-full items-end section-padding">
        {children}
      </div>
    </div>
  );
}
