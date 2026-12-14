"use client";

import { servicesData } from "@/assets";
import { SelectField } from "@/components/ui/SelectField";
import type { ServiceId } from "@/types";

interface ServiceStepProps {
  value: ServiceId;
  onChange: (id: ServiceId) => void;
  error?: string;
}

const serviceOptions = servicesData.map((service) => ({
  value: service.id,
  label: `${service.name} (${service.duration})`,
}));

export function ServiceStep({ value, onChange, error }: ServiceStepProps) {
  return (
    <div className="min-w-0">
      <label
        htmlFor="booking-service"
        className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-muted"
      >
        Wash Package
      </label>
      <SelectField
        id="booking-service"
        instanceId="booking-service"
        options={serviceOptions}
        value={value}
        onChange={(val) => onChange(val as ServiceId)}
        hasError={Boolean(error)}
        ariaLabel="Wash Package"
      />
      {error && <p className="mt-1 text-xs font-medium text-primary">{error}</p>}
    </div>
  );
}
