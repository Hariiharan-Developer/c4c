import { Star } from "lucide-react";
import { cn } from "@/lib/utils";

interface RatingProps {
  value: number;
  max?: number;
  className?: string;
}

export function Rating({ value, max = 5, className }: RatingProps) {
  return (
    <div
      className={cn("inline-flex items-center gap-1", className)}
      aria-label={`Rated ${value} out of ${max} stars`}
    >
      {Array.from({ length: max }).map((_, idx) => {
        const starPosition = idx + 1;
        const isFull = value >= starPosition;
        const isHalf = !isFull && value >= starPosition - 0.5;

        if (isHalf) {
          return (
            <span key={idx} className="relative inline-flex h-4 w-4">
              <Star
                className="h-4 w-4 text-border"
                aria-hidden="true"
              />
              <span className="absolute inset-y-0 left-0 w-1/2 overflow-hidden">
                <Star
                  className="h-4 w-4 fill-star text-star"
                  aria-hidden="true"
                />
              </span>
            </span>
          );
        }

        return (
          <Star
            key={idx}
            className={cn(
              "h-4 w-4",
              isFull ? "fill-star text-star" : "text-border"
            )}
            aria-hidden="true"
          />
        );
      })}
    </div>
  );
}
