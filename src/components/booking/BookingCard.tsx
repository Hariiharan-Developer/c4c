"use client";

import { Calendar, Repeat, ShieldCheck, Sparkles } from "lucide-react";
import { siteConfig } from "@/assets";
import { Card } from "@/components/ui/Card";
import { Container } from "@/components/ui/Container";
import { BOOKING_SECTION_ID } from "@/constants";
import { useBookingState } from "@/hooks/useBookingState";
import { cn } from "@/lib/utils";
import { BookingForm } from "./BookingForm";

export function BookingCard() {
  const { planType, setPlanType } = useBookingState();
  const activeTab: "wash" | "subscription" =
    planType === "one-time" ? "wash" : "subscription";

  const handleTabChange = (tab: "wash" | "subscription") => {
    if (tab === "wash") {
      setPlanType("one-time");
    } else if (planType === "one-time") {
      setPlanType("weekly");
    }
  };

  return (
    <section
      id={BOOKING_SECTION_ID}
      aria-label="Doorstep Car Wash Booking"
      className="relative z-20 -mt-12 pb-12 sm:-mt-16 sm:pb-16"
    >
      <Container>
        <Card className="overflow-hidden border-2 border-primary/25 bg-gradient-to-b from-light-blue/75 via-card to-card shadow-[var(--shadow-card-hover)]">
          {/* Distinct dark-navy booking header band */}
          <div className="relative overflow-hidden bg-navy px-4 py-5 text-white sm:px-7 sm:py-6">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-16 right-0 h-44 w-44 rounded-full bg-primary/30 blur-3xl"
            />
            <div className="relative z-10 flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
              <div>
                {/* <div className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/10 px-3 py-1 text-[11px] font-semibold tracking-wide text-secondary">
                  <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Instant WhatsApp Booking · Pay After Wash</span>
                </div> */}
                <h2 className="mt-2 text-lg font-extrabold tracking-tight text-white sm:text-2xl">
                  Book Your Doorstep Wash in 30 Seconds
                </h2>
                <p className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-white/80 sm:text-sm">
                  <span className="inline-flex items-center gap-1">
                    <ShieldCheck className="h-3.5 w-3.5 text-secondary" aria-hidden="true" />
                    {siteConfig.workingHours.hours}
                  </span>
                  <span>·</span>
                  <span>30+ Coimbatore Areas</span>
                  <span>·</span>
                  <span>Water &amp; Power at Location</span>
                </p>
              </div>

              <div
                role="tablist"
                aria-label="Booking type"
                className="grid w-full grid-cols-2 rounded-xl border border-white/15 bg-navy-soft p-1 sm:inline-flex sm:w-auto"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={activeTab === "wash"}
                  onClick={() => handleTabChange("wash")}
                  className={cn(
                    "inline-flex cursor-pointer items-center justify-center gap-1.5 rounded-lg px-3 py-2 text-xs font-semibold transition-all duration-200 sm:px-4 sm:text-sm",
                    activeTab === "wash"
                      ? "bg-primary text-white shadow-sm"
                      : "text-white/80 hover:text-white"
                  )}
                >
                  <Calendar className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>Book a Wash</span>
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={activeTab === "subscription"}
                  onClick={() => handleTabChange("subscription")}
                  className={cn(
                    "inline-flex cursor-pointer items-center justify-center gap-1.5 rounded-lg px-3 py-2 text-xs font-semibold transition-all duration-200 sm:px-4 sm:text-sm",
                    activeTab === "subscription"
                      ? "bg-primary text-white shadow-sm"
                      : "text-white/80 hover:text-white"
                  )}
                >
                  <Repeat className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>Subscription</span>
                </button>
              </div>
            </div>
          </div>

          <div className="p-4 sm:p-7 lg:p-8">
            <BookingForm activeTab={activeTab} />
          </div>
        </Card>
      </Container>
    </section>
  );
}
