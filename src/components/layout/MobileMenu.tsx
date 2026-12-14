"use client";

import { useEffect } from "react";
import Image from "next/image";
import { MessageCircle, PhoneCall, X } from "lucide-react";
import { assetImages, navData, siteConfig } from "@/assets";
import { Button } from "@/components/ui/Button";
import { ANALYTICS_EVENTS } from "@/constants";
import { buildTelLink } from "@/lib/phone";
import { trackEvent } from "@/lib/utils";
import { buildGenericWhatsAppLink } from "@/lib/whatsapp";

interface MobileMenuProps {
  open: boolean;
  onClose: () => void;
}

export function MobileMenu({ open, onClose }: MobileMenuProps) {
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 lg:hidden"
      role="dialog"
      aria-modal="true"
      aria-label="Mobile navigation menu"
    >
      <div
        className="fixed inset-0 bg-navy/70 backdrop-blur-sm"
        onClick={onClose}
        aria-hidden="true"
      />
      <nav className="fixed inset-y-0 right-0 flex w-full max-w-xs flex-col justify-between bg-navy p-6 text-white shadow-2xl">
        <div>
          <div className="flex items-center justify-between border-b border-white/10 pb-4">
            <div className="inline-flex items-center rounded-xl bg-card px-2.5 py-1.5 shadow-sm">
              {assetImages.logo ? (
                <Image
                  src={assetImages.logo}
                  alt={`${siteConfig.displayName} logo`}
                  width={970}
                  height={393}
                  unoptimized
                  className="h-9 w-auto object-contain"
                />
              ) : (
                <span className="text-lg font-extrabold tracking-tight text-heading">
                  {siteConfig.displayName}
                </span>
              )}
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close menu"
              className="rounded-lg p-2 text-white/80 hover:bg-white/10 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>

          <ul className="mt-6 space-y-1">
            {navData.headerLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={onClose}
                  className="block rounded-xl px-3.5 py-2.5 text-base font-medium text-white/90 transition-colors hover:bg-white/10 hover:text-white"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="space-y-3 border-t border-white/10 pt-5">
          <Button
            href={buildGenericWhatsAppLink("Mobile Menu")}
            target="_blank"
            rel="noopener noreferrer"
            variant="whatsapp"
            size="md"
            className="w-full"
            onClick={() => {
              trackEvent(ANALYTICS_EVENTS.WHATSAPP_CLICK, { source: "mobile_menu" });
              onClose();
            }}
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            Book Now on WhatsApp
          </Button>
          <Button
            href={buildTelLink()}
            variant="primary"
            size="md"
            className="w-full"
            onClick={() => {
              trackEvent(ANALYTICS_EVENTS.CALL_CLICK, { source: "mobile_menu" });
              onClose();
            }}
          >
            <PhoneCall className="h-4 w-4" aria-hidden="true" />
            Call {siteConfig.phoneDisplay}
          </Button>
        </div>
      </nav>
    </div>
  );
}
