"use client";

import { useEffect, useRef, useState } from "react";
import { formatStatNumber } from "@/lib/format";

interface CountUpProps {
  value: number;
  prefix?: string;
  suffix?: string;
  decimals?: number;
  durationMs?: number;
  className?: string;
}

/**
 * Animated count-up that renders the final value immediately on SSR/no-JS
 * for SEO, then animates from 0 once scrolled into view (respecting reduced motion).
 */
export function CountUp({
  value,
  prefix = "",
  suffix = "",
  decimals = 0,
  durationMs = 1100,
  className,
}: CountUpProps) {
  const [displayValue, setDisplayValue] = useState<number>(value);
  const ref = useRef<HTMLSpanElement | null>(null);
  const hasAnimated = useRef(false);

  useEffect(() => {
    const node = ref.current;
    if (!node || typeof window === "undefined") {
      return;
    }

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion || !("IntersectionObserver" in window)) {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry?.isIntersecting || hasAnimated.current) {
          return;
        }
        hasAnimated.current = true;
        observer.disconnect();

        const startTime = performance.now();
        const step = (now: number) => {
          const progress = Math.min((now - startTime) / durationMs, 1);
          const eased = 1 - Math.pow(1 - progress, 3);
          const current = value * eased;
          setDisplayValue(
            decimals > 0
              ? Number(current.toFixed(decimals))
              : Math.round(current)
          );

          if (progress < 1) {
            requestAnimationFrame(step);
          } else {
            setDisplayValue(value);
          }
        };

        requestAnimationFrame(step);
      },
      { threshold: 0.25 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [value, decimals, durationMs]);

  return (
    <span ref={ref} className={className}>
      {prefix}
      {formatStatNumber(displayValue, decimals)}
      {suffix}
    </span>
  );
}
