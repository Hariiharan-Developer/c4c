import { areasData, pricingData, servicesData, siteConfig, vehiclesData } from "@/assets";
import type { BookingFormValues } from "@/types";
import { getEstimatedPrice } from "./pricing";

export function buildWhatsAppLink(
  message: string,
  phoneNumber = siteConfig.whatsappNumber
): string {
  const cleanNumber = phoneNumber.replace(/[^\d]/g, "");
  const encoded = encodeURIComponent(message);
  return `https://wa.me/${cleanNumber}?text=${encoded}`;
}

export function buildGenericWhatsAppLink(contextLabel?: string): string {
  const base = `Hi ${siteConfig.displayName} (${siteConfig.address.city}), I would like to book a doorstep car wash.`;
  const message = contextLabel ? `${base} (${contextLabel})` : base;
  return buildWhatsAppLink(message);
}

export function buildBookingWhatsAppMessage(values: BookingFormValues): string {
  const service = servicesData.find((s) => s.id === values.serviceId);
  const plan = pricingData.plans.find((p) => p.id === values.planType);
  const area = areasData.areas.find((a) => a.id === values.areaId);

  const selectedVehiclesLabel = values.vehicleIds
    .map((vId) => {
      const v = vehiclesData.find((item) => item.id === vId);
      const qty = Math.max(1, values.vehicleQuantities[vId] ?? 1);
      return `${v?.name ?? vId} × ${qty}`;
    })
    .join(", ");

  const estimate = getEstimatedPrice(
    values.serviceId,
    values.vehicleIds,
    values.vehicleQuantities,
    values.planType,
    values.addBikeWash,
    values.bikeCount
  );

  const isSubscription = values.planType !== "one-time";

  const lines = [
    `*${siteConfig.displayName} – Doorstep Wash Enquiry*`,
    "─────────────────────────",
    "*Booking Details*",
    `• *Plan:* ${plan?.name ?? values.planType}`,
    `• *Vehicles:* ${selectedVehiclesLabel}`,
  ];

  if (isSubscription && plan) {
    lines.push(`• *Coverage:* ${plan.highlight} (${plan.frequency})`);
  } else {
    lines.push(`• *Package:* ${service?.name ?? values.serviceId}`);
    if (values.preferredDate) {
      lines.push(`• *Date:* ${values.preferredDate}`);
    }
    if (values.preferredTime) {
      lines.push(`• *Time:* ${values.preferredTime}`);
    }
  }

  lines.push(
    `• *Bike Add-on:* ${
      values.addBikeWash
        ? `Yes (${Math.max(1, values.bikeCount)} bike${
            values.bikeCount > 1 ? "s" : ""
          } — ${estimate.bikeLabel})`
        : "No"
    }`,
    "",
    "*Customer & Location*",
    `• *Name:* ${values.customerName}`,
    `• *Phone:* ${values.phone}`,
    `• *Area:* ${area ? `${area.name} (${area.pincode}), ${siteConfig.address.city}` : values.areaId}`,
    `• *Water:* ${values.waterAvailable ? "Yes, confirmed" : "Not confirmed"}`,
    `• *Power:* ${values.powerAvailable ? "Yes, confirmed" : "Not confirmed"}`
  );

  if (values.notes && values.notes.trim().length > 0) {
    lines.push(`• *Notes:* ${values.notes.trim()}`);
  }

  lines.push(
    "─────────────────────────",
    `*Estimated Price:* ${estimate.displayPrice} (${estimate.washesLabel})`
  );

  return lines.join("\n");
}
