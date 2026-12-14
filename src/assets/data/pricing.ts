import type { PricingConfig } from "@/types";

export const pricingData: PricingConfig = {
  currency: "₹",
  currencyCode: "INR",
  matrix: {
    "basic-wash": {
      "five-seater": 600,
      "seven-seater": 700,
      luxury: 750,
    },
    "elite-wash": {
      "five-seater": 1000,
      "seven-seater": 1200,
      luxury: 1350,
    },
    detailing: {
      "five-seater": 2500,
      "seven-seater": 3500,
      luxury: 4000,
    },
  },
  bikeAddon: {
    name: "Add Bike Wash",
    description:
      "Add a two-wheeler wash during the same technician visit (available only with a car wash booking).",
    byService: {
      "basic-wash": {
        label: "₹150–₹200 per bike",
        minPrice: 150,
        maxPrice: 200,
        confirmRequired: false,
      },
      "elite-wash": {
        label: "Price to be confirmed",
        minPrice: 0,
        maxPrice: 0,
        confirmRequired: true,
      },
      detailing: {
        label: "Price to be confirmed",
        minPrice: 0,
        maxPrice: 0,
        confirmRequired: true,
      },
    },
    subscriptionLabel: "Price to be confirmed",
  },
  plans: [
    {
      id: "one-time",
      name: "One-Time Wash",
      label: "One-Time",
      frequency: "Single Visit",
      highlight: "Flexible Slot Booking",
      description:
        "Pay per visit with zero commitment. Choose Basic Wash, Elite Wash, or Detailing.",
      washesPerCycle: "1 doorstep visit",
    },
    {
      id: "weekly",
      name: "Weekly Once Package",
      label: "Weekly Once",
      frequency: "1 Wash Per Week",
      highlight: "4 Exterior + 4 Interior Washes / Month",
      description:
        "Includes 4 Exterior + 4 Interior doorstep washes every month (1 wash per week).",
      washesPerCycle: "4 Exterior + 4 Interior / month",
      badge: "Starter Plan",
      prices: {
        "five-seater": 1200,
        "seven-seater": 1500,
        luxury: 1700,
      },
    },
    {
      id: "monthly",
      name: "Elite Twice Package",
      label: "Elite Twice",
      frequency: "2 Washes Per Week",
      highlight: "8 Exterior + 8 Interior Washes / Month",
      description:
        "Includes 8 Exterior + 8 Interior doorstep washes every month (2 washes per week).",
      washesPerCycle: "8 Exterior + 8 Interior / month",
      badge: "Best Value",
      prices: {
        "five-seater": 2000,
        "seven-seater": 2400,
        luxury: 2800,
      },
    },
  ],
  notes: [
    "All prices include technician visit, pressure/foam equipment, and detailing products.",
    "Water tap and electric power point are provided by the customer at the parking location.",
    "Weekly Once covers 4 Exterior + 4 Interior washes; Elite Twice covers 8 Exterior + 8 Interior washes per month.",
  ],
};
