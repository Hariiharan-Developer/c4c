export type ServiceId = "basic-wash" | "elite-wash" | "detailing";

export interface ServiceVideoClip {
  src: string;
  label: string;
}

export interface ServicePackage {
  id: ServiceId;
  name: string;
  shortName: string;
  includesSummary: string;
  description: string;
  duration: string;
  includedItems: string[];
  image: string;
  imageAlt: string;
  videos?: ServiceVideoClip[];
  popular?: boolean;
  badge?: string;
}
