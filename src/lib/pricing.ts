import { pricingData } from "@/assets";
import type { PlanType, ServiceId, VehicleId } from "@/types";
import { formatCurrency } from "./format";

export interface PriceEstimate {
  carTotal: number;
  bikeAddonMin: number;
  bikeAddonMax: number;
  bikeConfirmRequired: boolean;
  bikeLabel: string;
  displayPrice: string;
  totalVehiclesCount: number;
  washesLabel: string;
  highlightLabel: string;
}

export function getEstimatedPrice(
  serviceId: ServiceId,
  vehicleIds: VehicleId[],
  vehicleQuantities: Partial<Record<VehicleId, number>>,
  planType: PlanType,
  addBikeWash = false,
  bikeCount = 1
): PriceEstimate {
  const plan =
    pricingData.plans.find((p) => p.id === planType) ?? pricingData.plans[0];

  let carTotal = 0;
  let totalVehiclesCount = 0;

  for (const vId of vehicleIds) {
    const qty = Math.max(1, vehicleQuantities[vId] ?? 1);
    const unitPrice =
      planType === "one-time"
        ? pricingData.matrix[serviceId][vId]
        : (plan.prices?.[vId] ?? pricingData.matrix[serviceId][vId]);
    carTotal += unitPrice * qty;
    totalVehiclesCount += qty;
  }

  const safeBikeCount = addBikeWash ? Math.max(1, bikeCount) : 0;
  let bikeAddonMin = 0;
  let bikeAddonMax = 0;
  let bikeConfirmRequired = false;
  let bikeLabel = "";

  if (safeBikeCount > 0) {
    if (planType === "one-time") {
      const bikePricing = pricingData.bikeAddon.byService[serviceId];
      bikeConfirmRequired = bikePricing.confirmRequired;
      bikeLabel = bikePricing.label;
      bikeAddonMin = bikePricing.minPrice * safeBikeCount;
      bikeAddonMax = bikePricing.maxPrice * safeBikeCount;
    } else {
      bikeConfirmRequired = true;
      bikeLabel = pricingData.bikeAddon.subscriptionLabel;
    }
  }

  let displayPrice = formatCurrency(carTotal);
  if (safeBikeCount > 0) {
    if (bikeConfirmRequired) {
      displayPrice = `${formatCurrency(carTotal)} + Bike TBC`;
    } else if (bikeAddonMin === bikeAddonMax) {
      displayPrice = formatCurrency(carTotal + bikeAddonMin);
    } else {
      displayPrice = `${formatCurrency(carTotal + bikeAddonMin)} – ${formatCurrency(
        carTotal + bikeAddonMax
      )}`;
    }
  }

  return {
    carTotal,
    bikeAddonMin,
    bikeAddonMax,
    bikeConfirmRequired,
    bikeLabel,
    displayPrice,
    totalVehiclesCount,
    washesLabel: plan.washesPerCycle,
    highlightLabel: plan.highlight,
  };
}

export function getStartingPriceForVehicle(vehicleId: VehicleId): number {
  const prices = Object.values(pricingData.matrix).map((row) => row[vehicleId]);
  return Math.min(...prices);
}

export function getStartingPriceForService(serviceId: ServiceId): number {
  const prices = Object.values(pricingData.matrix[serviceId]);
  return Math.min(...prices);
}
