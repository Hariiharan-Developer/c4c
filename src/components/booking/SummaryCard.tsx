import { vehiclesData } from "@/assets";
import { Badge } from "@/components/ui/Badge";
import { getEstimatedPrice } from "@/lib/pricing";
import type { PlanType, ServiceId, VehicleId } from "@/types";

interface SummaryCardProps {
  vehicleIds: VehicleId[];
  vehicleQuantities: Record<VehicleId, number>;
  serviceId: ServiceId;
  planType: PlanType;
  addBikeWash: boolean;
  bikeCount: number;
}

export function SummaryCard({
  vehicleIds,
  vehicleQuantities,
  serviceId,
  planType,
  addBikeWash,
  bikeCount,
}: SummaryCardProps) {
  const estimate = getEstimatedPrice(
    serviceId,
    vehicleIds,
    vehicleQuantities,
    planType,
    addBikeWash,
    bikeCount
  );

  const vehiclesSummary = vehicleIds
    .map((vId) => {
      const v = vehiclesData.find((item) => item.id === vId);
      const qty = Math.max(1, vehicleQuantities[vId] ?? 1);
      return `${qty}× ${v?.name ?? vId}`;
    })
    .join(", ");

  const isSubscription = planType !== "one-time";

  return (
    <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-navy-soft bg-navy px-4 py-4 text-white shadow-md sm:px-5">
      <div className="min-w-0">
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs font-bold uppercase tracking-wider text-secondary">
            {isSubscription ? "Monthly Subscription Estimate" : "Estimated Total"}
          </span>
          {isSubscription && (
            <Badge variant="primary" className="px-2.5 py-0.5 text-[11px]">
              {estimate.highlightLabel}
            </Badge>
          )}
        </div>
        <p className="mt-1 text-xs leading-relaxed text-white/80 sm:text-sm">
          {vehiclesSummary || "Please choose at least one vehicle"}
          {addBikeWash &&
            ` + ${Math.max(1, bikeCount)}× Bike Wash (${estimate.bikeLabel})`}
          {` · ${estimate.washesLabel}`}
        </p>
      </div>
      <div className="text-right">
        <span className="text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
          {estimate.displayPrice}
        </span>
      </div>
    </div>
  );
}
