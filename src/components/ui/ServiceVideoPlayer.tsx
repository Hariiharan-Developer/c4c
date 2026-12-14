"use client";

import { useState } from "react";
import Image from "next/image";
import type { ServiceVideoClip } from "@/types";

interface ServiceVideoPlayerProps {
  clips: ServiceVideoClip[];
  poster: string;
  alt: string;
}

export function ServiceVideoPlayer({ clips, poster, alt }: ServiceVideoPlayerProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const currentClip = clips[activeIndex] ?? clips[0];

  if (!currentClip) {
    return null;
  }

  const handleNext = () => {
    if (clips.length <= 1) return;
    setActiveIndex((prev) => (prev + 1) % clips.length);
  };

  return (
    <div className="relative aspect-video w-full overflow-hidden rounded-2xl bg-navy">
      <video
        key={currentClip.src}
        src={currentClip.src}
        poster={poster || undefined}
        autoPlay
        muted
        playsInline
        loop={clips.length === 1}
        preload="metadata"
        onEnded={handleNext}
        aria-label={alt}
        className="h-full w-full object-cover motion-reduce:hidden"
      />

      {poster && (
        <Image
          src={poster}
          alt={alt}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="hidden object-cover motion-reduce:block"
        />
      )}
    </div>
  );
}
