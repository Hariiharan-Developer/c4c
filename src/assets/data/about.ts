import { assetImages } from "@/assets/images";
import type { AboutData } from "@/types";

export const aboutData: AboutData = {
  eyebrow: "About C4C – Care for Car",
  title: "Built for Car Owners Who Value Time, Shine & Sustainability",
  story:
    "C4C – Care for Car started with a simple observation: car owners lose hours every weekend driving to wash bays and waiting in queues, while traditional washes waste hundreds of litres of water. We built a trained, uniformed doorstep team equipped with compact high-pressure foam systems and pH-neutral detailing products—delivering showroom-grade care right in your driveway or apartment basement.",
  missionTitle: "Our Mission",
  mission:
    "To make professional, swirl-free, and water-conscious car care effortless for every household and workplace.",
  trustBadges: [
    {
      id: "trained-pros",
      label: "Background-Verified Staff",
      description: "Uniformed technicians trained in paint-safe microfiber techniques.",
      icon: "shield-check",
    },
    {
      id: "eco-friendly",
      label: "Low-Water Eco Method",
      description: "High-pressure misting saves up to 75% water per wash.",
      icon: "leaf",
    },
    {
      id: "on-time",
      label: "On-Time Slot Guarantee",
      description: "Punctual 2-hour arrival windows with live WhatsApp updates.",
      icon: "clock",
    },
    {
      id: "quality-checked",
      label: "Photo Quality Check",
      description: "Every wash ends with a 12-point check and photo confirmation.",
      icon: "award",
    },
  ],
  teamImage: assetImages.aboutTeam,
  teamImageAlt: "Trained C4C car wash technicians in uniform",
  teamImageLabel: "Trained C4C Technicians",
  workImage: assetImages.aboutWork,
  workImageAlt: "C4C snow foam wash in progress at customer doorstep",
  workImageLabel: "Precision Foam Detailing",
};
