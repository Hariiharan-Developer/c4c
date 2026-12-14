"use client";

import { useSyncExternalStore } from "react";
import { Calendar } from "lucide-react";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import { cn } from "@/lib/utils";

const emptySubscribe = () => () => {};

function useIsClient(): boolean {
  return useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );
}

interface DatePickerFieldProps {
  id: string;
  value: string;
  onChange: (isoDate: string) => void;
  hasError?: boolean;
}

function parseIsoDate(iso: string): Date | null {
  if (!iso) return null;
  const parts = iso.split("-").map(Number);
  if (parts.length !== 3 || parts.some(Number.isNaN)) return null;
  const [year, month, day] = parts;
  return new Date(year, month - 1, day);
}

function formatIsoDate(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

export function DatePickerField({
  id,
  value,
  onChange,
  hasError = false,
}: DatePickerFieldProps) {
  const isClient = useIsClient();
  const selectedDate = parseIsoDate(value);
  const minDate = isClient ? new Date() : undefined;

  return (
    <div className="relative w-full">
      <DatePicker
        id={id}
        selected={selectedDate}
        onChange={(date: Date | null) => {
          if (date) {
            onChange(formatIsoDate(date));
          }
        }}
        minDate={minDate}
        dateFormat="dd MMM yyyy"
        placeholderText="Select date"
        popperPlacement="bottom-start"
        wrapperClassName="w-full"
        className={cn(
          "h-11 w-full cursor-pointer rounded-xl border bg-background pr-10 pl-3.5 text-sm font-medium text-heading transition-colors focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20",
          hasError ? "border-primary" : "border-border"
        )}
      />
      <Calendar
        className="pointer-events-none absolute top-1/2 right-3.5 h-4 w-4 -translate-y-1/2 text-muted"
        aria-hidden="true"
      />
    </div>
  );
}
