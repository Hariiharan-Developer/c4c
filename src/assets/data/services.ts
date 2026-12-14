import { assetImages } from "@/assets/images";
import type { ServicePackage } from "@/types";

export const servicesData: ServicePackage[] = [
  {
    id: "basic-wash",
    name: "Basic Wash",
    shortName: "Basic Wash",
    includesSummary: "Interior Cleaning + Exterior Foam Wash",
    description:
      "Essential doorstep interior cleaning and thick exterior foam wash for everyday dust and road grime.",
    duration: "40–50 mins",
    includedItems: [
      "Full exterior pressure rinse & snow-foam wash",
      "Interior cabin vacuuming & mat cleaning",
      "Wheel arch & alloy rim cleaning",
      "Dashboard & door-pad wipe-down",
      "Microfiber streak-free drying & tyre dressing",
    ],
    image: assetImages.services.basicWash,
    imageAlt: "Basic Wash doorstep car wash",
    videos: [
      { src: assetImages.serviceVideos.pressureWash1, label: "Pressure 1" },
      { src: assetImages.serviceVideos.pressureWash2, label: "Pressure 2" },
    ],
  },
  {
    id: "elite-wash",
    name: "Elite Wash",
    shortName: "Elite Wash",
    includesSummary: "Interior Cleaning + Exterior Wash + Body Wax + Polish",
    description:
      "Our popular complete inside-out care finished with protective body wax and showroom gloss polish.",
    duration: "60–80 mins",
    includedItems: [
      "Deep interior cleaning, seat & boot vacuuming",
      "Two-stage exterior foam wash & rim care",
      "Protective body wax application",
      "Exterior gloss polish & trim conditioning",
      "Crystal glass polish & inspection photos",
    ],
    image: assetImages.services.eliteWash,
    imageAlt: "Elite Wash with body wax and polish",
    videos: [
      { src: assetImages.serviceVideos.foamWash1, label: "Foam 1" },
      { src: assetImages.serviceVideos.foamWash2, label: "Foam 2" },
    ],
    popular: true,
    badge: "Most Popular",
  },
  {
    id: "detailing",
    name: "Detailing",
    shortName: "Detailing",
    includesSummary: "Comprehensive Interior and Exterior Detailing",
    description:
      "Restorative top-to-bottom interior and exterior detailing for deep stain removal, paint gloss, and protection.",
    duration: "120–150 mins",
    includedItems: [
      "Comprehensive interior deep cleaning & upholstery treatment",
      "Leather seat conditioning, AC vent & crevice detailing",
      "Multi-stage exterior decontamination & foam wash",
      "Machine/hand gloss enhancement, wax & sealant protection",
      "Engine bay dust blow-off & full before/after report",
    ],
    image: assetImages.services.detailing,
    imageAlt: "Comprehensive interior and exterior car detailing",
    videos: [
      { src: assetImages.serviceVideos.vacuum1, label: "Vacuum 1" },
      { src: assetImages.serviceVideos.vacuum2, label: "Vacuum 2" },
      { src: assetImages.serviceVideos.foamWash1, label: "Foam 1" },
      // { src: assetImages.serviceVideos.foamWash2, label: "Foam 2" },
      { src: assetImages.serviceVideos.pressureWash1, label: "Pressure 1" },
      // { src: assetImages.serviceVideos.pressureWash2, label: "Pressure 2" },
    ],
    badge: "Complete Care",
  },
];
