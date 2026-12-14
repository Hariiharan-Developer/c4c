"use client";

import { MessageCircle, PhoneCall } from "lucide-react";
import { ANALYTICS_EVENTS } from "@/constants";
import { buildTelLink } from "@/lib/phone";
import { trackEvent } from "@/lib/utils";
import { buildGenericWhatsAppLink } from "@/lib/whatsapp";

export function FloatingActions() {
  return (
    <div
      className="fixed right-3 bottom-3 z-40 flex flex-col gap-2.5 sm:right-6 sm:bottom-6 sm:gap-3"
      aria-label="Quick contact actions"
    >
      <a
        href={buildTelLink()}
        aria-label="Call C4C Care for Car"
        onClick={() =>
          trackEvent(ANALYTICS_EVENTS.CALL_CLICK, { source: "floating_button" })
        }
        className="flex h-11 w-11 items-center justify-center rounded-full bg-primary text-white shadow-lg transition-all duration-200 hover:-translate-y-1 hover:bg-primary-hover hover:shadow-xl active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 sm:h-12 sm:w-12"
      >
        <PhoneCall className="h-5 w-5" aria-hidden="true" />
      </a>

      <a
        href={buildGenericWhatsAppLink("Floating Action Button")}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Book on WhatsApp"
        onClick={() =>
          trackEvent(ANALYTICS_EVENTS.WHATSAPP_CLICK, { source: "floating_button" })
        }
        className="flex h-12 w-12 items-center justify-center rounded-full bg-whatsapp text-white shadow-lg transition-all duration-200 hover:-translate-y-1 hover:bg-whatsapp-hover hover:shadow-xl active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-whatsapp focus-visible:ring-offset-2 sm:h-14 sm:w-14"
      >
        <MessageCircle className="h-5 w-5 sm:h-6 sm:w-6" aria-hidden="true" />
      </a>
    </div>
  );
}
