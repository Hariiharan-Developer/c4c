export type VehicleId = "five-seater" | "seven-seater" | "luxury";

export interface VehicleType {
  id: VehicleId;
  name: string;
  description: string;
  image: string;
  imageAlt: string;
  sizeCategory: string;
  avgTime: string;
  priceMultiplier: number;
  examples: string;
}
