import type { RequirementsData } from "@/types";

export const requirementsData: RequirementsData = {
  eyebrow: "Simple Setup at Your Parking",
  title: "Water & Power Requirements",
  subtitle:
    "C4C brings all professional washing machines, vacuum cleaners, and detailing chemicals. You only provide a water tap and an electric socket near your car.",
  customerProvidesTitle: "What You Provide at Your Location",
  customerProvides: [
    {
      id: "water-point",
      title: "Water Point",
      description:
        "A standard tap or water connection within reach of your parking spot.",
      detail:
        "Our long-reach pressure hose connects directly to common apartment or home taps—our low-water nozzle uses up to 75% less water than traditional washing.",
      icon: "droplets",
    },
    {
      id: "power-point",
      title: "Power Point",
      description:
        "A working 5A/15A electric socket near the car for our washing and vacuum equipment.",
      detail:
        "We carry heavy-duty extension reels so your nearest parking pillar or utility socket works effortlessly.",
      icon: "zap",
    },
  ],
  weBringTitle: "What C4C Brings Every Time",
  weBringItems: [
    "High-pressure & snow-foam washing equipment",
    "Commercial wet & dry car vacuum cleaner",
    "pH-neutral car shampoo & safe cleaning chemicals",
    "Colour-coded plush microfiber cloths & soft brushes",
    "Interior dashboard & tyre dressing products",
  ],
  checklistTitle: "Quick Before-Booking Checklist",
  checklistItems: [
    "Parking space with clear access around the vehicle",
    "Active water tap and working electric socket nearby",
    "Car keys ready for interior vacuuming and mat care",
  ],
  noteCardTitle: "Important Service Note",
  noteCardText:
    "Water and power are provided by the customer at the wash location. C4C brings only the washing equipment and cleaning products.",
};
