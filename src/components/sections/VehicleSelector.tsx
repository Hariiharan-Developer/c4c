"use client";

import { Check, Clock, Ruler, X } from "lucide-react";
import { vehiclesData } from "@/assets";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Container } from "@/components/ui/Container";
import { ImagePlaceholder } from "@/components/ui/ImagePlaceholder";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ANALYTICS_EVENTS } from "@/constants";
import { useBookingState } from "@/hooks/useBookingState";
import { formatCurrency } from "@/lib/format";
import { getStartingPriceForVehicle } from "@/lib/pricing";
import { cn, trackEvent } from "@/lib/utils";

export function VehicleSelector() {
  const { vehicleIds, cancelVehicleId, selectAndScrollToBooking } =
    useBookingState();

  return (
    <section id="vehicles" className="bg-light-blue py-16 sm:py-20">
      <Container>
        <SectionHeading
          eyebrow="Choose Your Vehicle"
          title="Select Your Preferred Vehicle Category"
          subtitle="Choose one or multiple vehicles (5-Seater Car, 7-Seater Car, or Luxury Car) to pre-fill your doorstep booking."
        />

        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {vehiclesData.map((vehicle) => {
            const isSelected = vehicleIds.includes(vehicle.id);
            const startingPrice = getStartingPriceForVehicle(vehicle.id);

            return (
              <Card
                key={vehicle.id}
                hoverLift
                className={cn(
                  "flex flex-col justify-between p-5 transition-all",
                  isSelected && "border-primary ring-2 ring-primary/25"
                )}
              >
                <div>
                  <ImagePlaceholder
                    src={vehicle.image}
                    alt={vehicle.imageAlt}
                    label={vehicle.name}
                    aspectRatio="16/9"
                    icon="car"
                  />

                  <div className="mt-4 flex items-start justify-between gap-3">
                    <div>
                      <h3 className="text-lg font-bold text-heading">
                        {vehicle.name}
                      </h3>
                      <p className="text-xs font-medium text-muted">
                        {vehicle.examples}
                      </p>
                    </div>
                    <div className="text-right">
                      <span className="block text-[11px] font-semibold uppercase tracking-wider text-muted">
                        Starts at
                      </span>
                      <span className="text-lg font-extrabold text-primary">
                        {formatCurrency(startingPrice)}
                      </span>
                    </div>
                  </div>

                  <p className="mt-2.5 text-sm leading-relaxed text-body">
                    {vehicle.description}
                  </p>

                  <div className="mt-4 grid grid-cols-2 gap-2 rounded-xl border border-border bg-background p-2.5 text-xs">
                    <div className="flex items-center gap-1.5 font-medium text-heading">
                      <Ruler className="h-3.5 w-3.5 shrink-0 text-primary" aria-hidden="true" />
                      <span className="truncate">{vehicle.sizeCategory}</span>
                    </div>
                    <div className="flex items-center gap-1.5 font-medium text-heading">
                      <Clock className="h-3.5 w-3.5 shrink-0 text-primary" aria-hidden="true" />
                      <span>Avg. {vehicle.avgTime}</span>
                    </div>
                  </div>
                </div>

                <div className="mt-5 flex flex-col gap-2 sm:flex-row">
                  <Button
                    variant={isSelected ? "primary" : "secondary"}
                    size="md"
                    className="w-full sm:flex-1"
                    onClick={() => {
                      trackEvent(ANALYTICS_EVENTS.VEHICLE_SELECT, {
                        vehicleId: vehicle.id,
                      });
                      selectAndScrollToBooking({ addVehicleId: vehicle.id });
                    }}
                  >
                    {isSelected ? (
                      <>
                        <Check className="h-4 w-4 shrink-0" aria-hidden="true" />
                        Selected — Book
                      </>
                    ) : (
                      "Choose Vehicle"
                    )}
                  </Button>

                  <Button
                    variant="outline"
                    size="md"
                    disabled={!isSelected}
                    className="w-full sm:w-auto"
                    onClick={() => cancelVehicleId(vehicle.id)}
                    aria-label={`Cancel ${vehicle.name}`}
                  >
                    <X className="h-4 w-4 shrink-0" aria-hidden="true" />
                    Cancel
                  </Button>
                </div>
              </Card>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
