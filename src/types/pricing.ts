import type { ServiceId } from "./service";
import type { VehicleId } from "./vehicle";

export type PlanType = "one-time" | "weekly" | "monthly";

export interface SubscriptionPlan {
  id: PlanType;
  name: string;
  label: string;
  frequency: string;
  highlight: string;
  description: string;
  washesPerCycle: string;
  badge?: string;
  prices?: Record<VehicleId, number>;
}

export type PriceMatrix = Record<ServiceId, Record<VehicleId, number>>;

export interface BikeServicePricing {
  label: string;
  minPrice: number;
  maxPrice: number;
  confirmRequired: boolean;
}

export interface BikeAddonConfig {
  name: string;
  description: string;
  byService: Record<ServiceId, BikeServicePricing>;
  subscriptionLabel: string;
}

export interface PricingConfig {
  currency: string;
  currencyCode: string;
  matrix: PriceMatrix;
  bikeAddon: BikeAddonConfig;
  plans: SubscriptionPlan[];
  notes: string[];
}
