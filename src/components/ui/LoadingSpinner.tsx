import Image from "next/image";
import { assetImages, siteConfig } from "@/assets";
import { cn } from "@/lib/utils";

interface LoadingSpinnerProps {
  label?: string;
  className?: string;
}

export function LoadingSpinner({
  label = "Preparing your doorstep car care…",
  className,
}: LoadingSpinnerProps) {
  return (
    <div
      className={cn(
        "flex flex-col items-center justify-center gap-5 px-6 text-center",
        className
      )}
      role="status"
      aria-label={label}
    >
      <div className="relative flex flex-col items-center">
        <Image
          src={assetImages.loadingLogo}
          alt={`${siteConfig.displayName} loading`}
          width={970}
          height={393}
          priority
          unoptimized
          className="h-16 w-auto object-contain sm:h-20"
        />
      </div>

      {/* Sleek animated progress bar */}
      <div className="h-1.5 w-48 overflow-hidden rounded-full bg-light-blue sm:w-56">
        <div className="animate-loading-bar h-full w-1/2 rounded-full bg-gradient-to-r from-primary via-secondary to-primary" />
      </div>

      {label && (
        <p className="text-xs font-semibold tracking-wide text-muted sm:text-sm">
          {label}
        </p>
      )}
    </div>
  );
}
