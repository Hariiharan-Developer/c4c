import type { PlanType } from "./pricing";
import type { ServiceId } from "./service";
import type { VehicleId } from "./vehicle";

export interface BookingFormValues {
  planType: PlanType;
  vehicleIds: VehicleId[];
  vehicleQuantities: Record<VehicleId, number>;
  addBikeWash: boolean;
  bikeCount: number;
  serviceId: ServiceId;
  preferredDate?: string;
  preferredTime?: string;
  areaId: string;
  customerName: string;
  phone: string;
  notes?: string;
  waterAvailable: boolean;
  powerAvailable: boolean;
}
