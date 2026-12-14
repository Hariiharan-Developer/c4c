import { assetImages } from "@/assets/images";
import type { VehicleType } from "@/types";

export const vehiclesData: VehicleType[] = [
  {
    id: "five-seater",
    name: "5-Seater Car",
    description:
      "Hatchbacks, sedans, and 5-seater compact SUVs with swirl-free microfiber and cabin care.",
    image: assetImages.vehicles.fiveSeater,
    imageAlt: "5-Seater Car wash package",
    sizeCategory: "Hatchback / Sedan / Compact SUV",
    avgTime: "45 mins",
    priceMultiplier: 1,
    examples: "Swift, i20, City, Creta, Nexon",
  },
  {
    id: "seven-seater",
    name: "7-Seater Car",
    description:
      "Full-size SUVs, MUVs, and family 7-seaters with deep three-row cleaning and roof care.",
    image: assetImages.vehicles.sevenSeater,
    imageAlt: "7-Seater Car MUV and SUV wash package",
    sizeCategory: "MUV / MPV / 7-Seater SUV",
    avgTime: "60 mins",
    priceMultiplier: 1.2,
    examples: "Innova, Ertiga, XUV700, Carens, Safari",
  },
  {
    id: "luxury",
    name: "Luxury Car",
    description:
      "Executive and luxury vehicles treated with pH-neutral snow foam, soft-bristle detailing, and leather-safe care.",
    image: assetImages.vehicles.luxury,
    imageAlt: "Luxury Car detailing package",
    sizeCategory: "Executive & Luxury",
    avgTime: "75 mins",
    priceMultiplier: 1.35,
    examples: "BMW, Mercedes, Audi, Volvo, Jaguar",
  },
];
