import { siteConfig } from "@/assets";

export function buildTelLink(phone = siteConfig.phone): string {
  const normalized = phone.replace(/[^\d+]/g, "");
  return `tel:${normalized}`;
}
