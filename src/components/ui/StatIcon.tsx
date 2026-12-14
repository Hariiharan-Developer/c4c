import {
  CalendarCheck,
  Car,
  Droplets,
  MapPin,
  Star,
  Users,
} from "lucide-react";
import type { StatIconName } from "@/types";

interface StatIconProps {
  name: StatIconName;
  className?: string;
}

export function StatIcon({ name, className = "h-5 w-5" }: StatIconProps) {
  switch (name) {
    case "users":
      return <Users className={className} aria-hidden="true" />;
    case "droplets":
      return <Droplets className={className} aria-hidden="true" />;
    case "car":
      return <Car className={className} aria-hidden="true" />;
    case "map-pin":
      return <MapPin className={className} aria-hidden="true" />;
    case "calendar-check":
      return <CalendarCheck className={className} aria-hidden="true" />;
    case "star":
      return <Star className={className} aria-hidden="true" />;
  }
}
