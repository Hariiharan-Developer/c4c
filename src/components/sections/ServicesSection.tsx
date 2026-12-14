"use client";

import { CheckCircle2, Clock } from "lucide-react";
import { servicesData } from "@/assets";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Container } from "@/components/ui/Container";
import { ImagePlaceholder } from "@/components/ui/ImagePlaceholder";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ServiceVideoPlayer } from "@/components/ui/ServiceVideoPlayer";
import { ANALYTICS_EVENTS } from "@/constants";
import { useBookingState } from "@/hooks/useBookingState";
import { formatCurrency } from "@/lib/format";
import { getStartingPriceForService } from "@/lib/pricing";
import { cn, trackEvent } from "@/lib/utils";

export function ServicesSection() {
  const { serviceId, selectAndScrollToBooking } = useBookingState();

  return (
    <section id="services" className="bg-background py-16 sm:py-20">
      <Container>
        <SectionHeading
          eyebrow="Car Wash Service Packages"
          title="Basic Wash, Elite Wash & Comprehensive Detailing"
          subtitle="Pick the package that fits your car’s condition—delivered at your doorstep with transparent pricing."
        />

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {servicesData.map((service) => {
            const isSelected = serviceId === service.id;
            const startingPrice = getStartingPriceForService(service.id);

            return (
              <Card
                key={service.id}
                hoverLift
                className={cn(
                  "relative flex flex-col justify-between p-5 sm:p-6",
                  service.popular && "border-primary ring-2 ring-primary/20",
                  isSelected && !service.popular && "border-primary"
                )}
              >
                <div>
                  <div className="relative">
                    {service.videos && service.videos.length > 0 ? (
                      <ServiceVideoPlayer
                        clips={service.videos}
                        poster={service.image}
                        alt={service.imageAlt}
                      />
                    ) : (
                      <ImagePlaceholder
                        src={service.image}
                        alt={service.imageAlt}
                        label={service.shortName}
                        aspectRatio="16/9"
                        icon="sparkles"
                      />
                    )}
                    {service.badge && (
                      <div className="absolute top-3 right-3 z-10">
                        <Badge variant="primary">{service.badge}</Badge>
                      </div>
                    )}
                  </div>

                  <div className="mt-4 flex items-start justify-between gap-3">
                    <h3 className="text-xl font-bold text-heading">
                      {service.name}
                    </h3>
                    <div className="shrink-0 text-right">
                      <span className="block text-[11px] font-semibold uppercase tracking-wider text-muted">
                        From
                      </span>
                      <span className="text-lg font-extrabold text-primary">
                        {formatCurrency(startingPrice)}
                      </span>
                    </div>
                  </div>

                  <p className="mt-1 text-xs font-semibold text-primary">
                    Includes: {service.includesSummary}
                  </p>

                  <div className="mt-2 inline-flex items-center gap-1.5 text-xs font-semibold text-muted">
                    <Clock className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
                    <span>{service.duration}</span>
                  </div>

                  <p className="mt-2.5 text-sm leading-relaxed text-body">
                    {service.description}
                  </p>

                  <ul className="mt-4 space-y-2 border-t border-border/70 pt-4">
                    {service.includedItems.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2 text-sm text-heading"
                      >
                        <CheckCircle2
                          className="mt-0.5 h-4 w-4 shrink-0 text-primary"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <Button
                  variant={service.popular ? "primary" : "secondary"}
                  size="md"
                  className="mt-6 w-full"
                  onClick={() => {
                    trackEvent(ANALYTICS_EVENTS.SERVICE_SELECT, {
                      serviceId: service.id,
                    });
                    selectAndScrollToBooking({
                      planType: "one-time",
                      serviceId: service.id,
                    });
                  }}
                >
                  Book {service.shortName}
                </Button>
              </Card>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
