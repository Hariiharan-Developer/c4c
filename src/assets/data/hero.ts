import { assetImages } from "@/assets/images";
import type { HeroData } from "@/types";

export const heroData: HeroData = {
  badge: "Doorstep Car Wash in Coimbatore",
  headline: "Car Wash At Your Doorstep.",
  subheadline:
    "Skip the service-centre queues. Our trained technicians bring pressure-foam equipment, vacuum cleaners, and safe detailing products right to your parking spot.",
  highlightChips: [
    "Doorstep Service",
    "Trained Professionals",
    "Eco-Friendly",
  ],
  primaryCtaLabel: "Book on WhatsApp",
  secondaryCtaLabel: "Call Now",
  heroImage: assetImages.heroCar,
  heroImageAlt: "Clean glossy car after a C4C doorstep foam wash",
  heroImageLabel: "Doorstep Foam & Pressure Wash",
  heroVideo: assetImages.heroVideo,
};
