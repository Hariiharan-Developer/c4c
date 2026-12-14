import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/utils";

type ButtonVariant = "primary" | "secondary" | "whatsapp" | "outline" | "ghost" | "outline-light";
type ButtonSize = "sm" | "md" | "lg";

const variantStyles: Record<ButtonVariant, string> = {
  primary:
    "bg-primary text-white hover:bg-primary-hover shadow-sm hover:shadow-[0_10px_24px_-6px_color-mix(in_srgb,var(--c4c-primary)_45%,transparent)] focus-visible:ring-primary",
  secondary:
    "bg-light-blue text-primary hover:bg-primary hover:text-white shadow-xs hover:shadow-sm focus-visible:ring-primary",
  whatsapp:
    "bg-whatsapp text-white hover:bg-whatsapp-hover shadow-sm hover:shadow-[0_10px_24px_-6px_color-mix(in_srgb,var(--c4c-whatsapp)_45%,transparent)] focus-visible:ring-whatsapp",
  outline:
    "border border-border bg-card text-heading hover:border-primary hover:bg-light-blue hover:text-primary shadow-xs focus-visible:ring-primary",
  "outline-light":
    "border border-white/25 bg-white/10 text-white hover:border-white/45 hover:bg-white/20 focus-visible:ring-white",
  ghost:
    "bg-transparent text-heading hover:bg-light-blue hover:text-primary focus-visible:ring-primary",
};

const sizeStyles: Record<ButtonSize, string> = {
  sm: "min-h-8 sm:min-h-9 px-2.5 sm:px-3.5 py-1.5 text-xs sm:text-sm rounded-xl gap-1.5",
  md: "min-h-10 sm:min-h-11 px-4 sm:px-5 py-2 text-xs sm:text-sm font-semibold rounded-xl gap-2",
  lg: "min-h-11 sm:min-h-12 px-4 sm:px-6 py-2.5 text-sm sm:text-base font-semibold rounded-xl sm:rounded-2xl gap-2",
};

const baseStyles =
  "inline-flex items-center justify-center text-center font-medium leading-tight transition-all duration-200 hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none disabled:hover:translate-y-0 cursor-pointer select-none";

interface CommonProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
  children: ReactNode;
  className?: string;
}

type ButtonProps = CommonProps &
  ButtonHTMLAttributes<HTMLButtonElement> & {
    href?: undefined;
  };

type AnchorButtonProps = CommonProps &
  AnchorHTMLAttributes<HTMLAnchorElement> & {
    href: string;
  };

export function Button(props: ButtonProps | AnchorButtonProps) {
  const { variant = "primary", size = "md", className, children, ...rest } = props;
  const classes = cn(baseStyles, variantStyles[variant], sizeStyles[size], className);

  if ("href" in props && props.href !== undefined) {
    const anchorProps = rest as AnchorHTMLAttributes<HTMLAnchorElement>;
    return (
      <a href={props.href} className={classes} {...anchorProps}>
        {children}
      </a>
    );
  }

  const buttonProps = rest as ButtonHTMLAttributes<HTMLButtonElement>;
  return (
    <button type={buttonProps.type ?? "button"} className={classes} {...buttonProps}>
      {children}
    </button>
  );
}
