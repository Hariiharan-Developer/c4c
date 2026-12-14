"use client";

import { Check, Sparkles } from "lucide-react";
import { pricingData, servicesData, vehiclesData } from "@/assets";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { useBookingState } from "@/hooks/useBookingState";
import { formatCurrency } from "@/lib/format";
import { cn } from "@/lib/utils";

export function PricingSection() {
  const { planType, selectAndScrollToBooking } = useBookingState();

  const subscriptionPlans = pricingData.plans.filter((p) => p.id !== "one-time");

  return (
    <section id="pricing" className="bg-light-blue py-16 sm:py-20">
      <Container>
        <SectionHeading
          eyebrow="Transparent Price List & Subscriptions"
          title="Service Price List & Monthly Wash Plans"
          subtitle="Book a one-time service or save every month with our Weekly Once (4+4) and Elite Twice (8+8) subscriptions."
        />

        {/* Subscription plans */}
        <div className="mx-auto mt-10 grid max-w-5xl grid-cols-1 gap-6 md:grid-cols-2">
          {subscriptionPlans.map((plan) => {
            const isSelected = planType === plan.id;
            const isEliteTwice = plan.id === "monthly";

            return (
              <Card
                key={plan.id}
                hoverLift
                className={cn(
                  "flex flex-col justify-between p-6",
                  isEliteTwice && !isSelected && "border-primary/40",
                  isSelected && "border-primary ring-2 ring-primary/25"
                )}
              >
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <h3 className="text-xl font-bold text-heading">
                        {plan.name}
                      </h3>
                      <p className="mt-0.5 text-xs font-semibold uppercase tracking-wider text-muted">
                        {plan.frequency}
                      </p>
                    </div>
                    {plan.badge && (
                      <Badge variant={isEliteTwice ? "primary" : "light"}>
                        {plan.badge}
                      </Badge>
                    )}
                  </div>

                  <div className="mt-4 flex items-center gap-2 rounded-xl border border-primary/20 bg-light-blue/80 px-3.5 py-2.5 text-sm font-bold text-primary">
                    <Sparkles className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>{plan.highlight}</span>
                  </div>

                  <p className="mt-3 text-sm leading-relaxed text-body">
                    {plan.description}
                  </p>

                  {plan.prices && (
                    <div className="mt-5 grid grid-cols-3 gap-2.5">
                      {vehiclesData.map((vehicle) => (
                        <div
                          key={vehicle.id}
                          className="rounded-xl border border-border bg-background/80 px-3 py-3 text-center"
                        >
                          <div className="text-xs font-medium text-muted">
                            {vehicle.name.replace(" Car", "")}
                          </div>
                          <div className="mt-1 text-base font-extrabold text-heading sm:text-lg">
                            {formatCurrency(plan.prices![vehicle.id])}
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                <Button
                  variant={isSelected || isEliteTwice ? "primary" : "outline"}
                  size="md"
                  className="mt-6 w-full"
                  onClick={() => selectAndScrollToBooking({ planType: plan.id })}
                >
                  {isSelected ? (
                    <>
                      <Check className="h-4 w-4" aria-hidden="true" />
                      Selected Plan
                    </>
                  ) : (
                    `Choose ${plan.name}`
                  )}
                </Button>
              </Card>
            );
          })}
        </div>

        {/* Service x Vehicle matrix */}
        <Card className="mt-8 overflow-hidden">
          <div className="border-b border-border bg-card px-5 py-4 sm:px-6">
            <h3 className="text-base font-bold text-heading sm:text-lg">
              Car Wash Service Price List (One-Time Visit)
            </h3>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[640px] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-border bg-background/70">
                  <th className="px-5 py-3.5 font-bold text-heading">
                    Wash Package
                  </th>
                  {vehiclesData.map((vehicle) => (
                    <th
                      key={vehicle.id}
                      className="px-4 py-3.5 text-center font-bold text-heading"
                    >
                      {vehicle.name}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-border/70">
                {servicesData.map((service) => (
                  <tr
                    key={service.id}
                    className="transition-colors hover:bg-light-blue/50"
                  >
                    <td className="px-5 py-3.5">
                      <div className="font-bold text-heading">
                        {service.name}
                      </div>
                      <div className="text-xs text-muted">
                        Includes: {service.includesSummary}
                      </div>
                    </td>
                    {vehiclesData.map((vehicle) => {
                      const price = pricingData.matrix[service.id][vehicle.id];
                      return (
                        <td
                          key={vehicle.id}
                          className="px-4 py-3.5 text-center font-semibold text-heading"
                        >
                          <button
                            type="button"
                            onClick={() =>
                              selectAndScrollToBooking({
                                planType: "one-time",
                                serviceId: service.id,
                                addVehicleId: vehicle.id,
                              })
                            }
                            className="cursor-pointer rounded-lg px-3 py-1.5 font-bold text-heading transition-colors hover:bg-primary hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                            title={`Book ${service.shortName} for ${vehicle.name}`}
                          >
                            {formatCurrency(price)}
                          </button>
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="border-t border-border bg-background/60 px-5 py-4 sm:px-6">
            <ul className="space-y-1 text-xs text-muted sm:text-sm">
              {pricingData.notes.map((note) => (
                <li key={note}>• {note}</li>
              ))}
            </ul>
          </div>
        </Card>
      </Container>
    </section>
  );
}
