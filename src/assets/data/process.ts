import type { ProcessStep } from "@/types";

export const processData: ProcessStep[] = [
  {
    stepNumber: 1,
    title: "Book via WhatsApp or Call",
    description:
      "Pick your vehicle, wash package, and preferred time slot in the booking card and send your enquiry on WhatsApp or call us directly.",
    icon: "message-circle",
  },
  {
    stepNumber: 2,
    title: "Confirmation & Slot Allotted",
    description:
      "Our dispatch desk confirms your parking location, verifies water & power availability, and locks in your doorstep slot.",
    icon: "calendar-check",
  },
  {
    stepNumber: 3,
    title: "Worker Assigned",
    description:
      "You receive your assigned wash specialist's name, contact number, and arrival window before they head to your address.",
    icon: "user-check",
  },
  {
    stepNumber: 4,
    title: "Technician Arrives on Time",
    description:
      "Our specialist arrives with pressure-foam gear and detailing products, connecting to the water tap and power socket you provide.",
    icon: "plug-zap",
  },
  {
    stepNumber: 5,
    title: "Wash in Progress",
    description:
      "Swirl-free snow foam, low-water pressure rinse, wheel care, and interior vacuuming are carried out systematically.",
    icon: "sparkles",
  },
  {
    stepNumber: 6,
    title: "Quality Check & Photo Update",
    description:
      "A final inspection ensures spotless glass, trim, and cabin, followed by before-and-after photo updates on WhatsApp.",
    icon: "camera",
  },
  {
    stepNumber: 7,
    title: "Payment & Feedback",
    description:
      "Inspect your freshly washed vehicle, pay conveniently via UPI or cash, and share your quick rating.",
    icon: "thumbs-up",
  },
];
