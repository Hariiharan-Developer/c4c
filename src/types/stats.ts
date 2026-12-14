export type StatIconName =
  | "users"
  | "droplets"
  | "car"
  | "map-pin"
  | "calendar-check"
  | "star";

export interface StatItem {
  id: string;
  label: string;
  value: number;
  prefix?: string;
  suffix?: string;
  decimals?: number;
  icon: StatIconName;
  description: string;
  showInHero: boolean;
  showInStrip: boolean;
  showInAbout: boolean;
}
