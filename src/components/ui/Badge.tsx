import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type BadgeVariant = "primary" | "light" | "navy" | "whatsapp";

const badgeVariants: Record<BadgeVariant, string> = {
  primary: "bg-primary text-white",
  light: "bg-light-blue text-primary border border-border",
  navy: "bg-navy-soft text-white border border-white/15",
  whatsapp: "bg-whatsapp text-white",
};

interface BadgeProps {
  children: ReactNode;
  variant?: BadgeVariant;
  className?: string;
}

export function Badge({ children, variant = "light", className }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold tracking-wide",
        badgeVariants[variant],
        className
      )}
    >
      {children}
    </span>
  );
}
