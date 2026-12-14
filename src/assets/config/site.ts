import type { SiteConfig } from "@/types";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://careforcar.in";
const whatsappNumber = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "919994867563";

const defaultMapsQuery =
  "Care4cars,+144,+NSR+Rd,+Saibaba+Colony,+Coimbatore,+Tamil+Nadu+641011";

const googleMapsEmbedUrl =
  process.env.NEXT_PUBLIC_GOOGLE_MAPS_EMBED_URL ??
  `https://www.google.com/maps?q=${defaultMapsQuery}&output=embed`;
const googleReviewsUrl =
  process.env.NEXT_PUBLIC_GOOGLE_REVIEWS_URL ??
  `https://www.google.com/maps/search/?api=1&query=${defaultMapsQuery}`;
const googleWriteReviewUrl =
  process.env.NEXT_PUBLIC_GOOGLE_WRITE_REVIEW_URL ??
  `https://www.google.com/maps/search/?api=1&query=${defaultMapsQuery}`;

export const siteConfig: SiteConfig = {
  appName: "C4C",
  fullName: "Care for Cars",
  displayName: "C4C – Care for Cars",
  tagline: "Professional Doorstep Car Wash & Detailing",
  description:
    "Book a professional doorstep car wash with C4C – Care for Cars in Coimbatore. Trained technicians, eco-friendly low-water foam wash, and transparent pricing right at your home or office.",
  phone: "+919994867563",
  phoneDisplay: "99948 67563",
  whatsappNumber,
  email: "c4cdoorstepservice@gmail.com",
  address: {
    street: "144, NSR Rd, opp. to SSI Shanti opticals, Saibaba Mission, Saibaba Colony",
    landmark: "Located in: Shanthi Social Service Optical Showroom",
    plusCode: "2WGW+QH Coimbatore, Tamil Nadu",
    city: "Coimbatore",
    state: "Tamil Nadu",
    postalCode: "641011",
    country: "IN",
    full: "144, NSR Rd, opp. to SSI Shanti opticals, Saibaba Mission, Saibaba Colony, Coimbatore, Tamil Nadu 641011",
  },
  workingHours: {
    days: "Monday – Sunday",
    hours: "07:00 AM – 07:00 PM",
    statusLabel: "Open · Closes 7 PM",
    openingHoursSchema: "Mo-Su 07:00-19:00",
  },
  socialLinks: [
    {
      platform: "instagram",
      label: "Instagram",
      href: "https://www.instagram.com/care4cars_?utm_source=qr&fqnt=a3JuMGFod2hoMmM0",
    },
    // {
    //   platform: "facebook",
    //   label: "Facebook",
    //   href: "https://facebook.com",
    // },
    // {
    //   platform: "youtube",
    //   label: "YouTube",
    //   href: "https://youtube.com",
    // },
    // {
    //   platform: "x",
    //   label: "X",
    //   href: "https://x.com",
    // },
  ],
  googleBusiness: {
    mapsEmbedUrl: googleMapsEmbedUrl,
    reviewsUrl: googleReviewsUrl,
    writeReviewUrl: googleWriteReviewUrl,
  },
  seo: {
    titleTemplate: "%s | C4C – Care for Cars",
    defaultTitle: "C4C – Care for Cars | Doorstep Car Wash & Detailing in Coimbatore",
    defaultDescription:
      "Premium doorstep car wash and interior detailing in Saibaba Colony and across Coimbatore. Trained professionals, eco-friendly foam wash, and instant WhatsApp booking.",
    keywords: [
      "Care4cars Coimbatore",
      "doorstep car wash Coimbatore",
      "car wash Saibaba Colony",
      "car wash at home Coimbatore",
      "mobile car detailing Coimbatore",
      "C4C Care for Cars",
      "foam car wash",
      "monthly car wash subscription",
    ],
    locale: "en_IN",
    siteUrl,
    priceRange: "₹600 - ₹4,000",
  },
};
