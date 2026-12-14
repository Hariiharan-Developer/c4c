"use client";

import { useEffect } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { Bike, Check, Droplets, MessageCircle, Minus, PhoneCall, Plus, Zap } from "lucide-react";
import { Controller, useForm } from "react-hook-form";
import { z } from "zod";
import { areasData, pricingData, siteConfig, vehiclesData } from "@/assets";
import { Button } from "@/components/ui/Button";
import { DatePickerField } from "@/components/ui/DatePickerField";
import { SelectField } from "@/components/ui/SelectField";
import { ANALYTICS_EVENTS, TIME_SLOTS } from "@/constants";
import { useBookingState } from "@/hooks/useBookingState";
import { formatCurrency } from "@/lib/format";
import { buildTelLink } from "@/lib/phone";
import { trackEvent } from "@/lib/utils";
import { buildBookingWhatsAppMessage, buildWhatsAppLink } from "@/lib/whatsapp";
import type { BookingFormValues, PlanType, ServiceId, VehicleId } from "@/types";
import { ServiceStep } from "./ServiceStep";
import { SummaryCard } from "./SummaryCard";
import { VehicleStep } from "./VehicleStep";

const vehicleIdEnum = z.enum(["five-seater", "seven-seater", "luxury"]);

const bookingSchema = z
  .object({
    planType: z.enum(["one-time", "weekly", "monthly"]),
    vehicleIds: z
      .array(vehicleIdEnum)
      .min(1, "Please select at least one vehicle type."),
    vehicleQuantities: z.object({
      "five-seater": z.number().min(1).max(10),
      "seven-seater": z.number().min(1).max(10),
      luxury: z.number().min(1).max(10),
    }),
    addBikeWash: z.boolean(),
    bikeCount: z.number().min(1).max(5),
    serviceId: z.enum(["basic-wash", "elite-wash", "detailing"]),
    preferredDate: z.string().optional(),
    preferredTime: z.string().optional(),
    areaId: z.string().min(1, "Please choose your service area."),
    customerName: z
      .string()
      .trim()
      .min(2, "Please enter your name (at least 2 characters)."),
    phone: z
      .string()
      .trim()
      .regex(/^[0-9+\-\s]{10,15}$/, "Enter a valid 10-digit mobile number."),
    notes: z.string().max(300, "Notes must be under 300 characters.").optional(),
    waterAvailable: z.boolean().refine((val) => val === true, {
      message: "Please confirm water availability at your wash location.",
    }),
    powerAvailable: z.boolean().refine((val) => val === true, {
      message: "Please confirm electric power availability at your wash location.",
    }),
  })
  .superRefine((data, ctx) => {
    if (data.planType === "one-time") {
      if (!data.preferredDate || data.preferredDate.trim().length === 0) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          path: ["preferredDate"],
          message: "Please select a preferred date.",
        });
      }
      if (!data.preferredTime || data.preferredTime.trim().length === 0) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          path: ["preferredTime"],
          message: "Please select a preferred time slot.",
        });
      }
    }
  });

const areaOptions = areasData.areas
  .filter((a) => a.active)
  .map((area) => ({
    value: area.id,
    label: `${area.name} (${area.pincode})`,
  }));

const timeSlotOptions = TIME_SLOTS.map((slot) => ({
  value: slot,
  label: slot,
}));

interface BookingFormProps {
  activeTab: "wash" | "subscription";
}

export function BookingForm({ activeTab }: BookingFormProps) {
  const {
    vehicleIds,
    vehicleQuantities,
    serviceId,
    planType,
    addBikeWash,
    bikeCount,
    setVehicleIds,
    setVehicleQuantity,
    setServiceId,
    setPlanType,
    setAddBikeWash,
    setBikeCount,
  } = useBookingState();

  const {
    control,
    register,
    handleSubmit,
    setValue,
    getValues,
    formState: { errors },
  } = useForm<BookingFormValues>({
    resolver: zodResolver(bookingSchema),
    defaultValues: {
      planType,
      vehicleIds,
      vehicleQuantities,
      addBikeWash,
      bikeCount,
      serviceId,
      preferredDate: "",
      preferredTime: TIME_SLOTS[1],
      areaId: areaOptions[0]?.value ?? "",
      customerName: "",
      phone: "",
      notes: "",
      waterAvailable: false,
      powerAvailable: false,
    },
  });

  useEffect(() => {
    if (!getValues("preferredDate")) {
      const now = new Date();
      const iso = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(
        2,
        "0"
      )}-${String(now.getDate()).padStart(2, "0")}`;
      setValue("preferredDate", iso);
    }
  }, [getValues, setValue]);

  useEffect(() => {
    setValue("vehicleIds", vehicleIds, { shouldValidate: false });
  }, [vehicleIds, setValue]);

  useEffect(() => {
    setValue("vehicleQuantities", vehicleQuantities);
  }, [vehicleQuantities, setValue]);

  useEffect(() => {
    setValue("serviceId", serviceId);
  }, [serviceId, setValue]);

  useEffect(() => {
    setValue("planType", planType);
  }, [planType, setValue]);

  useEffect(() => {
    setValue("addBikeWash", addBikeWash);
  }, [addBikeWash, setValue]);

  useEffect(() => {
    setValue("bikeCount", bikeCount);
  }, [bikeCount, setValue]);

  const subscriptionPlans = pricingData.plans.filter((p) => p.id !== "one-time");
  const isSubscription = activeTab === "subscription";

  const bikePricingLabel = isSubscription
    ? pricingData.bikeAddon.subscriptionLabel
    : pricingData.bikeAddon.byService[serviceId].label;

  const onSubmitWhatsApp = (data: BookingFormValues) => {
    const message = buildBookingWhatsAppMessage(data);
    const url = buildWhatsAppLink(message);
    trackEvent(ANALYTICS_EVENTS.BOOKING_SUBMIT, {
      vehicleIds: data.vehicleIds.join(","),
      serviceId: data.serviceId,
      planType: data.planType,
      addBikeWash: data.addBikeWash,
      areaId: data.areaId,
    });
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmitWhatsApp)}
      noValidate
      className="space-y-4"
    >
      {isSubscription && (
        <div className="space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-xs font-semibold uppercase tracking-wider text-muted">
              Choose Subscription Plan
            </span>
            <span className="text-xs font-medium text-muted">
              Monthly care · Pause or reschedule anytime
            </span>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {subscriptionPlans.map((plan) => {
              const selected = planType === plan.id;
              const isEliteTwice = plan.id === "monthly";

              return (
                <button
                  key={plan.id}
                  type="button"
                  aria-pressed={selected}
                  onClick={() => {
                    setPlanType(plan.id as PlanType);
                    setValue("planType", plan.id as PlanType);
                  }}
                  className={`group relative flex cursor-pointer flex-col justify-between rounded-2xl border p-5 text-left transition-all duration-200 ${selected
                      ? "border-primary bg-card shadow-[var(--shadow-card-hover)] ring-2 ring-primary/25"
                      : "border-border bg-card/80 hover:border-primary/50 hover:bg-card"
                    }`}
                >
                  <div>
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-start gap-3">
                        <span
                          className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border transition-colors ${selected
                              ? "border-primary bg-primary text-white"
                              : "border-border bg-background text-transparent group-hover:border-primary/60"
                            }`}
                        >
                          <Check className="h-3 w-3" aria-hidden="true" />
                        </span>
                        <div>
                          <div className="text-base font-bold text-heading">
                            {plan.name}
                          </div>
                          <div className="text-xs font-medium text-muted">
                            {plan.frequency}
                          </div>
                        </div>
                      </div>

                      {plan.badge && (
                        <span
                          className={`shrink-0 rounded-full px-2.5 py-0.5 text-[11px] font-bold tracking-wide ${isEliteTwice
                              ? "bg-primary text-white"
                              : "bg-light-blue text-primary"
                            }`}
                        >
                          {plan.badge}
                        </span>
                      )}
                    </div>

                    {/* <div className="mt-3.5 flex items-center gap-2 rounded-xl border border-primary/20 bg-light-blue/70 px-3 py-2 text-xs font-bold text-primary">
                      <Sparkles className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>{plan.highlight}</span>
                    </div> */}
                  </div>

                  {plan.prices && (
                    <div className="mt-4 grid grid-cols-3 gap-2">
                      {vehiclesData.map((v) => {
                        const isVehicleActive = vehicleIds.includes(v.id);
                        return (
                          <div
                            key={v.id}
                            className={`rounded-xl border px-2.5 py-2 text-center transition-colors ${isVehicleActive
                                ? "border-primary/40 bg-light-blue/80"
                                : "border-border bg-background/70"
                              }`}
                          >
                            <div className="truncate text-[11px] font-medium text-muted">
                              {v.name.replace(" Car", "")}
                            </div>
                            <div
                              className={`mt-0.5 text-sm font-extrabold ${isVehicleActive ? "text-primary" : "text-heading"
                                }`}
                            >
                              {formatCurrency(plan.prices![v.id])}
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
        <VehicleStep
          values={vehicleIds}
          quantities={vehicleQuantities}
          onChange={(ids: VehicleId[]) => {
            setVehicleIds(ids);
            setValue("vehicleIds", ids, { shouldValidate: true });
          }}
          onQuantityChange={(id, qty) => {
            setVehicleQuantity(id, qty);
          }}
          error={errors.vehicleIds?.message}
        />

        {!isSubscription && (
          <ServiceStep
            value={serviceId}
            onChange={(id: ServiceId) => {
              setServiceId(id);
              setValue("serviceId", id);
            }}
            error={errors.serviceId?.message}
          />
        )}

        <div className="min-w-0">
          <label
            htmlFor="booking-area"
            className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-muted"
          >
            Service Area
          </label>
          <Controller
            name="areaId"
            control={control}
            render={({ field }) => (
              <SelectField
                id="booking-area"
                instanceId="booking-area"
                options={areaOptions}
                value={field.value}
                onChange={field.onChange}
                isSearchable
                placeholder="Search Coimbatore area..."
                hasError={Boolean(errors.areaId)}
                ariaLabel="Service Area"
              />
            )}
          />
          {errors.areaId && (
            <p className="mt-1 text-xs font-medium text-primary">
              {errors.areaId.message}
            </p>
          )}
        </div>

        {!isSubscription && (
          <>
            <div className="min-w-0">
              <label
                htmlFor="booking-date"
                className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-muted"
              >
                Preferred Date
              </label>
              <Controller
                name="preferredDate"
                control={control}
                render={({ field }) => (
                  <DatePickerField
                    id="booking-date"
                    value={field.value ?? ""}
                    onChange={field.onChange}
                    hasError={Boolean(errors.preferredDate)}
                  />
                )}
              />
              {errors.preferredDate && (
                <p className="mt-1 text-xs font-medium text-primary">
                  {errors.preferredDate.message}
                </p>
              )}
            </div>

            <div className="min-w-0">
              <label
                htmlFor="booking-time"
                className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-muted"
              >
                Preferred Time Slot (7 AM – 6 PM)
              </label>
              <Controller
                name="preferredTime"
                control={control}
                render={({ field }) => (
                  <SelectField
                    id="booking-time"
                    instanceId="booking-time"
                    options={timeSlotOptions}
                    value={field.value ?? ""}
                    onChange={field.onChange}
                    hasError={Boolean(errors.preferredTime)}
                    ariaLabel="Preferred Time Slot"
                  />
                )}
              />
              {errors.preferredTime && (
                <p className="mt-1 text-xs font-medium text-primary">
                  {errors.preferredTime.message}
                </p>
              )}
            </div>
          </>
        )}

        <div className="min-w-0">
          <label
            htmlFor="booking-name"
            className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-muted"
          >
            Your Name
          </label>
          <input
            id="booking-name"
            type="text"
            placeholder="e.g. Rahul Verma"
            {...register("customerName")}
            className="h-11 w-full rounded-xl border border-border bg-background px-3.5 text-sm font-medium text-heading placeholder:text-muted/70 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
          />
          {errors.customerName && (
            <p className="mt-1 text-xs font-medium text-primary">
              {errors.customerName.message}
            </p>
          )}
        </div>

        <div className="min-w-0">
          <label
            htmlFor="booking-phone"
            className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-muted"
          >
            Mobile Number
          </label>
          <input
            id="booking-phone"
            type="tel"
            placeholder="e.g. 9876543210"
            {...register("phone")}
            className="h-11 w-full rounded-xl border border-border bg-background px-3.5 text-sm font-medium text-heading placeholder:text-muted/70 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
          />
          {errors.phone && (
            <p className="mt-1 text-xs font-medium text-primary">
              {errors.phone.message}
            </p>
          )}
        </div>

        <div className={isSubscription ? "min-w-0 sm:col-span-2 lg:col-span-3" : "min-w-0 sm:col-span-2"}>
          <label
            htmlFor="booking-notes"
            className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-muted"
          >
            Parking / Landmark Notes (Optional)
          </label>
          <input
            id="booking-notes"
            type="text"
            placeholder="e.g. Tower B Basement Pillar 14, call on arrival"
            {...register("notes")}
            className="h-11 w-full rounded-xl border border-border bg-background px-3.5 text-sm font-medium text-heading placeholder:text-muted/70 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
          />
          {errors.notes && (
            <p className="mt-1 text-xs font-medium text-primary">
              {errors.notes.message}
            </p>
          )}
        </div>
      </div>

      {/* Bike wash add-on available only when booking a car wash */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-dashed border-primary/35 bg-card p-3.5 transition-colors hover:border-primary/60">
        <label className="flex flex-1 cursor-pointer items-start gap-3">
          <input
            type="checkbox"
            checked={addBikeWash}
            onChange={(e) => setAddBikeWash(e.target.checked)}
            className="mt-0.5 h-4 w-4 shrink-0 rounded border-border text-primary focus:ring-primary"
          />
          <div className="text-sm">
            <span className="inline-flex flex-wrap items-center gap-1.5 font-semibold text-heading">
              <Bike className="h-4 w-4 text-primary" aria-hidden="true" />
              {pricingData.bikeAddon.name} ({bikePricingLabel})
            </span>
            <p className="mt-0.5 text-xs text-body">
              {pricingData.bikeAddon.description}
            </p>
          </div>
        </label>

        {addBikeWash && (
          <div className="inline-flex items-center gap-2 rounded-lg border border-border bg-light-blue/60 px-2.5 py-1 text-xs font-semibold text-heading">
            <span>Bikes:</span>
            <button
              type="button"
              aria-label="Decrease bike count"
              onClick={() => setBikeCount(bikeCount - 1)}
              disabled={bikeCount <= 1}
              className="cursor-pointer rounded p-0.5 text-heading hover:bg-card disabled:cursor-not-allowed disabled:opacity-40"
            >
              <Minus className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
            <span className="min-w-[1rem] text-center font-bold text-primary">
              {bikeCount}
            </span>
            <button
              type="button"
              aria-label="Increase bike count"
              onClick={() => setBikeCount(bikeCount + 1)}
              disabled={bikeCount >= 5}
              className="cursor-pointer rounded p-0.5 text-heading hover:bg-card disabled:cursor-not-allowed disabled:opacity-40"
            >
              <Plus className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>
        )}
      </div>

      {/* Highlighted required checkboxes for 1. Water and 2. Power */}
      <div className="rounded-2xl border border-primary/25 bg-light-blue/55 p-3.5 sm:p-4">
        <div className="mb-2.5 flex flex-wrap items-center justify-between gap-2">
          <span className="text-xs font-bold uppercase tracking-wider text-primary">
            Required at Wash Location
          </span>
          <span className="text-[11px] font-medium text-body">
            Customer provides tap &amp; electric socket · C4C brings all gear
          </span>
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <div className="rounded-xl border border-border bg-card p-3.5 transition-colors hover:border-primary/40">
            <label className="flex cursor-pointer items-start gap-3">
              <input
                type="checkbox"
                {...register("waterAvailable")}
                className="mt-0.5 h-4 w-4 shrink-0 rounded border-border text-primary focus:ring-primary"
              />
              <span className="text-sm font-medium text-heading">
                <span className="inline-flex items-center gap-1.5 font-semibold">
                  <Droplets className="h-4 w-4 text-primary" aria-hidden="true" />
                  1. Water Available
                </span>
                <span className="mt-0.5 block text-xs font-normal text-body">
                  Tap or water connection available near your parking spot.
                </span>
              </span>
            </label>
            {errors.waterAvailable && (
              <p className="mt-1.5 pl-7 text-xs font-semibold text-primary">
                {errors.waterAvailable.message}
              </p>
            )}
          </div>

          <div className="rounded-xl border border-border bg-card p-3.5 transition-colors hover:border-primary/40">
            <label className="flex cursor-pointer items-start gap-3">
              <input
                type="checkbox"
                {...register("powerAvailable")}
                className="mt-0.5 h-4 w-4 shrink-0 rounded border-border text-primary focus:ring-primary"
              />
              <span className="text-sm font-medium text-heading">
                <span className="inline-flex items-center gap-1.5 font-semibold">
                  <Zap className="h-4 w-4 text-primary" aria-hidden="true" />
                  2. Power Available
                </span>
                <span className="mt-0.5 block text-xs font-normal text-body">
                  Working electric socket near your car for washing &amp; vacuum gear.
                </span>
              </span>
            </label>
            {errors.powerAvailable && (
              <p className="mt-1.5 pl-7 text-xs font-semibold text-primary">
                {errors.powerAvailable.message}
              </p>
            )}
          </div>
        </div>
      </div>

      <SummaryCard
        vehicleIds={vehicleIds}
        vehicleQuantities={vehicleQuantities}
        serviceId={serviceId}
        planType={planType}
        addBikeWash={addBikeWash}
        bikeCount={bikeCount}
      />

      <div className="flex flex-col gap-3 sm:flex-row">
        <Button type="submit" variant="whatsapp" size="lg" className="flex-1">
          <MessageCircle className="h-5 w-5" aria-hidden="true" />
          Send Enquiry on WhatsApp
        </Button>
        <Button
          href={buildTelLink()}
          variant="primary"
          size="lg"
          onClick={() =>
            trackEvent(ANALYTICS_EVENTS.CALL_CLICK, {
              source: "booking_card",
              phone: siteConfig.phone,
            })
          }
        >
          <PhoneCall className="h-5 w-5" aria-hidden="true" />
          Call to Book
        </Button>
      </div>
    </form>
  );
}
