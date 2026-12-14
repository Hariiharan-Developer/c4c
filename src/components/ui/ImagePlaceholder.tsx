import Image from "next/image";
import { Car, ImageIcon, MapPin, Sparkles, Users } from "lucide-react";
import { cn } from "@/lib/utils";

export type PlaceholderIconType = "car" | "sparkles" | "users" | "map" | "image";

interface ImagePlaceholderProps {
  src?: string;
  alt: string;
  label?: string;
  aspectRatio?: "16/9" | "4/3" | "3/2" | "1/1";
  icon?: PlaceholderIconType;
  sizes?: string;
  priority?: boolean;
  darkSurface?: boolean;
  className?: string;
}

const aspectClasses: Record<NonNullable<ImagePlaceholderProps["aspectRatio"]>, string> = {
  "16/9": "aspect-video",
  "4/3": "aspect-[4/3]",
  "3/2": "aspect-[3/2]",
  "1/1": "aspect-square",
};

function renderIcon(icon: PlaceholderIconType, darkSurface: boolean) {
  const iconClass = cn(
    "h-9 w-9 sm:h-11 sm:w-11",
    darkSurface ? "text-white/85" : "text-primary"
  );

  switch (icon) {
    case "car":
      return <Car className={iconClass} aria-hidden="true" />;
    case "sparkles":
      return <Sparkles className={iconClass} aria-hidden="true" />;
    case "users":
      return <Users className={iconClass} aria-hidden="true" />;
    case "map":
      return <MapPin className={iconClass} aria-hidden="true" />;
    default:
      return <ImageIcon className={iconClass} aria-hidden="true" />;
  }
}

/**
 * Reusable image wrapper:
 * - Renders `next/image` when a non-empty `src` is provided in `/src/assets/images`.
 * - Renders a clean blue-tinted placeholder card with an icon and aspect ratio otherwise.
 */
export function ImagePlaceholder({
  src,
  alt,
  label,
  aspectRatio = "16/9",
  icon = "car",
  sizes = "(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw",
  priority = false,
  darkSurface = false,
  className,
}: ImagePlaceholderProps) {
  const hasImage = Boolean(src && src.trim().length > 0);

  if (hasImage && src) {
    return (
      <div
        className={cn(
          "relative overflow-hidden rounded-2xl bg-light-blue",
          aspectClasses[aspectRatio],
          className
        )}
      >
        <Image
          src={src}
          alt={alt}
          fill
          sizes={sizes}
          priority={priority}
          loading={priority ? "eager" : "lazy"}
          className="object-cover"
        />
      </div>
    );
  }

  return (
    <div
      role="img"
      aria-label={alt}
      className={cn(
        "relative flex flex-col items-center justify-center overflow-hidden rounded-2xl border p-6 text-center",
        aspectClasses[aspectRatio],
        darkSurface
          ? "border-white/15 bg-gradient-to-br from-navy-soft via-primary/25 to-navy"
          : "border-border bg-gradient-to-br from-light-blue via-background to-primary/10",
        className
      )}
    >
      <div
        className={cn(
          "flex h-16 w-16 items-center justify-center rounded-2xl shadow-sm sm:h-20 sm:w-20",
          darkSurface ? "bg-white/10 backdrop-blur-sm" : "bg-card"
        )}
      >
        {renderIcon(icon, darkSurface)}
      </div>
      {label && (
        <span
          className={cn(
            "mt-3 text-xs font-semibold tracking-wide sm:text-sm",
            darkSurface ? "text-white/85" : "text-heading"
          )}
        >
          {label}
        </span>
      )}
    </div>
  );
}
