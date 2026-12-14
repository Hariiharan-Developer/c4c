import type { NavData } from "@/types";

export const navData: NavData = {
  headerLinks: [
    { label: "Home", href: "#home" },
    { label: "Vehicles", href: "#vehicles" },
    { label: "Services", href: "#services" },
    { label: "Pricing", href: "#pricing" },
    // { label: "How It Works", href: "#how-it-works" },
    { label: "About", href: "#about" },
    { label: "Reviews", href: "#reviews" },
    { label: "Contact", href: "#areas" },
  ],
  footerQuickLinks: [
    { label: "Book a Wash", href: "#booking" },
    { label: "Vehicle Types", href: "#vehicles" },
    { label: "Pricing & Plans", href: "#pricing" },
    { label: "Water & Power Info", href: "#requirements" },
    { label: "Service Areas", href: "#areas" },
    { label: "FAQs", href: "#faq" },
  ],
  footerServiceLinks: [
    { label: "Basic Wash", href: "#services" },
    { label: "Elite Wash", href: "#services" },
    { label: "Detailing", href: "#services" },
  ],
};
