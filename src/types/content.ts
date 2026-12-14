export interface HeroData {
  badge: string;
  headline: string;
  subheadline: string;
  highlightChips: string[];
  primaryCtaLabel: string;
  secondaryCtaLabel: string;
  heroImage: string;
  heroImageAlt: string;
  heroImageLabel: string;
  heroVideo?: string;
}

export interface ProcessStep {
  stepNumber: number;
  title: string;
  description: string;
  icon:
    | "message-circle"
    | "calendar-check"
    | "user-check"
    | "plug-zap"
    | "sparkles"
    | "camera"
    | "thumbs-up";
}

export interface RequirementCard {
  id: string;
  title: string;
  description: string;
  detail: string;
  icon: "droplets" | "zap";
}

export interface RequirementsData {
  eyebrow: string;
  title: string;
  subtitle: string;
  customerProvidesTitle: string;
  customerProvides: RequirementCard[];
  weBringTitle: string;
  weBringItems: string[];
  checklistTitle: string;
  checklistItems: string[];
  noteCardTitle: string;
  noteCardText: string;
}

export interface TrustBadge {
  id: string;
  label: string;
  description: string;
  icon: "shield-check" | "leaf" | "clock" | "award";
}

export interface AboutData {
  eyebrow: string;
  title: string;
  story: string;
  missionTitle: string;
  mission: string;
  trustBadges: TrustBadge[];
  teamImage: string;
  teamImageAlt: string;
  teamImageLabel: string;
  workImage: string;
  workImageAlt: string;
  workImageLabel: string;
}

export type ServiceAreaPriority = "Existing" | "High" | "Medium";

export interface ServiceArea {
  id: string;
  name: string;
  pincode: string;
  priority?: ServiceAreaPriority;
  active: boolean;
}

export interface AreasData {
  eyebrow: string;
  title: string;
  subtitle: string;
  mapImage: string;
  mapImageAlt: string;
  mapImageLabel: string;
  areas: ServiceArea[];
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
  category?: "general" | "requirements" | "booking";
}

export interface NavLinkItem {
  label: string;
  href: string;
}

export interface NavData {
  headerLinks: NavLinkItem[];
  footerQuickLinks: NavLinkItem[];
  footerServiceLinks: NavLinkItem[];
}
