"use client";

import { createContext, useCallback, useContext, useState, type ReactNode } from "react";
import type { ServiceMode, VehicleCategory } from "@/lib/business";

type EnquiryPreset = {
  mode: ServiceMode;
  vehicle?: VehicleCategory | "";
  notice?: string;
};

type BookingContextValue = {
  serviceMode: ServiceMode;
  setServiceMode: (mode: ServiceMode) => void;
  vehicle: string;
  setVehicle: (vehicle: string) => void;
  selectionNotice: string;
  clearNotice: () => void;
  startEnquiry: (preset: EnquiryPreset) => void;
};

const BookingContext = createContext<BookingContextValue | null>(null);

export function BookingProvider({ children }: { children: ReactNode }) {
  const [serviceMode, setServiceMode] = useState<ServiceMode>("Daily Car Wash");
  const [vehicle, setVehicle] = useState("");
  const [selectionNotice, setSelectionNotice] = useState("");

  const clearNotice = useCallback(() => {
    setSelectionNotice("");
  }, []);

  const startEnquiry = useCallback((preset: EnquiryPreset) => {
    setServiceMode(preset.mode);

    if (preset.vehicle !== undefined) {
      setVehicle(preset.vehicle);
    }
    setSelectionNotice(preset.notice ?? "");

    const target = document.getElementById("contact");
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, []);

  return (
    <BookingContext.Provider
      value={{
        serviceMode,
        setServiceMode,
        vehicle,
        setVehicle,
        selectionNotice,
        clearNotice,
        startEnquiry,
      }}
    >
      {children}
    </BookingContext.Provider>
  );
}

export function useBooking() {
  const context = useContext(BookingContext);
  if (!context) {
    throw new Error("useBooking must be used within a BookingProvider");
  }
  return context;
}
