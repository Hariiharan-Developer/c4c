"use client";

import { Minus, Plus } from "lucide-react";
import { vehiclesData } from "@/assets";
import { MultiSelectField } from "@/components/ui/SelectField";
import type { VehicleId } from "@/types";

interface VehicleStepProps {
  values: VehicleId[];
  quantities: Record<VehicleId, number>;
  onChange: (ids: VehicleId[]) => void;
  onQuantityChange: (id: VehicleId, quantity: number) => void;
  error?: string;
}

const vehicleOptions = vehiclesData.map((vehicle) => ({
  value: vehicle.id,
  label: vehicle.name,
}));

export function VehicleStep({
  values,
  quantities,
  onChange,
  onQuantityChange,
  error,
}: VehicleStepProps) {
  return (
    <div className="min-w-0">
      <label
        htmlFor="booking-vehicle"
        className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-muted"
      >
        Vehicle Type (Select 1 or More)
      </label>
      <MultiSelectField
        id="booking-vehicle"
        instanceId="booking-vehicle"
        options={vehicleOptions}
        values={values}
        onChange={(next) => onChange(next as VehicleId[])}
        placeholder="Choose 5 Seater, 7 Seater, Luxury..."
        hasError={Boolean(error)}
        ariaLabel="Vehicle Type"
      />

      {values.length > 0 && (
        <div className="mt-2 flex flex-wrap gap-2">
          {values.map((vId) => {
            const vehicle = vehiclesData.find((v) => v.id === vId);
            const qty = Math.max(1, quantities[vId] ?? 1);
            return (
              <div
                key={vId}
                className="inline-flex items-center gap-2 rounded-lg border border-border bg-light-blue/60 px-2.5 py-1 text-xs font-semibold text-heading"
              >
                <span>{vehicle?.name ?? vId}</span>
                <div className="inline-flex items-center gap-1 rounded-md bg-card px-1 py-0.5">
                  <button
                    type="button"
                    aria-label={`Decrease ${vehicle?.name ?? vId} count`}
                    onClick={() => onQuantityChange(vId, qty - 1)}
                    disabled={qty <= 1}
                    className="cursor-pointer rounded p-0.5 text-heading hover:bg-light-blue disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    <Minus className="h-3 w-3" aria-hidden="true" />
                  </button>
                  <span className="min-w-[1rem] text-center font-bold text-primary">
                    {qty}
                  </span>
                  <button
                    type="button"
                    aria-label={`Increase ${vehicle?.name ?? vId} count`}
                    onClick={() => onQuantityChange(vId, qty + 1)}
                    disabled={qty >= 10}
                    className="cursor-pointer rounded p-0.5 text-heading hover:bg-light-blue disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    <Plus className="h-3 w-3" aria-hidden="true" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {error && <p className="mt-1 text-xs font-medium text-primary">{error}</p>}
    </div>
  );
}
