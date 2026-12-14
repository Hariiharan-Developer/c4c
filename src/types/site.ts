export interface SocialLink {
  platform: "instagram" | "facebook" | "youtube" | "x";
  label: string;
  href: string;
}

export interface WorkingHours {
  days: string;
  hours: string;
  statusLabel: string;
  openingHoursSchema: string;
}

export interface SiteConfig {
  appName: string;
  fullName: string;
  displayName: string;
  tagline: string;
  description: string;
  phone: string;
  phoneDisplay: string;
  whatsappNumber: string;
  email: string;
  address: {
    street: string;
    landmark: string;
    plusCode: string;
    city: string;
    state: string;
    postalCode: string;
    country: string;
    full: string;
  };
  workingHours: WorkingHours;
  socialLinks: SocialLink[];
  googleBusiness: {
    mapsEmbedUrl: string;
    reviewsUrl: string;
    writeReviewUrl: string;
  };
  seo: {
    titleTemplate: string;
    defaultTitle: string;
    defaultDescription: string;
    keywords: string[];
    locale: string;
    siteUrl: string;
    priceRange: string;
  };
}

export interface ThemeTokens {
  primary: string;
  primaryHover: string;
  secondary: string;
  navy: string;
  navySoft: string;
  background: string;
  card: string;
  lightBlue: string;
  heading: string;
  body: string;
  muted: string;
  border: string;
  whatsapp: string;
  whatsappHover: string;
  star: string;
}
