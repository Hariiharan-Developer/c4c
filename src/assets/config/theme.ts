import type { ThemeTokens } from "@/types";

/**
 * Single source of truth for all brand and UI colours.
 * Changing any hex value here updates the CSS variables injected in RootLayout
 * and re-themes the entire application automatically.
 */
export const themeTokens: ThemeTokens = {
  primary: "#1E6BFF",
  primaryHover: "#3B82F6",
  secondary: "#3B82F6",
  navy: "#0A1A33",
  navySoft: "#11284D",
  background: "#F4F8FF",
  card: "#FFFFFF",
  lightBlue: "#EAF3FF",
  heading: "#172B4D",
  body: "#475569",
  muted: "#64748B",
  border: "#D6E4FF",
  whatsapp: "#16A34A",
  whatsappHover: "#15803D",
  star: "#F59E0B",
};

export function getThemeCssVariables(tokens: ThemeTokens = themeTokens): Record<string, string> {
  return {
    "--c4c-primary": tokens.primary,
    "--c4c-primary-hover": tokens.primaryHover,
    "--c4c-secondary": tokens.secondary,
    "--c4c-navy": tokens.navy,
    "--c4c-navy-soft": tokens.navySoft,
    "--c4c-background": tokens.background,
    "--c4c-card": tokens.card,
    "--c4c-light-blue": tokens.lightBlue,
    "--c4c-heading": tokens.heading,
    "--c4c-body": tokens.body,
    "--c4c-muted": tokens.muted,
    "--c4c-border": tokens.border,
    "--c4c-whatsapp": tokens.whatsapp,
    "--c4c-whatsapp-hover": tokens.whatsappHover,
    "--c4c-star": tokens.star,
  };
}
