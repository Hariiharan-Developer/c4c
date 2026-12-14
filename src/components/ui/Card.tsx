import type { HTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/utils";

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
  hoverLift?: boolean;
}

export function Card({ children, className, hoverLift = false, ...rest }: CardProps) {
  return (
    <div
      className={cn(
        "rounded-2xl border border-border bg-card shadow-[var(--shadow-card)] transition-all duration-300",
        hoverLift &&
          "hover:-translate-y-1.5 hover:border-primary/35 hover:shadow-[var(--shadow-card-hover)]",
        className
      )}
      {...rest}
    >
      {children}
    </div>
  );
}
