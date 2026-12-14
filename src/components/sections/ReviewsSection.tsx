"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import {
  Building2,
  ChevronLeft,
  ChevronRight,
  Clock,
  ExternalLink,
  MapPin,
  MessageSquarePlus,
  Navigation,
  PhoneCall,
  Quote,
} from "lucide-react";
import { siteConfig } from "@/assets";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Container } from "@/components/ui/Container";
import { Rating } from "@/components/ui/Rating";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { buildTelLink } from "@/lib/phone";
import { cn } from "@/lib/utils";
import type { Review } from "@/types";

interface ReviewsSectionProps {
  reviews: Review[];
}

export function ReviewsSection({ reviews }: ReviewsSectionProps) {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const { googleBusiness, displayName, address, workingHours, phoneDisplay } = siteConfig;

  const scrollToIndex = useCallback(
    (index: number) => {
      const el = trackRef.current;
      if (!el || reviews.length === 0) return;
      const safeIndex = ((index % reviews.length) + reviews.length) % reviews.length;
      setActiveIndex(safeIndex);
      el.scrollTo({
        left: safeIndex * el.clientWidth,
        behavior: "smooth",
      });
    },
    [reviews.length]
  );

  useEffect(() => {
    if (isPaused || reviews.length <= 1 || typeof window === "undefined") {
      return;
    }

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion) {
      return;
    }

    const timer = window.setInterval(() => {
      scrollToIndex(activeIndex + 1);
    }, 4500);

    return () => window.clearInterval(timer);
  }, [activeIndex, isPaused, reviews.length, scrollToIndex]);

  const handleScrollSync = () => {
    const el = trackRef.current;
    if (!el || el.clientWidth === 0) return;
    const idx = Math.round(el.scrollLeft / el.clientWidth);
    if (idx !== activeIndex && idx >= 0 && idx < reviews.length) {
      setActiveIndex(idx);
    }
  };

  return (
    <section id="reviews" className="bg-background py-16 sm:py-20">
      <Container>
        <SectionHeading
          eyebrow="Google Business Profile"
          title="What Our Customers Say"
          subtitle="See what our customers are saying about our doorstep car wash service."
        />

        <div className="mt-10 grid grid-cols-1 items-stretch gap-6 lg:grid-cols-12 lg:gap-8">
          {/* Left Side: Distinct Navy Single-Card Horizontal Auto-Scroll Reviews */}
          <div
            className="min-w-0 lg:col-span-5"
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
            onFocusCapture={() => setIsPaused(true)}
            onBlurCapture={() => setIsPaused(false)}
          >
            <div className="relative flex h-full flex-col justify-between overflow-hidden rounded-2xl bg-navy p-6 text-white shadow-[var(--shadow-card)] sm:p-7">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-20 -right-16 h-52 w-52 rounded-full bg-primary/25 blur-3xl"
              />

              <div className="relative z-10">
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2.5">
                    <span
                      aria-hidden="true"
                      className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary text-base font-extrabold text-white"
                    >
                      G
                    </span>
                    <span className="text-base font-bold text-white">
                      Google Reviews
                    </span>
                  </div>

                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => scrollToIndex(activeIndex - 1)}
                      aria-label="Previous review"
                      className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-white/20 bg-white/10 text-white transition-colors hover:bg-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                    >
                      <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      onClick={() => scrollToIndex(activeIndex + 1)}
                      aria-label="Next review"
                      className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-white/20 bg-white/10 text-white transition-colors hover:bg-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                    >
                      <ChevronRight className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>
                </div>

                {/* Single-card horizontal snap slider */}
                <div
                  ref={trackRef}
                  onScroll={handleScrollSync}
                  role="region"
                  aria-label="Customer reviews slider"
                  tabIndex={0}
                  className="no-scrollbar mt-5 flex snap-x snap-mandatory overflow-x-auto scroll-smooth focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                >
                  {reviews.map((review) => {
                    const initials = review.name
                      .split(/[\s.]+/)
                      .filter(Boolean)
                      .map((part) => part[0])
                      .join("")
                      .slice(0, 2)
                      .toUpperCase();

                    return (
                      <article
                        key={review.id}
                        className="flex w-full shrink-0 snap-center flex-col justify-between rounded-2xl border border-white/15 bg-navy-soft/90 p-5"
                      >
                        <div>
                          <div className="flex items-center justify-between gap-2">
                            <Rating value={review.rating} />
                            <Quote
                              className="h-5 w-5 text-secondary/70"
                              aria-hidden="true"
                            />
                          </div>

                          <p className="mt-4 text-sm leading-relaxed text-white/90 sm:text-base">
                            &ldquo;{review.text}&rdquo;
                          </p>
                        </div>

                        <div className="mt-6 flex items-center gap-3 border-t border-white/10 pt-4">
                          <div
                            aria-hidden="true"
                            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary text-xs font-bold text-white"
                          >
                            {initials}
                          </div>
                          <div className="truncate text-sm font-bold text-white">
                            {review.name}
                          </div>
                        </div>
                      </article>
                    );
                  })}
                </div>

                {/* Pagination dots */}
                <div className="mt-4 flex items-center justify-center gap-1.5">
                  {reviews.map((review, index) => (
                    <button
                      key={review.id}
                      type="button"
                      onClick={() => scrollToIndex(index)}
                      aria-label={`Show review by ${review.name}`}
                      className={cn(
                        "h-2 cursor-pointer rounded-full transition-all duration-200",
                        index === activeIndex
                          ? "w-6 bg-primary"
                          : "w-2 bg-white/30 hover:bg-white/60"
                      )}
                    />
                  ))}
                </div>
              </div>

              <div className="relative z-10 mt-6 flex flex-col gap-2.5 sm:flex-row lg:flex-col xl:flex-row">
                <Button
                  href={googleBusiness.reviewsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  variant="primary"
                  size="md"
                  className="w-full xl:flex-1"
                >
                  <ExternalLink className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>Read All Reviews on Google</span>
                </Button>

                <Button
                  href={googleBusiness.writeReviewUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  variant="outline-light"
                  size="md"
                  className="w-full sm:w-auto lg:w-full xl:w-auto"
                >
                  <MessageSquarePlus className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>Write a Review</span>
                </Button>
              </div>
            </div>
          </div>

          {/* Right Side: Earlier Large Google Maps Listing Embed + Real-Time Business Info */}
          <div className="min-w-0 lg:col-span-7">
            <Card className="flex h-full flex-col justify-between overflow-hidden p-3 sm:p-4">
              <div className="mb-3 flex flex-wrap items-center justify-between gap-2 px-1">
                <div className="flex items-center gap-2">
                  <Badge variant="light">
                    <span className="h-2 w-2 rounded-full bg-whatsapp" aria-hidden="true" />
                    Real-Time Google Listing
                  </Badge>
                  <span className="text-xs font-semibold text-heading">
                    {workingHours.statusLabel}
                  </span>
                </div>
                <span className="inline-flex items-center gap-1 text-xs font-medium text-muted">
                  <Navigation className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
                  {address.plusCode}
                </span>
              </div>

              <div className="relative min-h-[280px] w-full flex-1 overflow-hidden rounded-xl border border-border bg-light-blue sm:min-h-[340px]">
                <iframe
                  src={googleBusiness.mapsEmbedUrl}
                  title={`${displayName} Google Maps Business Listing and Reviews`}
                  loading="lazy"
                  allowFullScreen
                  referrerPolicy="no-referrer-when-downgrade"
                  className="h-full min-h-[280px] w-full border-0 sm:min-h-[340px]"
                />
              </div>

              <div className="mt-3.5 grid grid-cols-1 gap-2.5 rounded-xl border border-border bg-background/80 p-3.5 text-xs sm:grid-cols-2">
                <div className="flex items-start gap-2">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                  <div>
                    <div className="font-semibold text-heading">{address.full}</div>
                    <div className="mt-0.5 inline-flex items-center gap-1 text-muted">
                      <Building2 className="h-3 w-3 shrink-0 text-primary" aria-hidden="true" />
                      <span>{address.landmark}</span>
                    </div>
                  </div>
                </div>

                <div className="flex flex-col justify-between gap-1.5 sm:items-end sm:text-right">
                  <a
                    href={buildTelLink()}
                    className="inline-flex items-center gap-1.5 font-bold text-primary hover:underline"
                  >
                    <PhoneCall className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{phoneDisplay}</span>
                  </a>
                  <span className="inline-flex items-center gap-1.5 text-muted">
                    <Clock className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
                    <span>
                      {workingHours.days} · {workingHours.hours}
                    </span>
                  </span>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </Container>
    </section>
  );
}
