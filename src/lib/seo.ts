import { areasData, faqData, servicesData, siteConfig } from "@/assets";

export function buildJsonLdGraph() {
  const { seo, address, workingHours } = siteConfig;

  const localBusiness = {
    "@type": "AutoWash",
    "@id": `${seo.siteUrl}/#business`,
    name: siteConfig.displayName,
    description: siteConfig.description,
    url: seo.siteUrl,
    telephone: siteConfig.phone,
    email: siteConfig.email,
    priceRange: seo.priceRange,
    address: {
      "@type": "PostalAddress",
      streetAddress: address.street,
      addressLocality: address.city,
      addressRegion: address.state,
      postalCode: address.postalCode,
      addressCountry: address.country,
    },
    openingHours: workingHours.openingHoursSchema,
    areaServed: areasData.areas
      .filter((a) => a.active)
      .map((area) => ({
        "@type": "Place",
        name: `${area.name}, ${address.city}`,
      })),
    sameAs: [
      ...siteConfig.socialLinks.map((s) => s.href),
      siteConfig.googleBusiness.reviewsUrl,
    ],
  };

  const servicesSchema = servicesData.map((service) => ({
    "@type": "Service",
    name: service.name,
    description: service.description,
    provider: {
      "@id": `${seo.siteUrl}/#business`,
    },
    serviceType: "Doorstep Car Wash",
    areaServed: {
      "@type": "City",
      name: address.city,
    },
  }));

  const faqSchema = {
    "@type": "FAQPage",
    mainEntity: faqData.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };

  return {
    "@context": "https://schema.org",
    "@graph": [localBusiness, ...servicesSchema, faqSchema],
  };
}
