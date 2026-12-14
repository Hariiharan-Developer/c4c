"use client";

import {
  createContext,
  createElement,
  useCallback,
  useContext,
  useState,
  type ReactNode,
} from "react";
import { BOOKING_SECTION_ID } from "@/constants";
import type { PlanType, ServiceId, VehicleId } from "@/types";

interface BookingSelectionState {
  vehicleIds: VehicleId[];
  vehicleQuantities: Record<VehicleId, number>;
  serviceId: ServiceId;
  planType: PlanType;
  addBikeWash: boolean;
  bikeCount: number;
}

interface BookingContextValue extends BookingSelectionState {
  setVehicleIds: (vehicleIds: VehicleId[]) => void;
  toggleVehicleId: (vehicleId: VehicleId) => void;
  cancelVehicleId: (vehicleId: VehicleId) => void;
  setVehicleQuantity: (vehicleId: VehicleId, quantity: number) => void;
  setServiceId: (serviceId: ServiceId) => void;
  setPlanType: (planType: PlanType) => void;
  setAddBikeWash: (enabled: boolean) => void;
  setBikeCount: (count: number) => void;
  selectAndScrollToBooking: (
    partial: Partial<Omit<BookingSelectionState, "vehicleIds">> & {
      addVehicleId?: VehicleId;
      vehicleIds?: VehicleId[];
    }
  ) => void;
}

const BookingContext = createContext<BookingContextValue | null>(null);

const defaultQuantities: Record<VehicleId, number> = {
  "five-seater": 1,
  "seven-seater": 1,
  luxury: 1,
};

export function BookingProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<BookingSelectionState>({
    vehicleIds: ["five-seater"],
    vehicleQuantities: defaultQuantities,
    serviceId: "elite-wash",
    planType: "one-time",
    addBikeWash: false,
    bikeCount: 1,
  });

  const setVehicleIds = useCallback((vehicleIds: VehicleId[]) => {
    setState((prev) => ({
      ...prev,
      vehicleIds,
    }));
  }, []);

  const toggleVehicleId = useCallback((vehicleId: VehicleId) => {
    setState((prev) => {
      const exists = prev.vehicleIds.includes(vehicleId);
      return {
        ...prev,
        vehicleIds: exists
          ? prev.vehicleIds.filter((id) => id !== vehicleId)
          : [...prev.vehicleIds, vehicleId],
      };
    });
  }, []);

  const cancelVehicleId = useCallback((vehicleId: VehicleId) => {
    setState((prev) => ({
      ...prev,
      vehicleIds: prev.vehicleIds.filter((id) => id !== vehicleId),
    }));
  }, []);

  const setVehicleQuantity = useCallback((vehicleId: VehicleId, quantity: number) => {
    const safeQty = Math.min(10, Math.max(1, quantity));
    setState((prev) => ({
      ...prev,
      vehicleQuantities: {
        ...prev.vehicleQuantities,
        [vehicleId]: safeQty,
      },
    }));
  }, []);

  const setServiceId = useCallback((serviceId: ServiceId) => {
    setState((prev) => ({ ...prev, serviceId }));
  }, []);

  const setPlanType = useCallback((planType: PlanType) => {
    setState((prev) => ({ ...prev, planType }));
  }, []);

  const setAddBikeWash = useCallback((addBikeWash: boolean) => {
    setState((prev) => ({ ...prev, addBikeWash }));
  }, []);

  const setBikeCount = useCallback((bikeCount: number) => {
    const safeCount = Math.min(5, Math.max(1, bikeCount));
    setState((prev) => ({ ...prev, bikeCount: safeCount }));
  }, []);

  const selectAndScrollToBooking = useCallback(
    (
      partial: Partial<Omit<BookingSelectionState, "vehicleIds">> & {
        addVehicleId?: VehicleId;
        vehicleIds?: VehicleId[];
      }
    ) => {
      setState((prev) => {
        let nextVehicleIds = partial.vehicleIds ?? prev.vehicleIds;
        if (partial.addVehicleId) {
          nextVehicleIds = prev.vehicleIds.includes(partial.addVehicleId)
            ? prev.vehicleIds
            : [...prev.vehicleIds, partial.addVehicleId];
        }
        return {
          ...prev,
          ...partial,
          vehicleIds: nextVehicleIds,
        };
      });

      if (typeof document !== "undefined") {
        const el = document.getElementById(BOOKING_SECTION_ID);
        if (el) {
          el.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      }
    },
    []
  );

  return createElement(
    BookingContext.Provider,
    {
      value: {
        ...state,
        setVehicleIds,
        toggleVehicleId,
        cancelVehicleId,
        setVehicleQuantity,
        setServiceId,
        setPlanType,
        setAddBikeWash,
        setBikeCount,
        selectAndScrollToBooking,
      },
    },
    children
  );
}

export function useBookingState(): BookingContextValue {
  const ctx = useContext(BookingContext);
  if (!ctx) {
    throw new Error("useBookingState must be used within a BookingProvider");
  }
  return ctx;
}
